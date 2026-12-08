### Prefix codes decode instantly

**Remember:** A prefix code assigns distinct nonempty bit strings to symbols so that no codeword begins another.

*Rules out counterexamples.* MSC 94A45 (Prefix, length-variable, comma-free codes), 68P30. arXiv cs.IT, math.IT. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A prefix code assigns distinct nonempty bit strings to symbols so that no codeword begins another codeword.

**Problem.** With a prefix code, a decoder can emit each symbol as soon as its last bit arrives.

**How the definition helps.** Once a codeword has arrived, no other codeword extends it, so the decoder can emit its symbol at once. The code {0, 01} is uniquely decodable, but after reading 0 it must wait for the next bit or an end marker (our own).

**Wikipedia:** [Prefix code](https://en.wikipedia.org/wiki/Prefix_code). It says: “Prefix codes are also known as prefix-free codes, prefix condition codes and instantaneous codes.”

**Sources:** none listed.

### An extra parity bit separates single and double errors

**Remember:** The extended binary Hamming code appends one parity bit to each Hamming codeword to make the total number of ones even.

*True by definition.* MSC 94B05 (Linear codes (general theory)). arXiv cs.IT. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The extended binary Hamming code appends one parity bit to each Hamming codeword so that the number of ones is even.

**Problem.** The extended binary Hamming code can correct every single flip and report every double flip as an error.

**How the definition helps.** Hamming codewords differ in at least three places and even-weight words in an even number, so extended codewords differ in at least four (our own argument). Then a single flip leaves exactly one codeword within one flip, so the decoder corrects it. A double flip leaves no codeword within one flip, so the decoder reports an error.

**Wikipedia:** [Hamming code](https://en.wikipedia.org/wiki/Hamming_code). It says: “Thus the decoder can detect and correct a single error and at the same time detect (but not correct) a double error.”

**Sources:**

- [Richard W. Hamming, Error Detecting and Error Correcting Codes (1950)](https://doi.org/10.1002/j.1538-7305.1950.tb00463.x)

### Even parity detects exactly the odd numbers of bit flips

**Remember:** An even parity code appends one bit to make the total number of ones even, and its check accepts words whose bits sum to zero modulo two.

*True by definition.* MSC 94B05 (Linear codes (general theory)). arXiv cs.IT. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An even parity code appends one bit to each word so that the total number of ones is even. The check accepts a received word exactly when its bits sum to zero modulo two.

**Problem.** An even parity code detects a pattern of bit flips exactly when the number of flips is odd.

**How the definition helps.** Every bit flip switches the sum between even and odd, so the check fails exactly after an odd number of flips (our own argument). Two flips can change 000 into the accepted word 110.

**Wikipedia:** [Parity bit](https://en.wikipedia.org/wiki/Parity_bit). It says: “the parity bit is selected so the total number of set bits (including the parity bit) is even”

**Sources:** none listed.

### The lightest nonzero word gives a linear code’s distance

**Remember:** A linear code is a vector space of words over a finite field, where word weight counts nonzero entries and distance is the weight of a difference.

*True by definition.* MSC 94B05 (Linear codes (general theory)). arXiv cs.IT. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A linear code is a vector space of words over a finite field, so the difference of two codewords is a codeword. The weight of a word is its number of nonzero entries. The distance between two words is the weight of their difference.

**Problem.** In a linear code containing two or more words, the smallest distance between distinct words equals the smallest weight of a nonzero codeword.

**How the definition helps.** The differences of distinct codewords are exactly the nonzero codewords, since the code is closed under subtraction and each codeword c equals c − 0 (our own argument). This distance counts mismatches, because the difference is zero exactly where the symbols agree.

**Wikipedia:** [Linear code](https://en.wikipedia.org/wiki/Linear_code). It says: “The non-zero codeword with the smallest weight has then the minimum distance to the zero codeword, and hence determines the minimum distance of the code.”

**Paper or page:** [Minimum Distance of Linear Code is Smallest Weight of Non-Zero Codeword](https://proofwiki.org/wiki/Minimum_Distance_of_Linear_Code_is_Smallest_Weight_of_Non-Zero_Codeword). It says: “where w u denotes the weight of u.”

**Sources:** none listed.

### Single edits make Hamming distance a metric

**Remember:** The Hamming distance between two equal-length strings is the fewest single-symbol replacements that turn one into the other.

*True by definition.* MSC 94B25 (Combinatorial codes). arXiv math.CO, cs.IT. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Hamming distance between two strings of equal length is the fewest single-symbol replacements that turn one into the other.

**Problem.** Hamming distance is a metric. In particular, passing through a third string cannot shorten the distance.

**How the definition helps.** Joining two sequences of replacements proves the triangle inequality (our own argument). Reversing a sequence preserves its length, and zero replacements work exactly when the strings agree. This agrees with counting mismatches because each differing position needs one replacement.

**Paper or page:** [Hamming Distance is Distance Function](https://proofwiki.org/wiki/Hamming_Distance_is_Distance_Function). It says: “Then d defines a distance function in the sense of a metric space.”

**Sources:**

- [Richard W. Hamming, Error Detecting and Error Correcting Codes (1950)](https://doi.org/10.1002/j.1538-7305.1950.tb00463.x)

### Odd repetition makes majority decoding unambiguous

**Remember:** An odd binary repetition code sends each bit as 2t + 1 copies for t ≥ 0, and majority decoding picks the more frequent bit.

*Rules out counterexamples.* MSC 94B30 (Majority codes), 94B05. arXiv cs.IT. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An odd binary repetition code sends each bit as 2t + 1 copies, for an integer t ≥ 0. Majority decoding picks the more frequent bit, which always exists because the length is odd.

**Problem.** Every received word is within t flips of exactly one word of the odd binary repetition code. Majority vote finds that word.

**How the definition helps.** Odd length means one bit occurs at least t + 1 times, so its repeated word is within t flips, while the other needs at least t + 1 (our own argument). With four copies, 0011 ties.

**nLab:** [error correcting code](https://ncatlab.org/nlab/show/error+correcting+code). It says: “The simplest example is the repetition code, where the inclusion is the diagonal on the n-fold Cartesian product”

**Wikipedia:** [Repetition code](https://en.wikipedia.org/wiki/Repetition_code). It says: “If the length of a binary repetition code is odd, then it's a perfect code.”

**Sources:** none listed.

### Averaged conditional entropy makes the chain rule an identity

**Remember:** For discrete X and Y, conditional entropy H(Y\|X) is the probability-weighted mean of the conditional entropies H(Y\|X = x).

*True by definition.* MSC 94A17 (Measures of information, entropy). arXiv math.IT, cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For discrete X and Y, the conditional entropy H(Y\|X) is the mean of H(Y\|X = x), with each positive-probability x weighted by its probability. Here H(Y\|X = x) is the entropy of the conditional law of Y given X = x.

**Problem.** The joint entropy splits as H(X,Y) = H(X) + H(Y\|X). For many variables, the joint entropy is the sum of each entropy conditioned on the ones before.

**How the definition helps.** Since p(x,y) = p(x)p(y\|x), the logarithm of the joint probability splits into two terms, and taking expectations gives the chain rule at once. A single value of X gives no such identity (our own), and the page notes that H(Y\|X = x) can even exceed H(Y).

**Wikipedia:** [Conditional entropy](https://en.wikipedia.org/wiki/Conditional_entropy). It says: “The chain rule follows from the above definition of conditional entropy”

**Sources:** none listed.

### Block surprisal turns typicality into a sample average

**Remember:** A block's surprisal is −log₂ of its probability, and its surprisal per symbol divides that surprisal by the block length.

*True by definition.* MSC 94A17 (Measures of information, entropy). arXiv cs.IT. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The surprisal of a block of symbols is −log₂ of its probability. The surprisal per symbol is the surprisal of the block divided by the block length.

**Problem.** For independent draws from the same finite source, the surprisal per symbol converges in probability to the entropy. For every positive tolerance, the chance of a larger deviation tends to zero.

**How the definition helps.** For independent draws, the block probability is a product, so the block surprisal is the sum of the symbols’ surprisals. So the surprisal per symbol is an average of independent identically distributed bounded surprisals, with mean equal to the entropy (our own argument). The weak law of large numbers gives the limit.

**Wikipedia:** [Asymptotic equipartition property](https://en.wikipedia.org/wiki/Asymptotic_equipartition_property). It says: “The weak law of large numbers gives the asymptotic equipartition property with convergence in probability,”

**Paper or page:** [Khinchin's Law](https://proofwiki.org/wiki/Khinchin's_Law). It says: “where ⟶ᵖ denotes convergence in probability.”

**Sources:**

- [Claude E. Shannon, A Mathematical Theory of Communication (1948)](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf)

### Conditional divergences make the relative entropy chain rule add

**Remember:** Relative entropy of positive finite laws p, q averages log₂(p/q) under p, and conditional relative entropy averages the Y-given-X relative entropy over X from the first law.

*True by definition.* MSC 94A17 (Measures of information, entropy). arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The relative entropy of positive laws p and q on a finite set is the mean of log₂(p/q) under p. The conditional relative entropy of two joint laws of X and Y is an average over X, drawn from the first law. It averages the relative entropy between the two conditional laws of Y given X.

**Problem.** The relative entropy of two joint laws equals that of their X marginals plus their conditional relative entropy for Y given X.

**How the definition helps.** Each joint probability factors into the probability of X times the conditional probability of Y, so the log of the joint ratio is a marginal term plus a conditional term (our own argument). Averaging under the first law gives the two relative entropies.

**nLab:** [relative entropy](https://ncatlab.org/nlab/show/relative+entropy). It says: “S(p/q) := ∑ₖ₌₁ⁿ pₖ(log pₖ − log qₖ).”

**Sources:** none listed.

### Conditional entropy turns mixing into an entropy increase

**Remember:** For a mixture choosing a labeled finite law at random, conditional entropy given the label averages the component entropies by label probability.

*True by definition.* MSC 94A17 (Measures of information, entropy). arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A mixture of finite laws first picks a random label, then draws an outcome from the law with that label. The conditional entropy of the outcome given the label is the average of the component entropies, weighted by the label probabilities.

**Problem.** The entropy of a mixture of finite probability laws is at least the weighted average of their entropies.

**How the definition helps.** Conditioning cannot increase entropy on average, so the entropy of the outcome is at least its conditional entropy given the label (our own argument). The entropy of the outcome with the label hidden is the entropy of the mixture.

**Wikipedia:** [Entropy (information theory)](https://en.wikipedia.org/wiki/Entropy_%28information_theory%29). It says: “is concave in the probability mass function p”

**Sources:** none listed.

### Conditional information makes the mutual information chain rule telescope

**Remember:** Mutual information I(X;Y) = H(X) − H(X\|Y) is the uncertainty drop in X from learning Y, and conditional mutual information I(X;Z\|Y) = H(X\|Y) − H(X\|Y,Z).

*True by definition.* MSC 94A17 (Measures of information, entropy). arXiv cs.IT. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For finite variables, mutual information is the drop in uncertainty about X from learning Y: I(X;Y) = H(X) − H(X\|Y). Conditional mutual information is the further drop from also learning Z: I(X;Z\|Y) = H(X\|Y) − H(X\|Y,Z).

**Problem.** The mutual information of X with the pair (Y, Z) is I(X;Y) plus the conditional mutual information I(X;Z\|Y).

**How the definition helps.** Adding the two drops cancels H(X\|Y) and leaves H(X) − H(X\|Y,Z), which is the information from the pair (our own argument).

**Wikipedia:** [Conditional mutual information](https://en.wikipedia.org/wiki/Conditional_mutual_information). It says: “The chain rule (as derived above) provides two ways to decompose I(X;Y,Z):”

**Sources:** none listed.

### Cross entropy measures the cost of using the wrong probabilities

**Remember:** Cross entropy of finite laws p and q is the mean of −log₂ q(x) under p, equaling ∞ if any p-possible outcome has q(x) = 0.

*True by definition.* MSC 94A17 (Measures of information, entropy). arXiv cs.IT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For finite laws p and q, cross entropy is the mean of the cost −log₂ q(x) when x is drawn from p. This is the cost of coding outcomes of p as if they came from q. A possible outcome with q(x) = 0 has infinite cost.

**Problem.** The cross entropy of finite laws p and q equals the entropy of p plus the relative entropy from p to q. It equals the entropy of p only when q = p.

**How the definition helps.** Subtracting the mean cost under correct predictions, the entropy of p, leaves the mean of log₂(p(x)/q(x)), which is the relative entropy (our own argument). Gibbs’ inequality makes it zero only when q = p.

**Wikipedia:** [Cross-entropy](https://en.wikipedia.org/wiki/Cross-entropy). It says: “H(p, q) = H(p) + Dₖₗ(p ∥ q),”

**Sources:** none listed.

### Defining information as minus log probability makes independent information add

**Remember:** The surprisal of an event of probability 0 &lt; p ≤ 1 is I(p) = −log p, and discrete entropy is the expected surprisal of the outcome.

*True by definition. Confidence: medium.* MSC 94A17 (Measures of information, entropy). arXiv math.IT, cs.IT. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The surprisal of an event of probability p, with 0 &lt; p ≤ 1, is I(p) = −log p. Discrete entropy is the expected surprisal of the observed outcome.

**Problem.** The surprisal of two independent events occurring together is the sum of their surprisals, and the entropy of independent random variables is additive. Conversely, every twice continuously differentiable decreasing function I with I(1) = 0 and this additivity is a constant multiple of −log p.

**How the definition helps.** Independent events multiply their probabilities, so their surprisals add, and averaging makes entropy additive (our own). Conversely, differentiating I(uv) = I(u) + I(v) in v at v = 1 gives uI′(u) = I′(1), and I(1) = 0 then gives I(u) = I′(1) ln u (our own).

**Wikipedia:** [Entropy (information theory)](https://en.wikipedia.org/wiki/Entropy_%28information_theory%29). It says: “In fact, the only possible values of I are I(u) = k log u for k&lt;0.”

**Sources:**

- [C. E. Shannon, A Mathematical Theory of Communication, Bell System Technical Journal 27 (1948)](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x)

### Error flags reveal Fano’s bound

**Remember:** The error flag of a guess X̃ for a message X over M ≥ 2 shared values is the random bit E equal to 1 exactly when X̃ ≠ X.

*Makes the theorem clean to state or prove.* MSC 94A17 (Measures of information, entropy), 94B70. arXiv math.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The error flag of a guess X̃ of a message X is the random bit E that equals one exactly when the guess is wrong. Here X and X̃ take values in the same set of M ≥ 2 possibilities.

**Problem.** The conditional entropy of X given X̃ is at most h(p) + p log₂(M − 1) bits. Here p is the probability of a wrong guess, and h(p) is the entropy of the error flag.

**How the definition helps.** The error flag splits the uncertainty about X into two parts: whether an error happened and, if so, which wrong value occurred. Since X and X̃ determine E, the chain rule gives H(X\|X̃) = H(E\|X̃) + H(X\|E,X̃) (our own). The first term is at most H(E) = h(p) (our own). A correct guess fixes X and a wrong guess leaves M − 1 values, so the second term is at most p log₂(M − 1) (our own).

**Wikipedia:** [Fano's inequality](https://en.wikipedia.org/wiki/Fano%27s_inequality). It says: “Consider H(E,X\|X̃). We can use the chain rule for entropies to expand this in two different ways”

**Sources:** none listed.

### Independent collision entropies add

**Remember:** Collision entropy of a finite law is −log of the probability two independent draws agree, which is the sum of squared probabilities.

*True by definition.* MSC 94A17 (Measures of information, entropy). arXiv math.IT, cs.IT. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The collision entropy of a finite law is minus the logarithm of the collision probability, the chance that two independent draws agree. That chance is the sum of squared outcome probabilities, which gives Rényi’s formula of order two.

**Problem.** The collision entropy of a pair of independent finite variables is the sum of their collision entropies.

**How the definition helps.** Two independent draws of a pair agree only when both components agree, so collision probabilities multiply and their minus logarithms add (our own).

**nLab:** [collision entropy](https://ncatlab.org/nlab/show/collision+entropy). It says: “hence is the negative logarithm of the "collision probability", i.e., of the probability that two independent random variables, both described by p, will take the same value.”

**Sources:** none listed.

### Mutual information as divergence vanishes exactly at independence

**Remember:** Mutual information I(X; Y) is the relative entropy of the joint law from the marginal product: the joint-mean log density ratio, or ∞ if no density exists.

*True by definition.* MSC 94A17 (Measures of information, entropy), 94A15. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Mutual information I(X; Y) is the relative entropy of the joint law of X and Y from the product of their two separate laws. So it measures how far the pair is from independence. Relative entropy averages the log density ratio under the first law, or is infinite if that law has no density relative to the second.

**Problem.** Mutual information is nonnegative and is zero exactly when X and Y are independent. It also stays the same if we swap X and Y.

**How the definition helps.** Gibbs’ inequality makes relative entropy nonnegative and zero only for equal laws (our own), and the joint law equals the product law exactly at independence. Swapping X and Y swaps the coordinates in both laws without changing their density ratio, so the value stays the same (our own).

**Wikipedia:** [Mutual information](https://en.wikipedia.org/wiki/Mutual_information). It says: “Notice, as per property of the Kullback–Leibler divergence, that I(X;Y) is equal to zero precisely when the joint distribution coincides with the product of the marginals, i.e. when X and Y are independent”

**Sources:** none listed.

### Mutual information as relative entropy shows conditioning reduces entropy

**Remember:** Mutual information is the relative entropy of the joint law from the marginal product, averaging log(p(x,y)/(p(x)p(y))) over positive discrete pairs.

*True by definition.* MSC 94A17 (Measures of information, entropy), 62B10. arXiv math.IT, cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Mutual information is the relative entropy of the joint law from the product of its marginals, so it measures distance from independence. For discrete variables it averages log(p(x,y)/(p(x)p(y))) over pairs with positive joint probability.

**Problem.** Mutual information is nonnegative and vanishes exactly at independence. For discrete variables with finite H(X), this gives H(X) ≥ H(X\|Y).

**How the definition helps.** As a relative entropy, mutual information is nonnegative and zero exactly at independence, by Gibbs’ inequality. The identity I(X;Y) = H(X) − H(X\|Y) then turns nonnegativity into H(X) ≥ H(X\|Y).

**Wikipedia:** [Mutual information](https://en.wikipedia.org/wiki/Mutual_information), [Kullback–Leibler divergence](https://en.wikipedia.org/wiki/Kullback%E2%80%93Leibler_divergence). It says: “Because I(X;Y) is non-negative, consequently, H(X) ≥ H(X∣Y).”

**Sources:**

- [S. Kullback and R. A. Leibler, On Information and Sufficiency, Annals of Mathematical Statistics 22 (1951)](https://doi.org/10.1214/aoms/1177729694)

### Mutual information survives a change of variables, but differential entropy does not

**Remember:** Mutual information needs no reference measure because it is the relative entropy of the joint law from the marginal product: the joint-mean log density ratio, or ∞ if none.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 94A17 (Measures of information, entropy), 62B10. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Mutual information is the relative entropy of the joint law from the product of its marginals. This is the mean log density ratio under the joint law, or infinity if the joint law has no such density. It compares two laws with each other, so it needs no reference measure such as length (our own).

**Problem.** For real random variables, mutual information is the limit of the mutual information of quantized versions, along refining finite partitions that generate the Borel sets. Separate homeomorphisms of the two variables preserve mutual information, but rescaling shifts a finite differential entropy, which can also be negative.

**How the definition helps.** The relative entropy approximation theorem gives the partition limit, and homeomorphisms carry partitions to partitions, so mutual information is preserved (our own). Differential entropy uses length as its reference, so rescaling by a &gt; 0 adds log a, and a uniform law on an interval shorter than one has negative entropy (our own).

**Wikipedia:** [Differential entropy](https://en.wikipedia.org/wiki/Differential_entropy), [Kullback–Leibler divergence](https://en.wikipedia.org/wiki/Kullback%E2%80%93Leibler_divergence). It says: “Unlike the discrete analog, the differential entropy has an offset that depends on the units used to measure X.”

**Sources:**

- [Shannon, C. E. (1948). A mathematical theory of communication. Bell System Technical Journal 27, 379–423.](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x)

### Normalizing the convex function makes relative entropy nonnegative

**Remember:** For finite laws p and q &gt; 0, relative entropy sums q·f(p/q) using the tangent-shifted convex function f(t) = t ln t − t + 1 with f(0) = 1.

*True by definition.* MSC 94A17 (Measures of information, entropy). arXiv cs.IT. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For finite laws p and q with q strictly positive, define the relative entropy as the sum over outcomes of q·f(p/q). Here f(t) = t ln t − t + 1 and f(0) = 1. This f is t ln t minus its tangent line at t = 1.

**Problem.** Relative entropy is nonnegative and is zero exactly when the two laws agree.

**How the definition helps.** Because t ln t is strictly convex, it lies above its tangent line, so f ≥ 0 with equality only at t = 1 (our own argument). So each summand is nonnegative, and the sum is zero exactly when p = q at every outcome (our own argument). The extra terms −p + q sum to zero because both laws sum to one, so this equals the usual log-ratio sum.

**nLab:** [relative entropy](https://ncatlab.org/nlab/show/relative+entropy). It says: “S(p/q) := ∑ₖ₌₁ⁿ pₖ(log pₖ − log qₖ).”

**Wikipedia:** [Kullback–Leibler divergence](https://en.wikipedia.org/wiki/Kullback%E2%80%93Leibler_divergence). It says: “Relative entropy is always non-negative”

**Sources:**

- [Solomon Kullback and Richard A. Leibler, On Information and Sufficiency (1951)](https://doi.org/10.1214/aoms/1177729694)

### The convention 0 log 0 = 0 makes entropy continuous

**Remember:** Shannon entropy of a finite law p is H(p) = −∑ₓ p(x) log p(x), setting each p(x) = 0 term to zero since t log t → 0 as t → 0.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 94A17 (Measures of information, entropy). arXiv math.IT, cs.IT. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For a law p on a finite set, Shannon entropy is H(p) = −∑ₓ p(x) log p(x), with each summand where p(x) = 0 set to zero. Zero is the limit of t log t as t tends to zero.

**Problem.** With the convention, entropy is a continuous function on the whole set of probability distributions, including its boundary. Also, adding outcomes of probability zero does not change the entropy.

**How the definition helps.** The convention fills the only gap in the formula with its limit value, so entropy is continuous up to the boundary of the simplex. Zero-probability outcomes add zero terms, so adding them changes nothing.

**Wikipedia:** [Entropy (information theory)](https://en.wikipedia.org/wiki/Entropy_%28information_theory%29). It says: “the value of the corresponding summand ... is taken to be 0, which is consistent with the limit”

**Sources:** none listed.

### The uniform law turns an entropy bound into nonnegative divergence

**Remember:** The relative entropy from a law p on n outcomes to the uniform law averages log₂(n·p(x)) under p over outcomes with p(x) &gt; 0.

*True by definition.* MSC 94A17 (Measures of information, entropy). arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a law p on n outcomes, the relative entropy from p to the uniform law is the mean of log₂(n·p(x)) under p. The mean is taken over outcomes with positive probability.

**Problem.** Entropy on n outcomes is at most log₂ n bits. Equality holds exactly for the uniform law.

**How the definition helps.** The logarithm splits as log₂ n + log₂ p(x), so this relative entropy equals log₂ n minus the entropy of p (our own argument). Gibbs’ inequality makes this relative entropy nonnegative, and zero exactly when p is uniform (our own argument).

**Wikipedia:** [Entropy (information theory)](https://en.wikipedia.org/wiki/Entropy_%28information_theory%29). It says: “Uniform probability yields maximum uncertainty and therefore maximum entropy.”

**Sources:** none listed.

### Types separate counts from probabilities

**Remember:** The type of a length-n word is its vector of symbol frequencies, and the type class T of a type Q is all length-n words with type Q.

*True by definition.* MSC 94A17 (Measures of information, entropy), 94A29. arXiv math.IT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The type of a length-n word is its vector of symbol frequencies. The type class T of a type Q is the set of length-n words with type Q.

**Problem.** Draw n symbols independently from a positive law P, and let D be the sum of Q(s) log₂(Q(s)/P(s)) over symbols s with Q(s) &gt; 0. Then the probability of the type class T equals 2<sup>(−nD)</sup> times its probability under independent draws from Q.

**How the definition helps.** Each word of T has exactly nQ(s) copies of each symbol s, so all words of T are equally likely under P, and under Q (our own). So every word of T has the same ratio P(word)/Q(word), equal to 2<sup>(−nD)</sup> (our own). Summing over T keeps that common factor (our own).

**Wikipedia:** [Method of types](https://en.wikipedia.org/wiki/Method_of_types). It says: “The sets of sequences having empirical distribution Q, are called the type classes”

**Sources:** none listed.

### Defined by mutual information, channel capacity adds over independent channels

**Remember:** A channel is a conditional output distribution p(y\|x), and its capacity C = sup I(X;Y) is the supremum of mutual information over input laws.

*True by definition.* MSC 94A24 (Coding theorems (Shannon theory)), 94A40. arXiv math.IT, cs.IT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A channel is a conditional distribution p(y\|x) of output given input. Its capacity is C = sup I(X;Y), the supremum of the mutual information between input and output over all input distributions.

**Problem.** For two independent channels used side by side, the capacity of the product channel equals the sum of the two capacities.

**How the definition helps.** Independent input laws give additive mutual information, hence the lower bound after taking suprema (our own). For arbitrary inputs, the chain rule and data processing give I(X₁,X₂;Y₁,Y₂) ≤ I(X₁;Y₁) + I(X₂;Y₂) for the product channel (our own). Each term is bounded by its channel capacity (our own).

**Wikipedia:** [Channel capacity](https://en.wikipedia.org/wiki/Channel_capacity). It says: “Channel capacity is additive over independent channels. It means that using two independent channels in a combined manner provides the same theoretical capacity as using them independently.”

**Sources:**

- [C. E. Shannon, A Mathematical Theory of Communication, Bell System Technical Journal 27 (1948)](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x)

### The information maximum gives a short channel coding converse

**Remember:** The information capacity C of a finite channel is the maximum mutual information between one input and its output over all input laws.

*Makes the theorem clean to state or prove.* MSC 94A24 (Coding theorems (Shannon theory)), 94A17. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The information capacity C of a finite channel is the largest mutual information between one input and its output over all input laws. It is the most that one use can reduce uncertainty about the input, in bits.

**Problem.** On a finite memoryless channel, codes sending equally likely messages at a fixed rate above C bits per use cannot achieve vanishing average error.

**How the definition helps.** Each use of a memoryless channel conveys at most C bits, so n uses convey at most nC bits about the message (our own argument). Fano’s inequality says that vanishing error needs about n times the message rate in bits, which is impossible above C.

**Wikipedia:** [Noisy-channel coding theorem](https://en.wikipedia.org/wiki/Noisy-channel_coding_theorem). It says: “If R &gt; C, an arbitrarily small probability of error is not achievable.”

**Sources:**

- [Claude E. Shannon, A Mathematical Theory of Communication (1948)](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf)

### Arithmetic codes as grid intervals stay within two bits of entropy

**Remember:** An arithmetic code splits \[0,1) into half-open probability intervals for positive blocks, assigning each a shortest k-bit word whose width-2⁻ᵏ dyadic interval fits inside.

*True by definition. Confidence: low.* MSC 94A29 (Source coding), 94A45. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An arithmetic code first partitions \[0,1) into half-open intervals, one for each block of positive probability, with length equal to the block’s probability. A binary word of length k has a dyadic interval: it starts at the word’s binary value and has width 2⁻ᵏ. The code gives each block a shortest word whose dyadic interval fits inside the block’s interval.

**Problem.** For a finite source of fixed-length blocks, the arithmetic code is a prefix code: no codeword begins another. Its expected length is less than the block entropy plus two bits.

**How the definition helps.** Disjoint block intervals give disjoint dyadic intervals, so no codeword is a prefix of another (our own). For probability p and k = ⌈−log₂ p⌉ + 1, the width 2⁻ᵏ ≤ p/2, so some grid cell of that width fits inside the block interval (our own). Hence the length is at most k &lt; −log₂ p + 2, and averaging gives the bound (our own).

**Wikipedia:** [Arithmetic coding](https://en.wikipedia.org/wiki/Arithmetic_coding). It says: “Arithmetic coding achieves compression by subdividing the interval \[0, 1) into sub-intervals proportional to symbol probabilities.”

**Sources:**

- [Ian H. Witten, Radford M. Neal and John G. Cleary, Arithmetic Coding for Data Compression (1987)](https://doi.org/10.1145/214762.214771)

### Support entropy gives fixed-length cost

**Remember:** The Hartley entropy of a finite source is log₂ of the number of outcomes with positive probability.

*Rules out counterexamples.* MSC 94A29 (Source coding), 94A17. arXiv math.IT, cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Hartley entropy of a finite source is log₂ of the number of outcomes with positive probability. It ignores the probabilities and counts only how many outcomes can occur.

**Problem.** The smallest fixed bit length for zero-error encoding of one source symbol is the Hartley entropy rounded up.

**How the definition helps.** Zero-error fixed-length coding needs a distinct string for each possible outcome, and there are 2<sup>ℓ</sup> strings of length ℓ, so length ℓ works exactly when ℓ is at least the Hartley entropy (our own). Shannon entropy would mislead: probabilities 0.98, 0.01 and 0.01 give less than one bit, yet three outcomes need two bits (our own).

**nLab:** [max-entropy](https://ncatlab.org/nlab/show/max-entropy). It says: “the logarithm of the number of outcomes with non-zero probability.”

**Sources:** none listed.

### The typical set makes the source coding theorem short

**Remember:** A positive-probability length-n word is typical when its probability lies within 2<sup>(±nε)</sup> of 2<sup>(−nH)</sup> for entropy H in bits and ε &gt; 0.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 94A29 (Source coding), 94A24. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A positive-probability word x of length n is typical if its probability is within a factor 2<sup>(±nε)</sup> of 2<sup>(−nH)</sup>, that is, \|−log₂ P(x)/n − H\| ≤ ε. Here H is the source entropy in bits and ε &gt; 0 is a fixed tolerance.

**Problem.** For independent identically distributed finite-alphabet symbols, fixed-length compression with vanishing block error is achievable at every rate above H bits per symbol. No rate below H permits vanishing block error.

**How the definition helps.** By the weak law, typical words carry probability tending to one, and each has probability at least 2⁻ⁿ⁽ᴴ⁺ε⁾, so at most 2ⁿ⁽ᴴ⁺ε⁾ indices suffice (our own). At rate R &lt; H − ε, the decodable typical words carry total probability at most 2ⁿᴿ2⁻ⁿ⁽ᴴ⁻ε⁾, which tends to zero (our own). Choosing ε smaller than the rate gap proves each claim (our own).

**Wikipedia:** [Typical set](https://en.wikipedia.org/wiki/Typical_set), [Asymptotic equipartition property](https://en.wikipedia.org/wiki/Asymptotic_equipartition_property). It says: “it provides a theoretical means for compressing data, allowing us to represent almost all sequences Xⁿ using nH(X) bits on average, and, hence, justifying the use of entropy as a measure of information from a source.”

**Sources:**

- [Shannon, C. E. (1948). A mathematical theory of communication. Bell System Technical Journal 27, 379–423.](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x)

### Equal column sums let uniform input reach channel capacity

**Remember:** A finite channel is weakly symmetric when every input row permutes the same probabilities and all column sums are equal.

*Rules out counterexamples. Confidence: medium.* MSC 94A40 (Channel models (including quantum) in information and communication theory), 94A17. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite channel gives a row of output probabilities for each input. It is weakly symmetric if every row is a rearrangement of the same probabilities and all column sums are equal.

**Problem.** A weakly symmetric channel with m possible outputs has capacity log₂ m minus the entropy of one row.

**How the definition helps.** Every row is a rearrangement of the same probabilities, so the noise entropy is the same for every input. Capacity is therefore the largest output entropy minus one row’s entropy (our own argument). Equal column sums make uniform input give uniform output, which reaches the maximum log₂ m. Two identical rows (¾, ¼) have unequal column sums and zero capacity, so the column condition matters.

**Wikipedia:** [Binary symmetric channel](https://en.wikipedia.org/wiki/Binary_symmetric_channel). It says: “a uniform probability distribution of the input results in a uniform probability distribution of the output.”

**Sources:** none listed.

### Erasure markers give capacity directly

**Remember:** A memoryless binary erasure channel independently sends a visible erasure with probability p or the unchanged bit; capacity is max input uncertainty drop from one output in bits.

*True by definition.* MSC 94A40 (Channel models (including quantum) in information and communication theory), 94A24. arXiv cs.IT, math.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A memoryless binary erasure channel replaces each input bit, independently, by a visible erasure marker with probability p. Otherwise it delivers the bit unchanged. Information capacity is the largest reduction in uncertainty about the input from one output, in bits.

**Problem.** The capacity of the binary erasure channel is 1 − p bits per use.

**How the definition helps.** An unerased output reveals the bit, while an erasure, independent of the input, leaves all of H(X), so I(X;Y) = (1 − p)H(X) (our own). A uniform input maximizes H(X) at one bit.

**Wikipedia:** [Binary erasure channel](https://en.wikipedia.org/wiki/Binary_erasure_channel). It says: “The channel capacity of a BEC is 1−Pₑ, attained with a uniform distribution for X”

**Sources:** none listed.

### McMillan's theorem lets prefix codes stand in for all decodable codes

**Remember:** A code is uniquely decodable if finite codeword concatenations fix one source sequence, and prefix if distinct symbols get distinct words with none a proper prefix.

*Makes the theorem clean to state or prove.* MSC 94A45 (Prefix, length-variable, comma-free codes), 94A29. arXiv math.IT, cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A code is uniquely decodable if every finite concatenation of codewords determines exactly one source sequence. A prefix code is the special case where distinct symbols get distinct words and no codeword is a proper prefix of another.

**Problem.** Lengths ℓ₁, …, ℓₙ are the codeword lengths of a uniquely decodable code over an alphabet of size r exactly when ∑ r<sup>(−ℓᵢ)</sup> ≤ 1. The same lengths then belong to a prefix code.

**How the definition helps.** McMillan’s inequality puts the lengths of every uniquely decodable code within Kraft’s bound, and Kraft’s converse builds a prefix tree with any lengths in that bound. So the two kinds of code allow the same lengths (our own).

**Wikipedia:** [Kraft–McMillan inequality](https://en.wikipedia.org/wiki/Kraft%E2%80%93McMillan_inequality). It says: “For every uniquely decodable code, there exists a prefix code with the same length distribution.”

**Sources:**

- [B. McMillan, Two inequalities implied by unique decipherability, IRE Transactions on Information Theory 2 (1956)](https://doi.org/10.1109/TIT.1956.1056818)

### Normalizing code lengths gives the entropy lower bound

**Remember:** In a binary prefix code where no codeword begins another, each length-ℓ codeword has weight 2<sup>(−ℓ)</sup> and implied probability 2<sup>(−ℓ)</sup>/S for total weight S.

*True by definition.* MSC 94A45 (Prefix, length-variable, comma-free codes), 94A17. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a binary prefix code, no codeword begins another. Give a codeword of length ℓ the weight 2<sup>(−ℓ)</sup>, and let S be the sum of all the weights. The implied probability q of a codeword is its weight divided by S.

**Problem.** For a finite source, every binary prefix code has mean length at least the source entropy in bits.

**How the definition helps.** Each length is exactly −log₂ q − log₂ S (our own argument). So the mean length minus the entropy is the relative entropy from the source to q plus −log₂ S (our own argument). Gibbs’ inequality makes the first term nonnegative, and Kraft’s inequality gives S ≤ 1, so the second is nonnegative too.

**Wikipedia:** [Kraft–McMillan inequality](https://en.wikipedia.org/wiki/Kraft%E2%80%93McMillan_inequality). It says: “it must have total measure less than or equal to one.”

**Sources:** none listed.

### Rounding each surprise up keeps code length within one bit

**Remember:** For a finite source of at least two positive-probability symbols, a Shannon code assigns each symbol of probability p a codeword of length ⌈−log₂ p⌉.

*True by definition.* MSC 94A45 (Prefix, length-variable, comma-free codes), 94A17. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Shannon code gives each symbol of probability p a codeword of length ⌈−log₂ p⌉, its surprise rounded up to a whole number of bits. The source is finite, with at least two symbols, all of positive probability.

**Problem.** A prefix code, in which no codeword begins another, exists with the lengths of a Shannon code. Its mean length is at least the source entropy and less than the entropy plus one bit.

**How the definition helps.** Rounding up adds at least zero and less than one bit to each surprise, and entropy is the mean surprise (our own argument). Each length ℓ has 2<sup>(−ℓ)</sup> ≤ p, so Kraft’s theorem supplies a prefix code with these lengths.

**Wikipedia:** [Shannon coding](https://en.wikipedia.org/wiki/Shannon_coding). It says: “Here ⌈x⌉ denotes the ceiling function (which rounds x up to the next integer value).”

**Sources:**

- [Claude E. Shannon, A Mathematical Theory of Communication (1948)](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf)

### Trees make Huffman merging optimal

**Remember:** A binary prefix code is a binary tree coding symbol leaves by root-to-leaf paths, where merging sibling leaves replaces them by their combined-probability parent.

*Makes the theorem clean to state or prove.* MSC 94A45 (Prefix, length-variable, comma-free codes), 94A29. arXiv cs.IT, math.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A binary prefix code is a binary tree whose leaves are the symbols, each coded by its root-to-leaf path. Merging two sibling leaves replaces them by their parent, which gets their combined probability.

**Problem.** For finitely many positive symbol probabilities, Huffman’s repeated merging of the two smallest weights minimizes the mean binary prefix code length.

**How the definition helps.** Merging two sibling leaves lowers the mean depth by exactly their combined probability, the same amount in every tree (our own). So an optimal tree for the merged problem splits into an optimal tree for the original (our own). Some optimal tree has the two smallest weights as sibling deepest leaves, because optimal trees have no one-child nodes and exchanging labels does not hurt (our own). Induction on the number of symbols finishes the proof (our own).

**Wikipedia:** [Huffman coding](https://en.wikipedia.org/wiki/Huffman_coding). It says: “equivalently, a tree with minimum weighted path length from the root”

**Sources:**

- [David A. Huffman, A Method for the Construction of Minimum-Redundancy Codes (1952)](https://doi.org/10.1109/JRPROC.1952.273898)

### A Diffie–Hellman mask makes ElGamal decrypt by cancellation

**Remember:** In ElGamal encryption in a cyclic group generated by g, the recipient publishes gˣ with secret x, and a sender picks fresh r to send gʳ with m(gˣ)ʳ.

*True by definition.* MSC 94A60 (Cryptography). arXiv cs.CR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In ElGamal encryption, the recipient publishes gˣ in a cyclic group generated by g and keeps x secret. To send a group element m, the sender picks a fresh exponent r and sends gʳ together with m times the mask (gˣ)ʳ.

**Problem.** ElGamal decryption recovers every message in the group by multiplying the masked message by the inverse mask.

**How the definition helps.** The recipient computes the same mask as (gʳ)ˣ = gˣʳ, and multiplying by its inverse recovers m.

**Wikipedia:** [ElGamal encryption](https://en.wikipedia.org/wiki/ElGamal_encryption). It says: “and thus it is the same shared secret that was used by Bob in encryption.”

**Sources:**

- [Taher Elgamal, A Public Key Cryptosystem and a Signature Scheme Based on Discrete Logarithms (1985)](https://doi.org/10.1109/TIT.1985.1057074)

### A uniform fresh key makes an additive pad perfectly secret

**Remember:** An additive pad encrypts m in a finite abelian group as m + k with key k independent of m, and a one-time pad uses a uniform key once.

*True by definition.* MSC 94A60 (Cryptography). arXiv cs.CR, cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An additive pad encrypts a message m in a finite abelian group as m + k, where the key k is independent of the message. A one-time pad is an additive pad that chooses the key uniformly and uses it once.

**Problem.** An additive pad has perfect secrecy for every message distribution exactly when its key is uniform. Perfect secrecy means that observing the ciphertext leaves the message probabilities unchanged.

**How the definition helps.** For a fixed message, the ciphertext law is a shift of the key distribution. Every shift of the uniform law is uniform, so a uniform key gives uniform ciphertext whatever the message (our own argument). Conversely, with every message of positive probability, secrecy makes all shifts of the key distribution identical, so all keys are equally likely.

**Wikipedia:** [One-time pad](https://en.wikipedia.org/wiki/One-time_pad). It says: “the ciphertext C gives absolutely no additional information about the plaintext.”

**Sources:**

- [Claude E. Shannon, Communication Theory of Secrecy Systems (1949)](https://doi.org/10.1002/j.1538-7305.1949.tb00928.x)

### Exponent classes make discrete logarithms single valued and additive

**Remember:** For a generator g of a cyclic group of order n, the discrete logarithm of an element a is the set of all integers k with gᵏ = a.

*True by definition.* MSC 94A60 (Cryptography). arXiv cs.CR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Fix a generator g of a cyclic group of order n. The discrete logarithm of a group element a is the set of all integers k with gᵏ = a.

**Problem.** The discrete logarithm of every element is exactly one residue class modulo n. The discrete logarithm of a product is the sum of the discrete logarithms modulo n.

**How the definition helps.** Two exponents give the same power exactly when they differ by a multiple of n, so the logarithm is a single class (our own argument). The rule gᵏgʲ = gᵏ⁺ʲ then makes the logarithm of a product the sum of the logarithms modulo n.

**Wikipedia:** [Discrete logarithm](https://en.wikipedia.org/wiki/Discrete_logarithm). It says: “logᵦ a is unique only up to congruence modulo n”

**Sources:** none listed.

### Perfect hiding rules out perfect binding

**Remember:** A bit commitment opens a published random value to a bit; perfect hiding equates both bits' public distributions, while perfect binding lets no value open to both.

*True by definition.* MSC 94A60 (Cryptography), 68P25. arXiv cs.CR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A bit commitment publishes a random value for a bit and later opens it with evidence for that bit. Perfect hiding means both bits give the same distribution of public values. Perfect binding means no public value can be opened to both bits.

**Problem.** Assume finitely many public values and perfect correctness, so every honest opening succeeds. Then no bit commitment has both perfect hiding and perfect binding.

**How the definition helps.** Hiding makes the two bits share every public value of positive probability, while binding needs them to share none (our own). Pick such a value: correctness gives honest openings of it to both bits, which breaks binding (our own).

**Wikipedia:** [Commitment scheme](https://en.wikipedia.org/wiki/Commitment_scheme). It says: “no commitment scheme can be at the same time perfectly binding and perfectly hiding”

**Sources:** none listed.

### Prime field coordinates make RSA decryption work for every message

**Remember:** RSA views residues modulo pq as remainder pairs modulo distinct primes p and q, encrypting by power e and decrypting by power d for positive e, d with ed ≡ 1 modulo p − 1 and q − 1.

*True by definition.* MSC 94A60 (Cryptography). arXiv cs.CR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** View a residue modulo pq as its pair of remainders modulo the distinct primes p and q, each an element of a field. RSA raises both remainders to the power e to encrypt and d to decrypt. Here e and d are positive and ed ≡ 1 modulo p − 1 and modulo q − 1.

**Problem.** RSA decryption recovers every residue modulo pq, including messages with a common factor with pq.

**How the definition helps.** In each prime field, x<sup>(ed)</sup> = x for every x: zero stays zero, and Fermat’s little theorem handles nonzero x (our own argument). The Chinese remainder theorem turns the pair of remainders back into a unique residue modulo pq.

**Wikipedia:** [RSA cryptosystem](https://en.wikipedia.org/wiki/RSA_cryptosystem). It says: “it suffices (and in fact is equivalent) to check that they are congruent mod p and mod q separately.”

**Paper or page:** [Fermat's Little Theorem](https://proofwiki.org/wiki/Fermat's_Little_Theorem). It says: “nᵖ⁻¹ ≡ 1 mod p”

**Sources:**

- [R. L. Rivest, A. Shamir and L. Adleman, A Method for Obtaining Digital Signatures and Public-Key Cryptosystems (1978)](https://people.csail.mit.edu/rivest/Rsapaper.pdf)

### Zero-information secrecy needs at least as much key entropy as message entropy

**Remember:** Perfect secrecy means ciphertext C reveals nothing about message M, so their mutual information is zero, or equivalently H(M ∣ C) = H(M).

*True by definition. Confidence: medium.* MSC 94A60 (Cryptography), 94A17. arXiv cs.CR, cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Perfect secrecy means the ciphertext C tells nothing about the message M: their mutual information is zero. Equivalently, the message entropy does not drop once C is seen, so H(M ∣ C) = H(M).

**Problem.** In a perfectly secret scheme with finitely many values and exact decryption, the key entropy is at least the message entropy. This is Shannon's bound.

**How the definition helps.** With C known, the key must still supply all of H(M), because exact decryption gives H(M ∣ C, K) = 0 (our own). Hence H(M) = H(M ∣ C) = I(M; K ∣ C) ≤ H(K ∣ C) ≤ H(K) (our own).

**Wikipedia:** [One-time pad](https://en.wikipedia.org/wiki/One-time_pad). It says: “the ciphertext C gives absolutely no additional information about the plaintext.”

**Sources:**

- [Claude E. Shannon, Communication Theory of Secrecy Systems (1949)](https://doi.org/10.1002/j.1538-7305.1949.tb00928.x)

### Finite fields protect Shamir shares

**Remember:** Shamir secret sharing over a finite field evaluates at distinct nonzero points a degree ≤ k − 1 polynomial with secret constant term and uniform coefficients independent of it.

*Rules out counterexamples.* MSC 94A62 (Authentication, digital signatures and secret sharing). arXiv cs.CR, math.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Shamir secret sharing over a finite field gives each participant the value of a random polynomial at a distinct nonzero point. The polynomial has degree at most k − 1 and its constant term is the secret. Its other coefficients are uniform and independent of the secret.

**Problem.** In Shamir secret sharing with k ≥ 2, fewer than k shares give no information about the secret.

**How the definition helps.** Fewer than k shares plus the value at zero are at most k interpolation conditions, so the number of fitting polynomials does not depend on the secret (our own). Polynomials with a given constant term are equally likely, so the shares have the same probability under every secret and reveal nothing (our own). Over the integers this fails: with k = 2, a share at 2 is the secret plus twice a coefficient, so it reveals the secret’s parity (our own).

**Wikipedia:** [Shamir's secret sharing](https://en.wikipedia.org/wiki/Shamir%27s_secret_sharing). It says: “This problem can be remedied by using finite field arithmetic.”

**Sources:**

- [Adi Shamir, How to share a secret (1979)](https://doi.org/10.1145/359168.359176)

### Pairwise independence protects one tag

**Remember:** A finite tag-function family is pairwise independent if choosing h uniformly gives every pair of distinct messages a uniform pair of tags.

*Rules out counterexamples.* MSC 94A62 (Authentication, digital signatures and secret sharing). arXiv cs.CR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Pick a secret tag function h uniformly from a finite family, and tag each message m with h(m). The family is pairwise independent if, for any two distinct messages, the pair of tags is uniform over all pairs of tags.

**Problem.** Suppose the family is pairwise independent, and an observer sees one message and its tag, then chooses a different message. Any guess for the new tag succeeds with probability one divided by the number of tags.

**How the definition helps.** Since the pair of tags is uniform, knowing the first tag leaves the second tag uniform. A bound on collisions alone is not enough: a single public injective function has no collisions, yet every tag is known (our own).

**Wikipedia:** [Message authentication code](https://en.wikipedia.org/wiki/Message_authentication_code). It says: “pairwise independent hash functions provide a secure message authentication code as long as the key is used at most once.”

**Sources:**

- [Mark N. Wegman and J. Lawrence Carter, New hash functions and their use in authentication and set equality (1981)](https://doi.org/10.1016/0022-0000(81)90033-7)

### An identity block gives parity checks without solving equations

**Remember:** A systematic encoder over a finite field maps message row u to (u, uP) for a fixed matrix P, with check matrix H = \[−Pᵀ \| I\] for identity matrix I.

*True by definition.* MSC 94B05 (Linear codes (general theory)). arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A systematic encoder sends a message row u over a finite field to the word (u, uP), for a fixed matrix P. Its check matrix is H = \[−Pᵀ \| I\], where I is an identity matrix.

**Problem.** A row word belongs to this code exactly when multiplying it by the transposed check matrix gives zero.

**How the definition helps.** Multiplying a row word (u, v) by the transposed check matrix gives v − uP. This product is zero exactly when v holds the extra symbols uP that the encoder sends for u (our own argument). Row reduction and a reordering of positions give any linear code a systematic encoder.

**Wikipedia:** [Linear code](https://en.wikipedia.org/wiki/Linear_code). It says: “H = \[−Pᵀ \| Iₙ₋ₖ\] is a check matrix for C.”

**Sources:** none listed.

### An identity block lets systematic codes reveal their messages

**Remember:** A generator matrix G encodes message row u as uG, and is systematic when G begins with an identity block so uG starts with u.

*True by definition. Confidence: medium.* MSC 94B05 (Linear codes (general theory)). arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A generator matrix G encodes a message row u as uG. G is systematic if it begins with an identity block, so uG starts with a copy of u.

**Problem.** Every linear code admits a systematic generator after a suitable reordering of positions. The first positions of an uncorrupted codeword then give the original message.

**How the definition helps.** The identity block copies each message symbol into the first positions (our own argument). For a general generator with independent rows, row reduction turns the pivot columns into an identity block without changing the code, and reordering positions moves them to the front.

**Paper or page:** [Standard Generator Matrix for Linear Code/Examples/(3, 2) code in Z2](https://proofwiki.org/wiki/Standard_Generator_Matrix_for_Linear_Code/Examples/(3,_2)_code_in_Z2). It says: “G generates the linear code C:”

**Sources:** none listed.

### Codes as check-matrix kernels have distance equal to the fewest dependent columns

**Remember:** A check matrix of a linear code over a finite field is a matrix H whose kernel is the code, so codewords give zero linear combinations of H's columns.

*True by definition.* MSC 94B05 (Linear codes (general theory)), 94B65. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A check matrix of a linear code over a finite field is a matrix H whose kernel is the code. So a word is a codeword exactly when the combination of the columns of H with its entries as coefficients is zero.

**Problem.** Take a nonzero linear code with check matrix H. Its minimum distance equals the smallest number of linearly dependent columns of H.

**How the definition helps.** A nonzero codeword of weight w is a dependence among the w columns on its support, and any dependent set of columns gives a nonzero codeword supported inside it (our own). For a linear code, minimum distance equals the least nonzero weight (our own).

**Wikipedia:** [Linear code](https://en.wikipedia.org/wiki/Linear_code). It says: “The distance d of a linear code C also equals the minimum number of linearly dependent columns of the check matrix H.”

**Sources:** none listed.

### Doubly even codes are self-orthogonal

**Remember:** A binary linear code is doubly even if every codeword contains a multiple of four ones.

*Rules out counterexamples.* MSC 94B05 (Linear codes (general theory)). arXiv math.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A binary linear code is doubly even if the number of ones in every codeword is a multiple of four.

**Problem.** Any two words in a doubly even binary linear code have dot product zero modulo two.

**How the definition helps.** The sum of two codewords is a codeword, and its count of ones is the two counts minus twice their overlap (our own). All three counts are multiples of four, so the overlap is even, and the overlap modulo two is the dot product (our own proof). The even code spanned by 110 and 011 fails, since those words overlap in one position.

**nLab:** [binary linear code](https://ncatlab.org/nlab/show/binary+linear+code). It says: “Notice that the quadratic form (hence the bilinear form) vanishes on a type II code C, so that we have C ⊂ C⊥ (i.e., C is isotropic).”

**Paper or page:** [Construction for both self-dual codes and LCD codes](https://arxiv.org/abs/2108.12544v1). It says: “If C is doubly even, then C is a self-orthogonal code.”

**Sources:** none listed.

### Dual distance gives uniform projections

**Remember:** For a linear code C over a finite field with a nonzero dual codeword, the dual distance is the least number of nonzero entries in a nonzero vector orthogonal to C.

*True by definition.* MSC 94B05 (Linear codes (general theory)), 94B25. arXiv math.IT, cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The dual distance of a linear code C over a finite field is the least number of nonzero positions of a nonzero dual codeword. A dual codeword is a vector orthogonal to all of C, and we assume a nonzero one exists. It is a linear relation that every codeword obeys on the positions where the dual codeword is nonzero.

**Problem.** Choose a codeword uniformly. On any set of fewer positions than the dual distance, all patterns of field elements occur equally often.

**How the definition helps.** On fewer positions than the dual distance, the codewords obey no linear relation (our own). So the projection of C there has zero orthogonal complement, and it is the whole space (our own). The projection is linear, so every pattern has the same number of preimages (our own).

**Wikipedia:** [Orthogonal array](https://en.wikipedia.org/wiki/Orthogonal_array). It says: “Then C⊥ (the orthogonal complement of the vector subspace C) is a (linear) OA(qⁿ⁻ᵐ, n, q, d − 1)”

**Sources:** none listed.

### Gram matrices detect code hulls

**Remember:** The hull of a linear code is its codewords orthogonal to the whole code under the ordinary dot product, while a generator matrix G has a basis of the code as its rows.

*True by definition.* MSC 94B05 (Linear codes (general theory)). arXiv math.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The hull of a linear code is the set of its codewords orthogonal to the whole code under the ordinary dot product. A generator matrix G of the code is a matrix whose rows form a basis of the code.

**Problem.** For a code of dimension k with generator matrix G, the hull dimension equals k minus the rank of GGᵀ. The hull is zero exactly when GGᵀ is invertible.

**How the definition helps.** Each codeword is aG for a row vector a, and its dot products with the basis rows are the entries of aGGᵀ. So aG is in the hull exactly when a lies in the left kernel of GGᵀ, and a ↦ aG is injective (our own proof). Rank–nullity gives that kernel the dimension k − rank(GGᵀ).

**Paper or page:** [Construction for both self-dual codes and LCD codes](https://arxiv.org/abs/2108.12544v1). It says: “Then rank(GGᵀ) = k − dim(Hull(C)).”

**Sources:** none listed.

### Hamming check matrices with every nonzero column make Hamming codes perfect

**Remember:** For m ≥ 1, the binary Hamming code is all binary words x with Hx = 0, where check matrix H has each nonzero m-bit column once.

*True by definition. Confidence: medium.* MSC 94B05 (Linear codes (general theory)), 94B35. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For m ≥ 1, the binary Hamming code is the set of binary words x with Hx = 0. The columns of the check matrix H are all the nonzero m-bit columns, each used once.

**Problem.** Every binary word of length 2ᵐ − 1 is within one bit change of exactly one codeword of the binary Hamming code. Codes with this property are called perfect.

**How the definition helps.** Flipping bit j adds column j to Hx, so each nonzero result names exactly one bit (our own). If Hx = 0, every single flip gives a nonzero result, so no other codeword is within one change (our own). If Hx ≠ 0, exactly one column equals Hx, so exactly one flip reaches a codeword (our own).

**Wikipedia:** [Hamming code](https://en.wikipedia.org/wiki/Hamming_code). It says: “The parity-check matrix H of a Hamming code is constructed by listing all columns of length m that are pair-wise independent.”

**Sources:**

- [Richard W. Hamming, Error Detecting and Error Correcting Codes (1950)](https://doi.org/10.1002/j.1538-7305.1950.tb00463.x)

### Independent columns preserve dual optimality

**Remember:** A length-n dimension-k linear code is maximum distance separable if its minimum distance is n − k + 1, meaning every k generator columns are independent.

*True by definition.* MSC 94B05 (Linear codes (general theory)), 94B65. arXiv math.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A linear code of length n and dimension k is maximum distance separable if its minimum distance is n − k + 1. Equivalently, every k columns of a generator matrix are linearly independent. A dual word, one orthogonal to the code, is exactly a linear dependence among those columns.

**Problem.** If 0 &lt; k &lt; n, the dual of a maximum distance separable linear code is also maximum distance separable.

**How the definition helps.** A nonzero dual word is a dependence among the columns on its support, so its support has more than k positions (our own). The dual has dimension n − k, so its Singleton bound is k + 1, which it therefore meets (our own).

**Wikipedia:** [Singleton bound](https://en.wikipedia.org/wiki/Singleton_bound). It says: “C⊥ is an MDS code.”

**Sources:** none listed.

### Ordering Hamming checks by field powers makes shifts preserve the code

**Remember:** For r ≥ 2 and α generating the nonzero elements of the 2ʳ-element field, the binary Hamming code holds words of length 2ʳ − 1 whose labels 1, α, α², … at ones sum to zero.

*True by definition.* MSC 94B05 (Linear codes (general theory)). arXiv cs.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For r ≥ 2, let α generate the nonzero elements of the field with 2ʳ elements. Label the 2ʳ − 1 positions of a binary word by 1, α, α², … in order. The binary Hamming code is the set of words whose labels at their ones sum to zero.

**Problem.** After a suitable reordering of its coordinates, every binary Hamming code is cyclic: each cyclic shift of a codeword is a codeword.

**How the definition helps.** A cyclic shift multiplies every label by α, and the last label wraps to 1 because α<sup>(2ʳ − 1)</sup> = 1 (our own argument). Multiplying by α keeps a zero sum zero, so the shift of a codeword is a codeword (our own argument). Written as binary vectors, the labels are the usual Hamming check columns, each nonzero r-bit column once.

**nLab:** [Hamming code](https://ncatlab.org/nlab/show/Hamming+code). It says: “A certain class of linear codes used for error correction in communication protocols.”

**Wikipedia:** [Cyclic code](https://en.wikipedia.org/wiki/Cyclic_code). It says: “any binary Hamming code of the form Ham(r, 2) is equivalent to a cyclic code,”

**Sources:** none listed.

### Reed–Solomon codes as polynomial evaluations have distance n − k + 1

**Remember:** A Reed–Solomon codeword evaluates a polynomial of degree below k at n distinct finite-field points.

*True by definition. Confidence: medium.* MSC 94B05 (Linear codes (general theory)), 94B65. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Reed–Solomon codeword lists the values of a polynomial of degree less than k at n distinct points of a finite field.

**Problem.** A Reed–Solomon code of length n with 1 ≤ k ≤ n has minimum distance n − k + 1.

**How the definition helps.** Two distinct such polynomials differ by a nonzero polynomial of degree less than k, which has fewer than k roots (our own). So two codewords agree in at most k − 1 places, which gives distance at least n − k + 1 (our own). Equality holds: a polynomial of degree k − 1 with k − 1 of the points as roots gives weight n − k + 1 (our own).

**Wikipedia:** [Reed–Solomon error correction](https://en.wikipedia.org/wiki/Reed%E2%80%93Solomon_error_correction). It says: “every codeword of the Reed–Solomon code is a sequence of function values of a polynomial of degree less than k.”

**Sources:**

- [Irving S. Reed and Gustave Solomon, Polynomial Codes Over Certain Finite Fields (1960)](https://doi.org/10.1137/0108018)

### A complementary factor gives one polynomial test for cyclic codes

**Remember:** A length-n cyclic code over a finite field is the multiples of a divisor g of xⁿ − 1 modulo xⁿ − 1, and its check factor is h with gh = xⁿ − 1.

*True by definition.* MSC 94B15 (Cyclic codes), 94B05. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A length-n cyclic code over a finite field consists of the multiples of g modulo xⁿ − 1, where g divides xⁿ − 1. Its check factor is the complementary factor h, with gh = xⁿ − 1.

**Problem.** A word polynomial c belongs to the cyclic code exactly when c times h has remainder zero modulo xⁿ − 1.

**How the definition helps.** If c = ag, then ch = a(xⁿ − 1) (our own argument). Conversely, if ch = a(xⁿ − 1) = agh, cancelling h gives c = ag.

**Wikipedia:** [Cyclic code](https://en.wikipedia.org/wiki/Cyclic_code). It says: “This must be a divisor of xⁿ − 1.”

**Sources:** none listed.

### Cyclic codes as polynomial ideals have unique monic generators

**Remember:** Viewing length-n words as polynomials modulo xⁿ − 1, a cyclic code is an ideal: a subspace closed under multiplication by any polynomial.

*True by definition. Confidence: medium.* MSC 94B15 (Cyclic codes), 94B05. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Write a length-n word as a polynomial modulo xⁿ − 1, so rotating its positions multiplies it by x. A cyclic code is then an ideal of this ring: a subspace closed under multiplication by any polynomial.

**Problem.** Every cyclic code of length n over a finite field is generated by exactly one monic polynomial, one with leading coefficient one, that divides xⁿ − 1.

**How the definition helps.** The code’s preimage in the polynomial ring is an ideal containing xⁿ − 1, and division with remainder gives it a unique monic generator, which divides xⁿ − 1 (our own). Any monic divisor of xⁿ − 1 that generates the code also generates this preimage, so it is that generator (our own).

**Wikipedia:** [Cyclic code](https://en.wikipedia.org/wiki/Cyclic_code). It says: “Cyclic codes can be linked to ideals in certain rings.”

**Sources:** none listed.

### Polynomial generators make cyclic code dimensions a degree count

**Remember:** Over a finite field, a cyclic code with degree-d generator g dividing xⁿ − 1 consists of the polynomials of degree below n divisible by g.

*True by definition.* MSC 94B15 (Cyclic codes), 94B05. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Over a finite field, write length-n words as polynomials of degree below n. A cyclic code with generator g, a divisor of xⁿ − 1 of degree d, is the set of these polynomials that g divides.

**Problem.** A cyclic code of length n whose generator g has degree d has dimension n − d.

**How the definition helps.** The codewords are exactly the products ag with a of degree below n − d. The multiplier a has n − d free coefficients, and division by g recovers it uniquely (our own argument). Reducing a multiple of g modulo xⁿ − 1 keeps it divisible by g, so this matches the description by multiples modulo xⁿ − 1.

**Wikipedia:** [Cyclic code](https://en.wikipedia.org/wiki/Cyclic_code). It says: “If the generator polynomial g has degree d then the rank of the code C is n−d.”

**Sources:** none listed.

### Reversing the check factor generates the dual cyclic code

**Remember:** A length-n cyclic code over a finite field with generator g has check factor h = (xⁿ − 1)/g, reciprocal reversing coefficients, and dual of words orthogonal to every codeword.

*True by definition.* MSC 94B15 (Cyclic codes), 94B05. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A cyclic code of length n over a finite field has a generator g, and its check factor is h = (xⁿ − 1)/g. The reciprocal of a polynomial lists its coefficients in reverse order. The dual of a code is the set of words b with zero dot product with every codeword.

**Problem.** The dual of a cyclic code is cyclic, and its generator is the reciprocal of the check factor h, scaled to have leading coefficient one.

**How the definition helps.** The dot products of b with all shifts of a word c are the coefficients of c(x)b(x⁻¹) modulo xⁿ − 1 (our own). So b is in the dual exactly when g(x)b(x⁻¹) ≡ 0 modulo xⁿ − 1, that is, when b(x⁻¹) is a multiple of h (our own argument). Substituting x⁻¹ back turns h into its reciprocal times a power of x, which is invertible modulo xⁿ − 1.

**Wikipedia:** [Cyclic code](https://en.wikipedia.org/wiki/Cyclic_code). It says: “If C is a cyclic code, the dual code C⊥ is also a cyclic code.”

**Sources:** none listed.

### A constant term detects bursts

**Remember:** A binary cyclic redundancy check accepts multiples of a degree r ≥ 1 generator g with constant term 1, and a burst of length ≤ r is a nonzero shift xⁱe(x) with e of degree below r.

*Rules out counterexamples.* MSC 94B20 (Burst-correcting codes), 94B15. arXiv cs.IT, math.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A binary cyclic redundancy check accepts exactly the multiples of its generator polynomial g, which has degree r ≥ 1 and constant term one. A burst of length at most r is a nonzero error xⁱe(x), a shift of a polynomial e of degree below r.

**Problem.** The cyclic redundancy check detects every burst of length at most r, that is, every nonzero error confined to r consecutive positions.

**How the definition helps.** The constant term one means that x does not divide g. So if g divided xⁱe it would divide e, which is impossible for a nonzero e of degree below r (our own). Without the constant term the check fails: for g = x², the one-bit error x² passes (our own).

**Wikipedia:** [Cyclic redundancy check](https://en.wikipedia.org/wiki/Cyclic_redundancy_check). It says: “if it includes the "+1" term, the code will be able to detect error patterns that are confined to a window of r contiguous bits.”

**Sources:**

- [W. W. Peterson and D. T. Brown, Cyclic Codes for Error Detection (1961)](https://doi.org/10.1109/JRPROC.1961.287814)

### A factor of x plus one catches every odd bit error

**Remember:** A cyclic redundancy check encodes bits as binary polynomial coefficients and accepts exactly the multiples of a generator polynomial g.

*Rules out counterexamples.* MSC 94B20 (Burst-correcting codes), 94B05. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A cyclic redundancy check treats bits as the coefficients of a binary polynomial and accepts exactly the multiples of a generator polynomial g.

**Problem.** A cyclic redundancy check with generator divisible by x + 1 detects every odd number of bit flips.

**How the definition helps.** If x + 1 divides g, every accepted polynomial vanishes at x = 1, so it has an even number of ones. An odd number of flips changes the value at x = 1, so the received word is not a multiple of g (our own argument). Without the factor x + 1, g has an odd number of ones, so the error pattern g itself passes whenever it fits the block.

**Wikipedia:** [Cyclic redundancy check](https://en.wikipedia.org/wiki/Cyclic_redundancy_check). It says: “which adds to the code the ability to detect all errors affecting an odd number of bits.”

**Sources:** none listed.

### A lightest error in each coset gives nearest decoding

**Remember:** For linear code C and received word y, coset y − C lists all possible errors, and a coset leader has least weight, fewest nonzero symbols, in its coset.

*True by definition.* MSC 94B35 (Decoding), 94B05. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a linear code C and a received word y, the coset y − C lists every possible error, one for each possible sent codeword. A coset leader is a word of least weight in a coset, where weight counts nonzero symbols.

**Problem.** Subtracting the leader of a received word’s coset gives a nearest codeword. Tied leaders may give different nearest codewords.

**How the definition helps.** The weight of y − c is the distance from y to c, so the lightest error marks a nearest codeword (our own argument). Fixing one leader per coset in advance settles ties and avoids repeating the search.

**Wikipedia:** [Standard array](https://en.wikipedia.org/wiki/Standard_array). It says: “Choose any vector of minimum weight not already in the array.”

**Paper or page:** [Element of Group is in Unique Coset of Subgroup/Left](https://proofwiki.org/wiki/Element_of_Group_is_in_Unique_Coset_of_Subgroup/Left). It says: “Let H be a subgroup of G.”

**Sources:** none listed.

### Error locators linearize Reed–Solomon decoding

**Remember:** For degree &lt; k values sent at n distinct aᵢ and received as rᵢ, an error locator is nonzero E of degree ≤ t zero where rᵢ is wrong, giving linear equations N(aᵢ) = E(aᵢ)rᵢ.

*Makes the theorem clean to state or prove.* MSC 94B35 (Decoding). arXiv cs.IT, math.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Reed–Solomon message is a polynomial f of degree below k, sent as its values at n distinct points aᵢ and received as values rᵢ. An error locator is a nonzero polynomial E of degree at most t that vanishes at every point aᵢ where rᵢ is wrong. The locator equations N(aᵢ) = E(aᵢ)rᵢ, one for every i, are linear in the coefficients of the unknown polynomials N and E.

**Problem.** Suppose at most t errors occur and n − k ≥ 2t. Every nonzero solution (N, E) of the locator equations with deg N &lt; k + t and deg E ≤ t gives f = N/E.

**How the definition helps.** An error locator E gives the solution N = Ef, since E(aᵢ) = 0 wherever rᵢ ≠ f(aᵢ). For any solution, N − Ef has degree below k + t but vanishes at the n − t ≥ k + t correct points (our own proof). So N = Ef, and E ≠ 0 because otherwise N = 0 too.

**Paper or page:** [Code-based Cryptography: Lecture Notes](https://arxiv.org/abs/2304.03541v1). It says: “Then, N₁/E₁ = N₂/E₂ = f.”

**Sources:** none listed.

### Rare independent bit flips make nearest decoding most likely

**Remember:** A binary symmetric channel independently flips each sent bit of a length-n word with probability p satisfying 0 &lt; p &lt; ½.

*Rules out counterexamples.* MSC 94B35 (Decoding), 94B05. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A binary symmetric channel flips each sent bit of a length-n word independently with probability p, where 0 &lt; p &lt; ½.

**Problem.** Suppose equally likely codewords are sent over a binary symmetric channel. Given the received word, the most probable sent codewords are exactly those that differ from it in the fewest positions.

**How the definition helps.** A codeword at distance s from the received word produces it with probability pˢ(1 − p)ⁿ⁻ˢ. Each extra mismatch multiplies this probability by p/(1 − p) &lt; 1 (our own argument). Equal priors make the posterior proportional to it, so the fewest mismatches win. At p = ½ all candidates tie.

**Wikipedia:** [Binary symmetric channel](https://en.wikipedia.org/wiki/Binary_symmetric_channel). It says: “D is called a maximum likelihood decoding function.”

**Sources:** none listed.

### Syndromes label cosets

**Remember:** The syndrome of a column word x is Hx for a finite-field matrix H whose kernel is the code C.

*True by definition.* MSC 94B35 (Decoding), 94B05. arXiv cs.IT, math.IT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The syndrome of a column word x is Hx, where H is a matrix over a finite field whose kernel is the code C.

**Problem.** Two words have the same syndrome exactly when they belong to the same translate of C.

**How the definition helps.** Since H is linear, two words x and y have equal syndromes exactly when H(x − y) = 0. This says that x − y lies in C, that is, x and y share the translate x + C.

**Paper or page:** [Code-based Cryptography: Lecture Notes](https://arxiv.org/abs/2304.03541v1). It says: “𝒞(a) = 𝒞(b) ⇔ Haᵀ = Hbᵀ.”

**Sources:** none listed.

### The decoding radius excludes ties

**Remember:** For least Hamming distance d between distinct codewords, the guaranteed decoding radius is ⌊(d − 1)/2⌋.

*Rules out counterexamples.* MSC 94B35 (Decoding). arXiv cs.IT, math.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let d be the least Hamming distance, the number of differing positions, between distinct codewords. The guaranteed decoding radius is ⌊(d − 1)/2⌋, so twice the radius is less than d.

**Problem.** Every word within the guaranteed radius of a codeword has exactly one codeword within that radius.

**How the definition helps.** If two codewords were within this radius of one word, the triangle inequality would put them less than d apart. With radius ⌊d/2⌋ ties occur: in {0000, 1111}, the word 0011 is two positions from both (our own example).

**Paper or page:** [Code-based Cryptography: Lecture Notes](https://arxiv.org/abs/2304.03541v1). It says: “balls of radius (d−1)/2 centered at codewords are disjoint”

**Sources:** none listed.

### Gray labels preserve Lee distance

**Remember:** Lee distance over 0, 1, 2, 3 sums short steps around that four-point circle, while Gray labels 00, 01, 11, 10 trace a two-bit square.

*True by definition.* MSC 94B60 (Other types of codes). arXiv math.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Lee distance on words over the residues 0, 1, 2, 3 counts steps the short way around this four-point circle, summed over positions. The Gray labels of 0, 1, 2, 3 are 00, 01, 11, 10, which go around a two-bit square.

**Problem.** Applying the labels at each position converts Lee distance into Hamming distance, the number of differing bits.

**How the definition helps.** Neighboring residues get labels that differ in one bit, and opposite residues get labels that differ in two. So at each position the Lee distance of two residues equals the Hamming distance of their labels (our own proof). Both distances add over positions.

**Wikipedia:** [Lee distance](https://en.wikipedia.org/wiki/Lee_distance). It says: “However, there exists a Gray isometry (weight-preserving bijection)”

**Sources:** none listed.

### Erasure recovery by projection gives the Singleton bound on code size

**Remember:** A code corrects e erasures if deleting any e positions never makes two distinct codewords equal.

*True by definition. Confidence: medium.* MSC 94B65 (Bounds on codes), 94B05. arXiv cs.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A code corrects e erasures if deleting any e positions never makes two distinct codewords equal.

**Problem.** A code of length n over q symbols, with at least two words and minimum distance d, has at most qⁿ⁻ᵈ⁺¹ words. This is the Singleton bound.

**How the definition helps.** A code of minimum distance d corrects d − 1 erasures, since two distinct codewords still differ outside any d − 1 positions (our own). So deleting a fixed set of d − 1 positions maps the code injectively into the qⁿ⁻ᵈ⁺¹ strings on the remaining positions (our own).

**Wikipedia:** [Erasure code](https://en.wikipedia.org/wiki/Erasure_code). It says: “any k out of the n code word symbols are sufficient to recover the original message”

**Sources:**

- [Richard C. Singleton, Maximum Distance q-nary Codes (1964)](https://doi.org/10.1109/TIT.1964.1053661)

### Lists extend the sphere-packing bound

**Remember:** A code is list decodable with list size L at radius t when no word lies in more than L radius-t codeword balls.

*True by definition.* MSC 94B65 (Bounds on codes), 94B35. arXiv math.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A code is list decodable with list size L at radius t if every word has at most L codewords within t changes. Equivalently, no word lies in more than L of the radius-t balls around codewords.

**Problem.** Take a code of length n over q symbols that is list decodable with list size L at radius t. Its size times the size of a radius-t ball is at most L times qⁿ.

**How the definition helps.** Count the pairs of a codeword and a word within t changes of it (our own). By codeword this is the code size times the ball size; by word it is at most L times qⁿ.

**Wikipedia:** [List decoding](https://en.wikipedia.org/wiki/List_decoding). It says: “the number of codewords c ∈ C within Hamming distance pn from y is at most L.”

**Sources:** none listed.

### Maximal codes cover the space

**Remember:** For 1 ≤ d ≤ n, a length-n q-ary code with pairwise distance at least d is maximal when no word can be added while keeping distance at least d.

*True by definition.* MSC 94B65 (Bounds on codes). arXiv math.IT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Take a code of length-n words over q symbols whose distinct codewords differ in at least d positions, with 1 ≤ d ≤ n. The code is maximal if no word can be added without breaking this distance condition.

**Problem.** A maximal code covers every word with balls of radius d − 1, where a ball contains words within that many changes of its center. Its size is at least the number of all words divided by the size of one such ball.

**How the definition helps.** No word can be added, so every word is within d − 1 changes of some codeword (our own). So the balls of radius d − 1 around codewords cover all qⁿ words (our own). Each ball has the same size, so the code size times that size is at least qⁿ, even with overlaps (our own).

**Wikipedia:** [Gilbert–Varshamov bound](https://en.wikipedia.org/wiki/Gilbert%E2%80%93Varshamov_bound). It says: “since otherwise we could add x to the code whilst maintaining the code's minimum Hamming distance d”

**Sources:** none listed.

### Signed words yield Plotkin’s bound

**Remember:** The signed word of a length-n binary word is the real vector replacing each 0 with +1 and each 1 with −1.

*True by definition.* MSC 94B65 (Bounds on codes). arXiv math.IT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The signed word of a binary word of length n is the real vector with +1 for each zero and −1 for each one.

**Problem.** For a binary code of length n with at least two words, let d be the smallest number of positions where two distinct words differ. If d &gt; n/2, the code size is at most 2d divided by 2d − n.

**How the definition helps.** Two words that differ at s positions have signed words with dot product n − 2s. So distinct codewords have dot products at most n − 2d &lt; 0, yet the sum of all M signed words has nonnegative squared length (our own proof). Expanding gives 0 ≤ Mn + M(M − 1)(n − 2d), which rearranges to M ≤ 2d/(2d − n).

**Wikipedia:** [Plotkin bound](https://en.wikipedia.org/wiki/Plotkin_bound). It says: “The bound is proved by bounding the quantity ∑\[(x,y) ∈ C², x ≠ y\] d(x,y) in two different ways.”

**Sources:**

- [Morris Plotkin, Binary Codes with Specified Minimum Distance (1960)](https://doi.org/10.1109/TIT.1960.1057584)

### Causal conditioning splits feedback information

**Remember:** Forward directed information sums I(Xⁱ; Yᵢ ∣ Yⁱ⁻¹), and delayed reverse information sums I(Yⁱ⁻¹; Xᵢ ∣ Xⁱ⁻¹), where Xⁱ and Yⁱ are histories through i.

*True by definition.* MSC 94A17 (Measures of information, entropy), 94A24. arXiv math.IT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Forward directed information adds, over times i, what the inputs through time i tell about Yᵢ beyond past outputs: I(Xⁱ; Yᵢ ∣ Yⁱ⁻¹). Delayed reverse information adds what past outputs tell about Xᵢ beyond past inputs: I(Yⁱ⁻¹; Xᵢ ∣ Xⁱ⁻¹). Here Xⁱ is the history through time i, empty at time zero.

**Problem.** For equal-length streams of finite-valued symbols, forward information plus delayed reverse information equals their mutual information, the average uncertainty either stream removes about the other.

**How the definition helps.** Both sums come from one entropy chain rule in the interleaved order X₁, Y₁, X₂, Y₂, … (our own proof). Subtract that joint entropy from the sum of the two stream entropies, and group the terms by the predicted symbol.

**Wikipedia:** [Directed information](https://en.wikipedia.org/wiki/Directed_information). It says: “except one conditions on "past" and "present" symbols yⁱ rather than all symbols yⁿ.”

**Sources:** none listed.

### Collision bias bounds distance from uniform

**Remember:** For uniform h from a finite family of m-output maps and independent X, X′ from one law, collision bias is m·Pr\[h(X) = h(X′)\] − 1.

*True by definition.* MSC 94A17 (Measures of information, entropy), 94A60. arXiv cs.CR, cs.IT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Choose h uniformly from a finite family of maps to m outputs, and, independently of h, draw X and X′ independently from one input law. The collision bias is ε = m·Pr\[h(X) = h(X′)\] − 1.

**Problem.** Averaged over h, the total variation distance of h(X) from uniform is at most ½√ε, where ε is the collision bias. Total variation distance is half the sum of the absolute differences of the output probabilities.

**How the definition helps.** For fixed h with output probabilities pᵧ, m times the collision probability minus 1 equals m·∑ (pᵧ − 1/m)². Cauchy–Schwarz bounds ∑ \|pᵧ − 1/m\| by the square root of m·∑ (pᵧ − 1/m)², which is the bias for that h (our own derivation). Averaging over h and using concavity of the square root gives the claim.

**nLab:** [collision entropy](https://ncatlab.org/nlab/show/collision+entropy). It says: “of the probability that two independent random variables, both described by p, will take the same value.”

**Paper or page:** [Code-based Cryptography: Lecture Notes](https://arxiv.org/abs/2304.03541v1). It says: “𝔼ₕ(Δ(𝒟(h), 𝒰)) ≤ ½ √ε.”

**Sources:**

- [Thomas Debris-Alazard, Code-based Cryptography: Lecture Notes (2023)](https://arxiv.org/abs/2304.03541v1)

### Conditional entropies converge monotonically to the stationary entropy rate

**Remember:** The entropy rate of a finite-valued process X₁, X₂, … is the limit of H(Xₙ ∣ X₁, …, Xₙ₋₁) as n → ∞, when it exists.

*True by definition.* MSC 94A17 (Measures of information, entropy), 60G10. arXiv cs.IT, math.PR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite-valued process X₁, X₂, …, let hₙ = H(Xₙ ∣ X₁, …, Xₙ₋₁) be the entropy of Xₙ given all earlier symbols. The entropy rate of the process is the limit of hₙ, if the limit exists.

**Problem.** For a stationary process on a finite set of symbols, the conditional entropies hₙ never increase, so the entropy rate exists. The joint entropy per symbol tends to the entropy rate.

**How the definition helps.** Extra conditioning cannot raise entropy, so stationarity gives hₙ₊₁ ≤ H(Xₙ₊₁ ∣ X₂, …, Xₙ) = hₙ, and hₙ ≥ 0 makes the sequence converge (our own). By the chain rule, H(X₁, …, Xₙ)/n is the average of h₁, …, hₙ, so it has the same limit (our own).

**Wikipedia:** [Entropy rate](https://en.wikipedia.org/wiki/Entropy_rate). It says: “For strongly stationary stochastic processes, the entropy rate equals the limit of that sequence”

**Sources:** none listed.

### Entropy power adds at fixed shape

**Remember:** The entropy power of X in ℝⁿ is the coordinate variance of the independent equal-variance Gaussian with the same differential entropy.

*Makes the theorem clean to state or prove.* MSC 94A17 (Measures of information, entropy). arXiv math.IT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let X be a random vector in ℝⁿ with finite differential entropy. Its entropy power is the variance of each coordinate of the Gaussian with independent equal-variance coordinates and the same entropy.

**Problem.** For independent Gaussian vectors with positive definite proportional covariances, the entropy power of their sum equals the sum of their entropy powers.

**How the definition helps.** For a Gaussian with covariance K, the entropy power equals the nth root of det K. So covariances K and cK give entropy powers N and cN, because det(cK)<sup>(1/n)</sup> = c·det(K)<sup>(1/n)</sup> (our own calculation). Independence makes the sum Gaussian with covariance (1 + c)K, so its entropy power is (1 + c)N.

**Wikipedia:** [Entropy power inequality](https://en.wikipedia.org/wiki/Entropy_power_inequality). It says: “In particular, N(X) = \|K\|¹⁄ⁿ when X is normally distributed with covariance matrix K.”

**Sources:** none listed.

### Jensen–Shannon divergence as mutual information cannot exceed one bit

**Remember:** The Jensen–Shannon divergence of P and Q is the mutual information between X and a fair coin Z that selects P or Q for X.

*True by definition.* MSC 94A17 (Measures of information, entropy). arXiv cs.IT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Toss a fair coin Z, and draw X from P on heads and from Q on tails. The Jensen–Shannon divergence is the mutual information between X and Z: how much X reveals about the coin.

**Problem.** With logarithms to base 2, Jensen–Shannon divergence lies between 0 and 1. It is 0 exactly when P and Q are the same law.

**How the definition helps.** Information about a fair coin lies between 0 and its entropy, which is one bit. It is zero exactly when X and Z are independent, that is, when P and Q coincide (our own).

**Wikipedia:** [Jensen–Shannon divergence](https://en.wikipedia.org/wiki/Jensen%E2%80%93Shannon_divergence). It says: “It follows from the above result that the Jensen–Shannon divergence is bounded by 0 and 1 because mutual information is non-negative and bounded by H(Z) = 1 in base 2 logarithm.”

**Sources:**

- [J. Lin, Divergence measures based on the Shannon entropy, IEEE Transactions on Information Theory 37 (1991) 145–151](https://doi.org/10.1109/18.61115)

### Likelihood ratios encode Rényi moments

**Remember:** For q &gt; 0 on a finite set, the likelihood-ratio distribution is the law of p(x)/q(x) under x \~ q, whose a-th moment fixes order-a Rényi divergence for a ≠ 1.

*Makes the theorem clean to state or prove.* MSC 94A17 (Measures of information, entropy). arXiv math.IT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For laws p and q on a finite set with q positive, the likelihood-ratio distribution is the law of p(x)/q(x) when x is drawn from q. The Rényi divergence of order a ≠ 1 is a function of the a-th moment 𝔼<sub>q</sub>\[(p/q)ᵃ\] of this law.

**Problem.** The Rényi divergences of orders in any open subinterval of (0, ∞) determine this ratio distribution on a finite set.

**How the definition helps.** That moment is ∑ wⱼ ρⱼᵃ, a sum of exponentials in a weighted by the q-masses wⱼ of the positive ratios ρⱼ (our own proof). Distinct exponentials are linearly independent on any open interval, so these moments fix the ratios and weights, and the remaining mass sits at zero.

**Paper or page:** [Sufficiency of Rényi divergences](https://arxiv.org/abs/2304.12989v6). It says: “Let p ≪ q be probability distributions on a measurable space X. Then there is a probability measure q̃ on (−∞,∞\]”

**Sources:**

- [Sufficiency of Rényi divergences](https://arxiv.org/abs/2304.12989v6)

### Likelihood ratios survive sufficient compression

**Remember:** For convex f with f(1) = 0, the f-information of finite X, Y is the product-law mean of f(r), where r is joint divided by product probability.

*True by definition.* MSC 94A17 (Measures of information, entropy), 68P30. arXiv cs.IT, math.IT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For finite variables X and Y, let r be the joint probability divided by the product of the marginal probabilities, where that product is positive. The f-information is the mean of f(r) under the product law, for a finite convex f with f(1) = 0. So it depends only on the values of r and their weights under the product law.

**Problem.** Suppose statistics S of X and T of Y determine this ratio. Replacing X and Y by S and T preserves their f-information.

**How the definition helps.** If S and T determine r, each group of cells with the same values of S and T has one ratio, so the grouped joint and product probabilities have that same ratio (our own proof). The grouped mean is therefore unchanged. The paper links this ratio condition to sufficiency.

**Paper or page:** [Separable Computation of Information Measures](https://arxiv.org/abs/2501.15301v1). It says: “we have I𝒻(X; Y) = I𝒻(S; T).”

**Sources:**

- [Xiangxiang Xu, Lizhong Zheng, Separable Computation of Information Measures (2025)](https://arxiv.org/abs/2501.15301v1)

### Moment-matched exponential densities uniquely maximize entropy

**Remember:** A moment-matched exponential density is proportional to exp(λ₁f₁ + ⋯ + λₙfₙ) against a reference measure, with λⱼ giving each fⱼ mean aⱼ.

*True by definition. Confidence: medium.* MSC 94A17 (Measures of information, entropy), 62B10. arXiv cs.IT, math.ST. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Fix real functions f₁, …, fₙ, target means a₁, …, aₙ and a reference measure. The moment-matched exponential density p\*, taken with respect to the reference measure, is proportional to exp(λ₁f₁ + ⋯ + λₙfₙ). Its coefficients λⱼ are chosen so that p\* exists and each fⱼ has mean aⱼ under p\*.

**Problem.** Among densities with the target means and finite entropy, the moment-matched exponential density p\* uniquely maximizes entropy, provided its entropy is finite. Here entropy means the average of minus the log density.

**How the definition helps.** Since log p\* is a constant plus a combination of the fⱼ, every density q with the same means gives log p\* the same average (our own). Hence H(p\*) − H(q) = D(q‖p\*), the relative entropy of q from p\* (our own). Gibbs’ inequality makes this nonnegative, with equality only when q = p\* almost everywhere (our own).

**Wikipedia:** [Maximum entropy probability distribution](https://en.wikipedia.org/wiki/Maximum_entropy_probability_distribution). It says: “In the case of equality constraints, this theorem is proved with the calculus of variations and Lagrange multipliers.”

**Sources:** none listed.

### Relative entropy by the Donsker–Varadhan formula cannot grow under maps

**Remember:** The Donsker–Varadhan formula defines the relative entropy of P from Q as sup<sub>f</sub> (𝔼<sub>P</sub>\[f\] − log 𝔼<sub>Q</sub>\[eᶠ\]) over real test functions f.

*True by definition. Confidence: medium.* MSC 94A17 (Measures of information, entropy), 62B10. arXiv cs.IT, math.IT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let P and Q be laws on the same set. The score of a real test function f is the mean of f under P minus the log of the mean of eᶠ under Q. The Donsker–Varadhan formula defines the relative entropy of P from Q as the supremum of the score over all test functions.

**Problem.** Applying the same map to two distributions on a finite set cannot increase their relative entropy.

**How the definition helps.** A test function on the output of a map, composed with the map, is a test function on the input with the same score. So every score on the output is also a score on the input, and the output supremum is at most the input supremum (our own proof). The Donsker–Varadhan theorem says this supremum is the usual relative entropy.

**Wikipedia:** [Kullback–Leibler divergence](https://en.wikipedia.org/wiki/Kullback%E2%80%93Leibler_divergence). It says: “Donsker and Varadhan's variational formula”

**Sources:**

- [Monroe D. Donsker and S. R. Srinivasa Varadhan, Asymptotic Evaluation of Certain Markov Process Expectations for Large Time IV (1983)](https://doi.org/10.1002/cpa.3160360204)

### Rényi entropy as a slope of log moments decreases with order

**Remember:** For F(t) = log 𝔼\[p(X)ᵗ\], the Rényi entropy of order 1 + t is −F(t)/t for t ≥ −1, t ≠ 0, and −F′(0) at order 1.

*True by definition. Confidence: medium.* MSC 94A17 (Measures of information, entropy). arXiv cs.IT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For X drawn from a finite probability vector p, let F(t) = log 𝔼\[p(X)ᵗ\], so that F(0) = 0. For t ≥ −1 and t ≠ 0, the Rényi entropy of order 1 + t is −F(t)/t. At order one it is −F′(0), the Shannon entropy.

**Problem.** Rényi entropy does not increase as its order α ≥ 0 grows, with Shannon entropy at order one.

**How the definition helps.** Since F(0) = 0, the quotient F(t)/t is the slope of the chord of F from 0 to t. Hölder’s inequality makes F convex, so these slopes increase with t and their negatives decrease (our own proof). The slope F′(0) lies between the chord slopes for negative and positive t, so Shannon entropy fits at order one (our own).

**nLab:** [Rényi entropy](https://ncatlab.org/nlab/show/R%C3%A9nyi+entropy). It says: “The Rényi entropy is an anti-monotone function in the order-parameter α”

**Sources:** none listed.

### Sufficiency preserves the information bottleneck

**Remember:** S is sufficient for Y if the law of Y given X depends only on S; the information bottleneck at r is min I(U; X) over U from X with I(U; Y) ≥ r.

*Makes the theorem clean to state or prove.* MSC 94A17 (Measures of information, entropy), 68P30. arXiv cs.IT, math.IT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A statistic S of X is sufficient for Y if Y depends on X only through S. That is, the conditional law of Y given X is a function of S. For each target r, the information bottleneck is the least I(U; X) among representations U drawn from X alone with I(U; Y) ≥ r.

**Problem.** For finite variables, replacing X by a sufficient statistic S leaves the information bottleneck trade-off with Y unchanged.

**How the definition helps.** Sufficiency lets us redraw any representation from S alone, using the conditional law of U given S, without changing its joint law with Y. Its cost becomes I(U; S) ≤ I(U; X). Conversely, a representation drawn from S is drawn from X at the same cost (our own).

**Paper or page:** [Separable Computation of Information Measures](https://arxiv.org/abs/2501.15301v1). It says: “the optimal U that achieves L\*IB(X, Y; β) satisfies U-S-X-Y.”

**Sources:**

- [Xiangxiang Xu, Lizhong Zheng, Separable Computation of Information Measures (2025)](https://arxiv.org/abs/2501.15301v1)

### The Donsker–Varadhan supremum makes relative entropy convex and lower semicontinuous

**Remember:** The Donsker–Varadhan formula writes relative entropy D(P‖Q) as sup<sub>g</sub> (∫g dP − log ∫eᵍ dQ) over bounded measurable g.

*True by definition. Confidence: medium.* MSC 94A17 (Measures of information, entropy), 60F10. arXiv cs.IT, math.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** By the Donsker–Varadhan formula, relative entropy D(P‖Q) is the supremum of ∫g dP − log ∫eᵍ dQ over bounded measurable functions g.

**Problem.** Relative entropy is jointly convex in P and Q. On a complete separable metric space it is also lower semicontinuous under weak convergence: the value at the limit is at most the lower limit of the values.

**How the definition helps.** Each term in the supremum is linear in P and convex in Q, and continuous under weak convergence when g is continuous (our own). A supremum of jointly convex functions is jointly convex, and a supremum of continuous functions is lower semicontinuous (our own). On a complete separable metric space, bounded continuous g already give the full supremum (our own).

**Wikipedia:** [F-divergence](https://en.wikipedia.org/wiki/F-divergence), [Kullback–Leibler divergence](https://en.wikipedia.org/wiki/Kullback%E2%80%93Leibler_divergence). It says: “D<sub>KL</sub>(P; Q) = sup<sub>g</sub> E<sub>P</sub>\[g(X)\] − ln E<sub>Q</sub>\[e<sup>g(X)</sup>\].”

**Paper or page:** [Large Deviations and Information theory for Sub-Critical SINR Randon Network Models](https://arxiv.org/abs/2104.03443v2). It says: “The function Iᵦ(φ) is convex and lower semi-continuous on the space ℳ(𝒲 × 𝒲).”

**Sources:**

- [M. D. Donsker and S. R. S. Varadhan, Asymptotic evaluation of certain Markov process expectations for large time IV, Communications on Pure and Applied Mathematics 36 (1983) 183–212](https://doi.org/10.1002/cpa.3160360204)

### The perspective definition makes all f-divergences jointly convex

**Remember:** For convex f on (0, ∞) with f(1) = 0, the f-divergence of densities p, q integrates q·f(p/q), using one-sided limits if one vanishes and 0 if both do.

*True by definition.* MSC 94A17 (Measures of information, entropy), 62B10. arXiv cs.IT, math.ST. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a convex f on the positive reals with f(1) = 0, the f-divergence of densities p and q integrates q·f(p/q). Where exactly one density vanishes it uses the one-sided limit, and where both vanish it uses zero.

**Problem.** Mix two pairs (P₁, Q₁) and (P₂, Q₂) using the same weight λ between 0 and 1 for the first pair. The divergence of the mixed pair is at most λD(P₁‖Q₁) + (1 − λ)D(P₂‖Q₂).

**How the definition helps.** Mixing the two pairs mixes p and q at every point, and the integrand (p, q) ↦ q·f(p/q) is jointly convex (our own). So the inequality holds at every point and survives integration. The integrand is jointly convex because, where both densities are positive, the mixed ratio is an average of the two ratios (our own). The weights are the shares of the mixed denominator, so convexity of f gives the inequality (our own).

**Wikipedia:** [F-divergence](https://en.wikipedia.org/wiki/F-divergence). It says: “This follows from the convexity of the mapping (p,q) ↦ q f(p/q) on ℝ₊².”

**Sources:** none listed.

### The supremum over partitions gives coarser information no more entropy

**Remember:** The entropy of a σ-algebra under μ is the supremum of −∑ μ(A) log μ(A) over its finite event partitions, counting μ(A) = 0 as zero.

*True by definition.* MSC 94A17 (Measures of information, entropy), 28D20. arXiv cs.IT, math.PR. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The entropy of a σ-algebra on a probability space with law μ is a supremum over its finite partitions into events. The quantity for a partition is −∑ μ(A) log μ(A) over its parts A, where parts of probability zero count zero.

**Problem.** A smaller σ-algebra has at most the entropy of a larger one on the same probability space. Thus H(f(Y)) ≤ H(Y) for any measurable f, with each variable’s entropy taken for the events it determines.

**How the definition helps.** Every finite partition into events of the smaller σ-algebra is also one for the larger, so the supremum over fewer partitions cannot be larger (our own). Every event determined by f(Y) is determined by Y, so H(f(Y)) ≤ H(Y) (our own).

**nLab:** [entropy](https://ncatlab.org/nlab/show/entropy). It says: “the entropy is the supremum, over all ways of expressing X as an internal disjoint union of finitely many elements of the σ-algebra M”

**Sources:** none listed.

### Tree factors simplify distribution matching

**Remember:** A tree model puts variables on a rooted tree and factors their joint law into the root probability times each child's probability given its parent.

*Makes the theorem clean to state or prove.* MSC 94A17 (Measures of information, entropy). arXiv math.IT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A tree model for a joint law of several variables uses a rooted tree whose vertices are the variables. It multiplies the root probability by one conditional probability per child, given its parent. Its log probability is therefore a sum with one term for the root and one term per edge.

**Problem.** For a finite joint law, a tree of maximum total pairwise mutual information minimizes relative entropy from the original law to the model. The model uses the original root and conditional probabilities.

**How the definition helps.** For a fixed tree, relative entropy splits term by term, and nonnegativity of relative entropy makes each term smallest with the original probabilities (our own). The minimum is then a constant minus the total mutual information on the tree edges, so the maximum-weight tree wins.

**Wikipedia:** [Chow–Liu tree](https://en.wikipedia.org/wiki/Chow%E2%80%93Liu_tree). It says: “only the sum of the pairwise mutual informations”

**Sources:**

- [C. K. Chow and C. N. Liu, Approximating Discrete Probability Distributions with Dependence Trees (1968)](https://doi.org/10.1109/TIT.1968.1054142)

### Giving polar channels the earlier bit preserves total symmetric capacity

**Remember:** Polar channels send U₁ + U₂ mod 2 and U₂ over two channel uses to decode U₁ from outputs and U₂ from outputs and U₁, with symmetric capacity as fair-bit mutual information.

*True by definition. Confidence: low.* MSC 94A24 (Coding theorems (Shannon theory)), 94A40. arXiv cs.IT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For independent fair bits U₁ and U₂, send U₁ + U₂ modulo two and U₂ through two uses of a channel. The first new channel sees both outputs and must find U₁; the second sees both outputs and U₁, and must find U₂. Symmetric capacity is the mutual information between a fair input bit and the output.

**Problem.** For a binary-input memoryless channel, the two new channels have total symmetric capacity twice that of the original channel.

**How the definition helps.** With U₁ revealed, the two capacities are the two terms of the chain rule, so they sum to the information both outputs give about (U₁, U₂) (our own proof). The transform is invertible, so the channel inputs are independent fair bits, and this total is twice the original capacity.

**Wikipedia:** [Polar code (coding theory)](https://en.wikipedia.org/wiki/Polar_code_%28coding_theory%29). It says: “which transforms the physical channel into virtual outer channels.”

**Sources:**

- [Erdal Arıkan, Channel Polarization (2009)](https://doi.org/10.1109/TIT.2009.2021379)

### Orthonormal representations make the Lovász number bound Shannon capacity

**Remember:** An orthonormal representation assigns unit vectors uᵢ to vertices with nonadjacent ones orthogonal, and Lovász θ is min maxᵢ 1/(c·uᵢ)² over them and unit vectors c.

*True by definition.* MSC 94A24 (Coding theorems (Shannon theory)), 05C50. arXiv cs.IT, math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An orthonormal representation of a finite graph gives each vertex i a real unit vector uᵢ, with nonadjacent vertices getting orthogonal vectors. The Lovász number θ is the least value of maxᵢ 1/(c·uᵢ)² over such representations and unit vectors c.

**Problem.** Let G be the confusability graph of a channel, with edges between symbols the channel can confuse. Its Shannon capacity, the best number of distinguishable symbols per use, is at most the Lovász number.

**How the definition helps.** In an optimal representation, every uᵢ has squared overlap at least 1/θ with c. Distinct codewords of length n differ in a coordinate with nonadjacent symbols, so the tensor products of their vectors are orthogonal (our own explanation of Lovász’s proof). Each has squared overlap at least θ⁻ⁿ with the tensor power of c, and Bessel’s inequality caps the total at one. So there are at most θⁿ codewords.

**Wikipedia:** [Lovász number](https://en.wikipedia.org/wiki/Lov%C3%A1sz_number). It says: “the Lovász number provides an upper bound on the Shannon capacity of graph”

**Sources:**

- [László Lovász, On the Shannon Capacity of a Graph (1979)](https://doi.org/10.1109/TIT.1979.1055985)

### Zero-error codes as independent sets in strong powers have convergent rates

**Remember:** Confusability graph G joins inputs sharing an output; length-n zero-error codes are independent sets of Gⁿ, where distinct words join if equal or joined at each coordinate.

*True by definition. Confidence: medium.* MSC 94A24 (Coding theorems (Shannon theory)), 05C69. arXiv cs.IT, math.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The confusability graph G of a channel joins two inputs when they can produce a common output. Its nth strong power Gⁿ joins two distinct words of length n when every position holds equal or joined symbols. A zero-error code of length n is an independent set of Gⁿ, a set with no joined pair.

**Problem.** For a memoryless channel with finite input and output sets, the zero-error rate (1/n) log α(Gⁿ) converges as n grows. Here α(Gⁿ) is the largest size of a zero-error code of length n.

**How the definition helps.** Putting any word of one zero-error code before any word of another gives a zero-error code of the summed length. So α(Gᵃ⁺ᵇ) ≥ α(Gᵃ)α(Gᵇ), and Fekete's lemma makes (1/n) log α(Gⁿ) converge to its supremum (our own argument). The rates are bounded by the log of the number of inputs.

**Wikipedia:** [Shannon capacity of a graph](https://en.wikipedia.org/wiki/Shannon_capacity_of_a_graph). It says: “the graph representing the length-two codewords and their confusable pairs is G ⊠ G”

**Sources:**

- [Claude E. Shannon, The Zero Error Capacity of a Noisy Channel (1956)](https://doi.org/10.1109/TIT.1956.1056798)

### Confusion graphs make maximal classes factor

**Remember:** A confusion graph joins symbols the decoder must distinguish, joins equal-length sequences if joined at some position, and defines independent sets as sets with no joined pair.

*Makes the theorem clean to state or prove.* MSC 94A29 (Source coding), 68P30. arXiv cs.IT, math.IT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a confusion graph, two source symbols are joined if the decoder must tell them apart. Two sequences of equal length are joined if their symbols are joined in at least one position. An independent set is a set of symbols, or of sequences, with no joined pair.

**Problem.** Every maximal independent set of the sequence confusion graph is a product of maximal independent sets of the symbol confusion graph.

**How the definition helps.** A set of sequences is independent exactly when, in each position, the symbols it uses form an independent set. So a maximal independent set lies inside the product of its projections, which is independent, and maximality makes them equal (our own proof). If a projection could grow, the product would grow too, so each projection is maximal.

**Paper or page:** [Information Leakage in Zero-Error Source Coding: A Graph-Theoretic Perspective](https://arxiv.org/abs/2102.01908v1). It says: “Consider any maximal independent set T ∈ 𝓘ₘₐₓ(Γₜ). We have T = T₁ × T₂ × ⋯ × Tₜ”

**Sources:**

- [Yucheng Liu, Lawrence Ong, Sarah Johnson, Joerg Kliewer, Parastoo Sadeghi, Phee Lep Yeoh, Information Leakage in Zero-Error Source Coding: A Graph-Theoretic Perspective (2021)](https://arxiv.org/abs/2102.01908v1)

### Tunstall dictionaries as trees make greedy splitting maximize mean phrase length

**Remember:** A complete dictionary is the root-to-leaf words of a finite tree branching over all source symbols at every internal node, with mean phrase length as expected word length.

*True by definition. Confidence: low.* MSC 94A29 (Source coding), 94A45. arXiv cs.IT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A complete dictionary is the set of root-to-leaf words of a finite tree in which every internal node has one child for each source symbol. Splitting a leaf gives it one child for each source symbol. The mean phrase length is the expected length of a dictionary word, where a word's probability is the product of its symbols' probabilities.

**Problem.** Take a memoryless source with at least two symbols, all of positive probability. Among complete dictionaries of the same size, the one built by always splitting the most probable leaf has the largest mean phrase length.

**How the definition helps.** The mean phrase length is the sum of the probabilities of the internal nodes (our own), so splitting a leaf adds that leaf's probability. Each split adds the same number of leaves, so the dictionary size fixes the number of splits. A node is never more probable than its ancestor, so the most probable unsplit node is always a leaf. So greedy splitting collects the largest possible sum (our own proof).

**Wikipedia:** [Tunstall coding](https://en.wikipedia.org/wiki/Tunstall_coding). It says: “The dictionary in question, D, is constructed as a tree of probabilities, in which each edge is associated to a letter from the input alphabet.”

**Sources:** none listed.

### Test channels make rate distortion convex

**Remember:** A test channel maps source symbols to distributions on reproductions, and the rate–distortion function at D minimizes mutual information over channels with mean distortion ≤ D.

*Makes the theorem clean to state or prove.* MSC 94A34 (Rate-distortion theory in information and communication theory). arXiv math.IT, cs.IT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Fix a source distribution and a distortion cost for each pair of source symbol and reproduction. A test channel gives each source symbol a probability distribution on reproductions. The rate–distortion function at D is the least mutual information between source and reproduction over test channels with mean distortion at most D.

**Problem.** For a finite source and a finite reproduction alphabet, the rate–distortion function is convex on its feasible distortion range.

**How the definition helps.** Mix optimal test channels for D₁ and D₂ with weights t and 1 − t. Mean distortion is linear in the test channel, so the mix has mean distortion at most tD₁ + (1 − t)D₂. Mutual information is convex in the channel for a fixed source distribution, so the mix has at most the mixed mutual information (our own proof).

**Wikipedia:** [Rate–distortion theory](https://en.wikipedia.org/wiki/Rate%E2%80%93distortion_theory). It says: “monotonically decreasing convex (U) function and thus the shape for the function in the examples is typical”

**Sources:** none listed.

### Unital channels cannot lower entropy

**Remember:** A quantum channel is a linear map preserving positive semidefinite trace-1 density matrices even tensored with any identity, and is unital if it fixes the equal-eigenvalue state.

*Rules out counterexamples.* MSC 94A40 (Channel models (including quantum) in information and communication theory), 94A17. arXiv cs.IT, quant-ph. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A density matrix is a positive semidefinite n-by-n matrix of trace one. A quantum channel is a linear map that sends density matrices to density matrices, even when tensored with the identity on any auxiliary system. It is unital if it fixes the maximally mixed state, the density matrix whose eigenvalues are all equal.

**Problem.** A finite-dimensional unital quantum channel cannot decrease the Shannon entropy of the eigenvalues of a density matrix.

**How the definition helps.** The entropy of the eigenvalues equals log of the dimension minus the relative entropy from the state to the maximally mixed state. Lindblad's inequality says a channel cannot increase relative entropy, and a unital channel keeps the maximally mixed state fixed, so entropy cannot decrease (our own derivation). Unitality excludes a channel that resets every input to one pure state (our own).

**nLab:** [unital quantum channel](https://ncatlab.org/nlab/show/unital+quantum+channel). It says: “is called unital if it preserves the maximally mixed quantum state.”

**Sources:**

- [Göran Lindblad, Completely positive maps and entropy inequalities (1975)](https://doi.org/10.1007/BF01609396)

### Generators that fool all tests and double length are one-way functions

**Remember:** A length-doubling pseudorandom generator efficiently sends n-bit seeds to 2n-bit strings whose uniform-seed acceptance matches uniform within &lt; 1/p(n) for every polynomial-time test.

*True by definition. Confidence: medium.* MSC 94A60 (Cryptography), 68P25. arXiv cs.CR, cs.CC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A length-doubling pseudorandom generator is an efficient map from n-bit seeds to 2n-bit strings that fools every probabilistic polynomial-time test. It fools a test if the test's acceptance probabilities on the output of a uniform seed and on a uniform 2n-bit string differ negligibly. Negligibly means by less than one over any polynomial in n, for all large n.

**Problem.** Every length-doubling pseudorandom generator is a one-way function. That is, no efficient algorithm, given the output of a uniform seed, finds a seed for that output with non-negligible probability.

**How the definition helps.** An inverter gives a test that accepts when the inverter's proposed seed really generates the string. On generated strings this test accepts as often as inversion succeeds. On uniform strings it accepts with probability at most 2⁻ⁿ, since at most 2ⁿ of the 2²ⁿ strings have seeds. Pseudorandomness forces the gap, and so the inversion success, to be negligible (our own proof).

**Wikipedia:** [Pseudorandom generator](https://en.wikipedia.org/wiki/Pseudorandom_generator). It says: “The pseudorandom generator theorem shows that cryptographically secure pseudorandom generators exist if and only if one-way functions exist.”

**Sources:** none listed.

### Hard-core bits defined by indistinguishability extend one-way permutations into generators

**Remember:** An efficient b(x) is hard-core for f if (f(X), b(X)) looks like (f(X), B) to polynomial-time tests, while pseudorandom generators efficiently stretch uniform seeds to look uniform.

*True by definition. Confidence: medium.* MSC 94A60 (Cryptography), 68P25. arXiv cs.CR, cs.CC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let f be a function on n-bit strings, X a uniform n-bit string and B an independent fair bit. An efficiently computable bit b(x) is hard-core for f if no probabilistic polynomial-time test tells (f(X), b(X)) from (f(X), B) with non-negligible advantage. A pseudorandom generator is an efficient map to longer strings whose output on a uniform seed no such test tells from a uniform string.

**Problem.** Let f be a one-way permutation of the n-bit strings, easy to compute and hard to invert, with hard-core bit b. Then x ↦ (f(x), b(x)) is a pseudorandom generator that stretches by one bit.

**How the definition helps.** A permutation sends uniform X to uniform f(X), so (f(X), B) is a uniform string of n + 1 bits. The hard-core definition says exactly that the generator output (f(X), b(X)) cannot be told from it (our own proof).

**Wikipedia:** [Hard-core predicate](https://en.wikipedia.org/wiki/Hard-core_predicate). It says: “Hard-core predicates give a way to construct a pseudorandom generator from any one-way permutation.”

**Sources:** none listed.

### Indistinguishability makes semantic security provable for real ciphers

**Remember:** A public-key scheme is indistinguishable if no polynomial-time adversary guesses which of two chosen equal-length messages was encrypted with non-negligible advantage over 1/2.

*True by definition.* MSC 94A60 (Cryptography), 68P25. arXiv cs.CR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A public-key scheme is indistinguishable if no probabilistic polynomial-time adversary wins this game with probability more than negligibly different from one half. The adversary gets a fresh public key and chooses two equal-length messages. It then sees a fresh encryption of one of them, chosen by a fair coin, and guesses which one.

**Problem.** Semantic security, which says that a ciphertext reveals no partial information about its message beyond what prior information gives, is equivalent to indistinguishability. So a proof that the guessing game is hard for a scheme shows that the scheme hides all partial information.

**How the definition helps.** Which of two messages was encrypted is itself partial information, so semantic security gives indistinguishability (our own summary). Conversely, an adversary that learns more from a real ciphertext than from an encryption of a fixed message tells those two messages apart (our own summary). This is Goldwasser and Micali's equivalence theorem. One game is far easier to check against a real cipher than a condition over all functions of the message.

**Wikipedia:** [Semantic security](https://en.wikipedia.org/wiki/Semantic_security). It says: “This latter definition is more common than the original definition of semantic security because it better facilitates proving the security of practical cryptosystems.”

**Sources:**

- [S. Goldwasser and S. Micali, Probabilistic encryption, Journal of Computer and System Sciences 28 (1984) 270–299](https://doi.org/10.1016/0022-0000(84)90070-9)

### Negligible success probabilities stay negligible under polynomially many repeats

**Remember:** A function μ on ℕ is negligible if for every positive polynomial p, \|μ(n)\| &lt; 1/p(n) for all sufficiently large n.

*True by definition.* MSC 94A60 (Cryptography), 68Q15. arXiv cs.CR, cs.CC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A function μ on the natural numbers is negligible if it eventually falls below one over every positive polynomial. That is, for each positive polynomial p, \|μ(n)\| &lt; 1/p(n) for all large n.

**Problem.** If μ is negligible and p is a positive polynomial, then p(n)μ(n) is negligible. So an attack repeated polynomially many times still succeeds only with negligible probability.

**How the definition helps.** To get below 1/q(n), apply the definition to the positive polynomial pq, so that \|p(n)μ(n)\| &lt; 1/q(n) for large n (our own proof). By the union bound, p(n) attempts that each succeed with probability at most μ(n) succeed together with probability at most p(n)μ(n).

**Wikipedia:** [Negligible function](https://en.wikipedia.org/wiki/Negligible_function). It says: “if an attack succeeds in violating a security condition only with negligible probability, and the attack is repeated a polynomial number of times, the success probability of the overall attack still remains negligible.”

**Sources:**

- [O. Goldreich, Foundations of Cryptography, Volume 1: Basic Tools, Cambridge University Press (2001)](https://doi.org/10.1017/CBO9780511546891)

### Passing the next-bit test means passing every efficient statistical test

**Remember:** A polynomial-length string family passes the next-bit test if no efficient predictor given a random-length prefix guesses the next bit with non-negligible advantage over 1/2.

*True by definition.* MSC 94A60 (Cryptography), 68Q15. arXiv cs.CR, cs.CC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Take a family of distributions on bit strings whose length is polynomial in a security parameter n. A predictor gets a uniformly random prefix length i and the first i bits of a sampled string, and guesses bit i + 1. The family passes the next-bit test if every probabilistic polynomial-time predictor is right with probability at most negligibly above one half.

**Problem.** A family that passes the next-bit test also passes Yao's test. That is, no probabilistic polynomial-time algorithm can tell its strings from uniform strings, except with negligible advantage.

**How the definition helps.** Yao's hybrid argument interpolates between the family and uniform strings: hybrid i keeps the first i sampled bits and makes the rest uniform. A test that tells the two ends apart must tell some adjacent hybrids apart (our own summary). Adjacent hybrids differ in one bit, so the test becomes a next-bit predictor at a random prefix length, and loses at most a polynomial factor (our own summary).

**Wikipedia:** [Next-bit test](https://en.wikipedia.org/wiki/Next-bit_test). It says: “The next-bit test is a particular case of Yao's test for random sequences, and passing it is therefore a necessary condition for passing Yao's test. However, it has also been shown a sufficient condition by Yao.”

**Sources:**

- [A. C. Yao, Theory and application of trapdoor functions, FOCS 1982](https://doi.org/10.1109/SFCS.1982.45)

### Single-challenge indistinguishability extends to many challenges by swapping one at a time

**Remember:** Single-challenge indistinguishability means no efficient adversary gains a non-negligible edge over 1/2 guessing which of two chosen equal-length messages was encrypted once.

*True by definition. Confidence: medium.* MSC 94A60 (Cryptography), 68P25. arXiv cs.CR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A public-key scheme has single-challenge indistinguishability if no probabilistic polynomial-time adversary wins this game with more than negligible advantage. The adversary gets a fresh public key and chooses two equal-length messages. It then sees one fresh encryption of one of them, chosen by a fair coin, and guesses which one.

**Problem.** For a public-key scheme, single-challenge indistinguishability implies indistinguishability for polynomially many challenges under the same public key. Each encryption uses fresh independent randomness.

**How the definition helps.** Anyone who holds the public key can make further encryptions alone. So switch the hidden message in one challenge at a time. A reduction plants the real challenge at a random switch and encrypts the other challenges itself. A non-negligible total gap across polynomially many switches then gives a non-negligible single-challenge advantage (our own hybrid proof).

**Wikipedia:** [Ciphertext indistinguishability](https://en.wikipedia.org/wiki/Ciphertext_indistinguishability). It says: “an adversary will be unable to distinguish pairs of ciphertext based on the message that they encrypt.”

**Sources:**

- [Shafi Goldwasser and Silvio Micali, Probabilistic Encryption (1984)](https://doi.org/10.1016/0022-0000(84)90070-9)

### Witness indistinguishability survives parallel repetition, unlike zero knowledge

**Remember:** A proof is witness indistinguishable when every efficient verifier sees computationally indistinguishable views for any two valid witnesses and auxiliary input.

*True by definition.* MSC 94A60 (Cryptography), 68Q10. arXiv cs.CR, cs.CC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A witness for a true statement is a string that lets the prover prove it. A proof is witness indistinguishable if the verifier's view is computationally indistinguishable whichever of two valid witnesses the prover uses. This must hold for every efficient verifier, every true statement and every auxiliary input, a string the verifier holds beforehand.

**Problem.** Witness indistinguishability survives polynomially many parallel repetitions with independent prover randomness. Zero knowledge, which asks that the verifier's view can be simulated without the prover, does not always survive parallel repetition.

**How the definition helps.** Change the witness in one parallel copy at a time. A verifier that holds both witnesses as auxiliary input can run the other copies itself. So a non-negligible overall gap would distinguish one copy (our own summary of Feige and Shamir). Zero knowledge has no such hybrid, and Goldreich and Krawczyk give a protocol whose parallel repetition is not zero knowledge (our own attribution).

**Wikipedia:** [Witness-indistinguishable proof](https://en.wikipedia.org/wiki/Witness-indistinguishable_proof). It says: “Unlike zero-knowledge proofs, they remain secure when multiple proofs are being performed in parallel.”

**Sources:**

- [U. Feige and A. Shamir, Witness indistinguishable and witness hiding protocols, STOC 1990](https://doi.org/10.1145/100216.100272)

### Zero knowledge with auxiliary input is closed under sequential composition

**Remember:** A proof is zero knowledge with auxiliary input if an efficient simulator, given the true statement and auxiliary string, indistinguishably mimics each efficient verifier's real view.

*True by definition. Confidence: medium.* MSC 94A60 (Cryptography), 68Q10. arXiv cs.CR, cs.CC. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A proof is zero knowledge with auxiliary input if each probabilistic polynomial-time verifier has an efficient simulator. The simulator gets the true statement and the verifier's auxiliary string, which is its prior knowledge. Its output must be computationally indistinguishable from the verifier's real view, for every true statement and auxiliary string.

**Problem.** If a proof is zero knowledge with auxiliary input, then running it polynomially many times in sequence is still zero knowledge.

**How the definition helps.** The verifier's state after earlier runs is just another auxiliary string, so each run can be simulated from the simulated record of the earlier runs (our own summary). Goldreich and Oren's sequential composition theorem turns this into a proof for polynomially many runs (our own attribution).

**Wikipedia:** [Zero-knowledge proof](https://en.wikipedia.org/wiki/Zero-knowledge_proof). It says: “The auxiliary string z in the definition plays the role of "prior knowledge" (including the random coins of V̂).”

**Sources:**

- [O. Goldreich and Y. Oren, Definitions and properties of zero-knowledge proof systems, Journal of Cryptology 7 (1994) 1–32](https://doi.org/10.1007/BF00195207)

### Balanced key tables give perfect secrecy

**Remember:** An equitably ordered key table gives each key-message pair a nonempty equal-sized output set, disjoint per key, with equally many keys allowing each output per message.

*True by definition.* MSC 94A62 (Authentication, digital signatures and secret sharing), 94A60. arXiv cs.CR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A key table gives each pair of a key and a message a set of allowed outputs, all of one positive size. Under one key, different messages have disjoint sets. The table is equitably ordered when every output is allowed by equally many keys for each message.

**Problem.** Choose the key uniformly and independently of the message, and the output uniformly from its set. If the table is equitably ordered, the output is independent of the message.

**How the definition helps.** The probability of an output given a message is the number of keys that allow it for that message, divided by the number of keys times the common set size. Equitable ordering makes this count the same for every message, so the output is independent of the message (our own counting argument).

**Paper or page:** [Splitting authentication codes with perfect secrecy: new results, constructions and connections with algebraic manipulation detection codes](https://arxiv.org/abs/2104.11076v2). It says: “If a splitting BIBD is equitably ordered, then it yields an authentication code with perfect secrecy.”

**Sources:**

- [Maura B. Paterson, Douglas R. Stinson, Splitting authentication codes with perfect secrecy: new results, constructions and connections with algebraic manipulation detection codes (2021)](https://arxiv.org/abs/2104.11076v2)

### Entropy-defined threshold schemes need each share as large as the secret

**Remember:** A perfect threshold scheme splits secret S into n shares with 1 ≤ k ≤ n so any k-share set A has H(S ∣ A) = 0 while smaller sets A have H(S ∣ A) = H(S).

*True by definition. Confidence: medium.* MSC 94A62 (Authentication, digital signatures and secret sharing), 94A17. arXiv cs.CR, cs.IT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A perfect threshold scheme with threshold k splits a random secret S into n shares, where 1 ≤ k ≤ n. Any set A of k shares determines S, which means that the conditional entropy H(S ∣ A) is zero. Any set A of fewer than k shares reveals nothing, which means that H(S ∣ A) = H(S).

**Problem.** In a perfect threshold scheme with finitely many values, every share has entropy at least the entropy of the secret.

**How the definition helps.** Take any share X and a set A of k − 1 other shares. Adding X to A lowers the conditional entropy of the secret from H(S) to zero, so X must carry all of it. Formally H(S) = I(S; X ∣ A) ≤ H(X ∣ A) ≤ H(X) (our own proof).

**Wikipedia:** [Secret sharing](https://en.wikipedia.org/wiki/Secret_sharing). It says: “Each share of the secret must be at least as large as the secret itself.”

**Sources:** none listed.

### Pseudorandom functions defined by oracle tests give secure message authentication codes

**Remember:** A pseudorandom function family consists of efficient keyed functions indistinguishable from a uniformly random function by any efficient oracle test beyond negligible advantage.

*True by definition. Confidence: medium.* MSC 94A62 (Authentication, digital signatures and secret sharing), 94A60. arXiv cs.CR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A pseudorandom function family is a family of efficiently computable keyed functions, with common finite input and output sets at each security parameter. An oracle test is a probabilistic polynomial-time algorithm that queries a function at inputs of its choice. No oracle test can tell a function with a uniform key from a uniformly random function, except with negligible advantage.

**Problem.** Tag each message with the value of a secretly keyed pseudorandom function, whose output set is so large that one over its size is negligible. Then no efficient attacker who may request tags of chosen messages produces a valid tag for a new message, except with negligible probability.

**How the definition helps.** A forger becomes an oracle test: answer its tag requests with the oracle, then check its tag on the fresh message. Against a random function that fresh tag is uniform and independent, so the test passes with probability one over the number of tags. Pseudorandomness changes this by at most a negligible amount (our own reduction).

**Wikipedia:** [Pseudorandom function family](https://en.wikipedia.org/wiki/Pseudorandom_function_family). It says: “Constructing deterministic, memoryless authentication schemes”

**Sources:**

- [Oded Goldreich, Shafi Goldwasser and Silvio Micali, On the Cryptographic Applications of Random Functions (1985)](https://doi.org/10.1007/3-540-39568-7_22)
- [Oded Goldreich, Shafi Goldwasser and Silvio Micali, How to Construct Random Functions (1986)](https://doi.org/10.1145/6490.6503)

### Fourier weights count dual words

**Remember:** The weight enumerator of a binary code sums, over all codewords, a monomial with factor x for each zero bit and factor y for each one bit.

*Makes the theorem clean to state or prove.* MSC 94B05 (Linear codes (general theory)). arXiv math.IT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The weight enumerator of a binary code is a polynomial in x and y, the sum of one monomial for each word of the code. The monomial of a word has a factor x for each zero bit and a factor y for each one bit.

**Problem.** For a binary linear code C, substitute x + y for x and x − y for y in its weight enumerator, then divide by \|C\|. The result is the weight enumerator of the dual code, the set of words orthogonal to every word of C.

**How the definition helps.** Each monomial is a product of one-bit factors, so a sum of monomials over all binary words factors bit by bit. Average the sign (−1)<sup>(u·v)</sup> over u in C: the average is one when v is in the dual and zero otherwise. Weight each v by its monomial and sum over v first, for fixed u. The sum factors into x + y where u has a zero and x − y where u has a one (our own proof).

**Wikipedia:** [Enumerator polynomial](https://en.wikipedia.org/wiki/Enumerator_polynomial). It says: “W(C⊥;x,y) = (1/\|C\|) W(C;y−x,y+x).”

**Paper or page:** [Steiner systems S(2,4,2ᵐ) supported by a family of extended cyclic codes](https://arxiv.org/abs/1904.02310v2). It says: “A<sup>\\perp</sup> (z)=q<sup>-\\kappa </sup>\\Big(1+(q-1)z\\Big)<sup>vA\\Big</sup>(\\frac{1-z}{1+(q-1)z}\\Big).”

**Sources:**

- [Jessie MacWilliams, A Theorem on the Distribution of Weights in a Systematic Code (1963)](https://doi.org/10.1002/j.1538-7305.1963.tb04003.x)

### Reed–Muller codes as polynomial evaluations make their duals Reed–Muller codes

**Remember:** The Reed–Muller code RM(r, m) evaluates all m-variable polynomials of degree at most r over the two-element field at the 2ᵐ points of the binary cube in fixed order.

*True by definition.* MSC 94B05 (Linear codes (general theory)). arXiv cs.IT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Reed–Muller code RM(r, m) is a binary code of length 2ᵐ. Its words are the value tables of the polynomials in m variables of degree at most r over the two-element field. A value table lists the values at all 2ᵐ points of the binary cube in a fixed order.

**Problem.** For 0 ≤ r &lt; m, the dual of RM(r, m) is RM(m − r − 1, m). The dual is the set of words orthogonal to every codeword.

**How the definition helps.** The dot product of two value tables is the sum over the cube of the product polynomial. The product of polynomials from the two codes has degree below m, so each of its monomials misses a variable. Such a monomial sums to zero over the cube, because the two values of the missing variable cancel, so the codes are orthogonal (our own proof). Squarefree monomials give bases, and complementing variable sets shows that the two dimensions add to 2ᵐ, so each code is the dual of the other.

**Wikipedia:** [Reed–Muller code](https://en.wikipedia.org/wiki/Reed%E2%80%93Muller_code). It says: “The dual code to RM(r,m) is RM(m-r-1,m).”

**Sources:** none listed.

### Consecutive roots bound BCH distance

**Remember:** The narrow-sense BCH code of designed distance d over F is the length-n words whose polynomials vanish at α, α², …, α<sup>(d−1)</sup> for α of multiplicative order n in F or a larger field.

*True by definition.* MSC 94B15 (Cyclic codes), 94B65. arXiv cs.IT, math.IT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let α be an element of multiplicative order n in a finite field F or in a larger field. Read a word of length n over F as a polynomial, with its symbols as coefficients. The narrow-sense BCH code of designed distance d is the set of words whose polynomials vanish at α, α², …, α<sup>(d−1)</sup>.

**Problem.** For 2 ≤ d ≤ n, any two distinct words of the narrow-sense BCH code of designed distance d differ in at least d positions.

**How the definition helps.** A difference of codewords has the same roots, so it suffices that no nonzero codeword has s &lt; d nonzero coefficients (our own). For such a word, the first s root equations form a square matrix with entries (αʲ)ⁱ, where j runs over the nonzero positions. Dividing each column by αʲ gives a Vandermonde matrix on the nodes αʲ, which are distinct because α has order n. Its determinant is nonzero, so every coefficient vanishes, a contradiction.

**Wikipedia:** [BCH code](https://en.wikipedia.org/wiki/BCH_code). It says: “A BCH code has minimal Hamming distance at least d.”

**Sources:** none listed.

### Different twists give complementary duals

**Remember:** For nonzero λ in a finite field, a linear code is λ-constacyclic if it is closed under shifting each entry right and moving the last entry to the front multiplied by λ.

*True by definition.* MSC 94B15 (Cyclic codes), 94B05. arXiv math.IT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let λ be a nonzero element of a finite field. The λ-twisted shift moves each entry of a word one place right and moves the last entry to the front, multiplied by λ. A linear code over the field is λ-constacyclic if it is closed under the λ-twisted shift.

**Problem.** If λ² ≠ 1, a λ-constacyclic code meets its dual under the ordinary dot product only in the zero word.

**How the definition helps.** The dual of a λ-constacyclic code is λ⁻¹-constacyclic, so when λ ≠ λ⁻¹ the code and its dual obey different twists (our own). As polynomials, the code is the multiples of some g dividing xⁿ − λ, and the dual those of some h dividing xⁿ − λ⁻¹. These two polynomials differ by a nonzero constant, so g and h are coprime, and deg g + deg h = n. A shared word of degree below n is then a multiple of gh, of degree n, so it is zero (our own proof).

**Paper or page:** [The ℓ-intersection Pairs of Constacyclic and Conjucyclic Codes](https://arxiv.org/abs/2309.01985v1). It says: “such that λ² ≠ 1. Then C is an LCD code.”

**Sources:**

- [The ℓ-intersection Pairs of Constacyclic and Conjucyclic Codes](https://arxiv.org/abs/2309.01985v1)

### Pole budgets bound code distance

**Remember:** An algebraic-geometry code evaluates at n points of a smooth projective geometrically irreducible finite-field curve rational functions with bounded-order poles only at other points.

*True by definition.* MSC 94B27 (Geometric methods (including applications of algebraic geometry) applied to coding theory), 94B65. arXiv math.IT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Take a smooth projective geometrically irreducible curve over a finite field, with n distinct rational points. An algebraic-geometry code evaluates at these points every rational function over that field whose only poles lie at other specified rational points. Each pole has a prescribed maximum order, and these maximum orders total m.

**Problem.** If m &lt; n, any two different codewords of the algebraic-geometry code differ in at least n − m positions.

**How the definition helps.** Two different codewords come from a nonzero difference function, which has a zero wherever they agree. A nonzero rational function has as many zeros as poles, counted with multiplicity over the algebraic closure, and this one has at most m poles. So the codewords agree at most at m of the n points (our own proof).

**Paper or page:** [Attaining Sudan's decoding radius with no genus penalty for algebraic geometry codes](https://arxiv.org/abs/2103.11188v2). It says: “d(C) ≥ n − deg G”

**Sources:** none listed.

### Tilting bounds code spheres

**Remember:** Given weights w ≥ 0 on a finite alphabet with minimum zero and some positive, the tilted distribution for y &gt; 0 picks each symbol with probability yʷ / ∑ yʷ.

*Makes the theorem clean to state or prove.* MSC 94B65 (Bounds on codes). arXiv cs.IT, math.IT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Give each symbol of a finite alphabet a weight w ≥ 0, with least weight zero and some weight positive. Let F(y) be the sum of yʷ over the symbols. For y &gt; 0 the tilted distribution picks each symbol with probability yʷ/F(y).

**Problem.** For every y &gt; 0, at most F(y)ⁿ/y<sup>W</sup> words of length n have symbol weights that sum to W. If W/n lies strictly between zero and the uniform mean symbol weight, the bound is least where the tilted mean symbol weight equals W/n.

**How the definition helps.** Under n independent tilted picks, every word of total weight W has the same probability y<sup>W</sup>/F(y)ⁿ. These words have total probability at most one, which gives the bound. The derivative of the logarithm of the bound in log y is n times the tilted mean symbol weight, minus W. The tilted mean increases strictly with y, so the bound is least where the tilted mean equals W/n (our own calculation).

**Paper or page:** [Bounds on Sphere Sizes in the Sum-Rank Metric and Coordinate-Additive Metrics](https://arxiv.org/abs/2404.10666v3). It says: “the minimum on the right-hand side is attained at y = q⁻ᵝ”

**Sources:**

- [Hugo Beeloo-Sauerbier Couvée, Thomas Jerkovits, Jessica Bariffi, Bounds on Sphere Sizes in the Sum-Rank Metric and Coordinate-Additive Metrics (2025)](https://arxiv.org/abs/2404.10666v3)

### Sibson information as a minimum over product laws obeys data processing

**Remember:** For finite X, Y with joint law P and α &gt; 0, Sibson information of order α is the minimum order-α Rényi divergence from P to Pₓ ⊗ Q over laws Q for Y, where Pₓ is X's law.

*True by definition. Confidence: medium.* MSC 94A17 (Measures of information, entropy). arXiv cs.IT, math.IT. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** Let X and Y be finite random variables with joint law P, let Pₓ be the law of X, and fix α &gt; 0. Sibson information of order α is the least Rényi divergence of order α from P to Pₓ ⊗ Q, over all laws Q for Y. Rényi divergence measures how far one law is from another, and at order one it is relative entropy.

**Problem.** Let X, Y and Z have finitely many values, with Z depending on X only through Y. Then for every order α &gt; 0, Sibson information between X and Z is at most that between X and Y.

**How the definition helps.** The channel that keeps X and sends Y to Z maps the joint law of X and Y to that of X and Z. It maps each product Pₓ ⊗ Q to another product Pₓ ⊗ Q′. Rényi divergence cannot grow under a channel, so the minimizing product for Y gives an admissible value for Z no larger than the minimum (our own proof).

**Paper or page:** [Sibson α-Mutual Information and Its Variational Representations](https://arxiv.org/abs/2405.08352v2). It says: “Data processing inequality: Let X,Y,Z be three random variables jointly distributed”

**Sources:**

- [Sibson α-Mutual Information and Its Variational Representations, Theorem 4.1](https://arxiv.org/abs/2405.08352v2)

### Spectrum distance controls Shannon capacity

**Remember:** Spectrum distance is max \|f(G)−f(H)\| over spectrum functions f ≥ 0: 1 on a vertex, additive on disjoint union, multiplicative on strong product, nondecreasing on nonedge-preserving maps.

*True by definition.* MSC 94A24 (Coding theorems (Shannon theory)). arXiv math.IT. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A spectrum function gives each finite graph a nonnegative number, and gives the one-vertex graph the number one. It adds under disjoint union, multiplies under strong product, and does not decrease along a vertex map that keeps distinct nonadjacent vertices distinct and nonadjacent. The spectrum distance between two graphs is the largest absolute difference of their values over all spectrum functions.

**Problem.** The Shannon capacities of two finite graphs, the growth rates of their largest independent sets in strong powers, differ by at most their spectrum distance.

**How the definition helps.** The graph form of Strassen's duality theorem makes the Shannon capacity the minimum of the spectrum functions' values. If every value moves by at most the distance, so does the minimum (our own quantitative argument).

**Paper or page:** [The asymptotic spectrum distance, graph limits, and the Shannon capacity](https://arxiv.org/abs/2404.16763v1). It says: “converges to a graph H in the asymptotic spectrum distance, then (Θ(Gᵢ))ᵢ∈ℕ converges to Θ(H).”

**Sources:**

- [The asymptotic spectrum distance, graph limits, and the Shannon capacity](https://arxiv.org/abs/2404.16763v1)

### Asking only indistinguishability lets obfuscation escape the impossibility theorem

**Remember:** An indistinguishability obfuscator maps a circuit to a polynomial-size same-function circuit so equal-size same-function inputs yield computationally indistinguishable outputs.

*Rules out counterexamples.* MSC 94A60 (Cryptography), 68Q06. arXiv cs.CR, cs.CC. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An indistinguishability obfuscator turns a circuit into an equivalent circuit of polynomially bounded size, where equivalent means that it computes the same function. Any two equivalent circuits of equal size must give computationally indistinguishable obfuscations. An inefficient indistinguishability obfuscator may take unbounded time.

**Problem.** Barak et al. showed that black-box obfuscation, which reveals no more than input–output access to the program, is impossible for some programs. Their counterexample does not apply to indistinguishability obfuscation, and an inefficient indistinguishability obfuscator exists for all circuits.

**How the definition helps.** Barak et al.'s counterexample leaks a property that every equivalent circuit shares, which breaks black-box security but not indistinguishability (our own explanation). An inefficient obfuscator outputs the first equivalent circuit in a fixed order by size, testing equivalence on all inputs. Equivalent circuits then have identical obfuscations.

**Wikipedia:** [Indistinguishability obfuscation](https://en.wikipedia.org/wiki/Indistinguishability_obfuscation), [Black-box obfuscation](https://en.wikipedia.org/wiki/Black-box_obfuscation). It says: “Barak et al. constructed a family of unobfuscatable programs, for which an efficient attacker can always learn more from any obfuscated code than from black-box access.”

**Sources:**

- [B. Barak, O. Goldreich, R. Impagliazzo, S. Rudich, A. Sahai, S. Vadhan and K. Yang, On the (im)possibility of obfuscating programs, Journal of the ACM 59 (2012)](https://doi.org/10.1145/2160158.2160159)

### Universally composable security keeps protocols secure inside any larger system

**Remember:** Universally composable security means every efficient attacker has an efficient simulator attacking an ideal functionality so no interactive efficient environment can tell them apart.

*Makes the theorem clean to state or prove.* MSC 94A60 (Cryptography), 68M25. arXiv cs.CR. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** Universally composable security compares a protocol with an ideal functionality, a trusted party that performs the task. The protocol securely emulates the ideal functionality if each efficient attacker on the protocol has an efficient simulator that attacks the ideal functionality instead. No efficient environment, which supplies inputs, reads outputs and talks freely with the attacker, can tell the two cases apart.

**Problem.** Take any efficient surrounding protocol that calls an ideal functionality and meets session conditions that we omit. Replacing each call with a securely emulating protocol gives a protocol that securely emulates the original one.

**How the definition helps.** The surrounding protocol can be folded into the environment, which the definition already quantifies over (our own summary of Canetti's proof). So a larger system that told real from ideal would be an environment that does so. Stand-alone security gives no such guarantee.

**Wikipedia:** [Universal composability](https://en.wikipedia.org/wiki/Universal_composability). It says: “Protocols remain secure even if arbitrarily composed with other instances of the same or other protocols.”

**Sources:**

- [R. Canetti, Universally composable security: a new paradigm for cryptographic protocols, FOCS 2001](https://doi.org/10.1109/SFCS.2001.959888)

### Gabidulin codes as linearized polynomial evaluations reach the rank Singleton bound

**Remember:** For a degree-m extension K of a q-element field and 1 ≤ k ≤ n ≤ m, the Gabidulin code evaluates ∑ᵢ aᵢ x<sup>(qⁱ)</sup> for 0 ≤ i &lt; k at n points of K linearly independent over the small field.

*True by definition. Confidence: medium.* MSC 94B05 (Linear codes (general theory)), 94B65. arXiv cs.IT, math.IT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let K be a degree-m extension of the field with q elements, which we call the small field. Choose n points of K that are linearly independent over the small field, with 1 ≤ k ≤ n ≤ m. The Gabidulin code of dimension k evaluates at these points all polynomials ∑ᵢ aᵢ x<sup>(qⁱ)</sup> with 0 ≤ i &lt; k and coefficients in K.

**Problem.** Every nonzero word of the Gabidulin code of dimension k has rank at least n − k + 1. The rank of a word is the dimension of the span of its entries over the small field.

**How the definition helps.** Each polynomial of the code is a linear map of K over the small field. A nonzero one has at most q<sup>(k−1)</sup> roots, so its kernel has dimension at most k − 1. Rank and nullity on the n-dimensional span of the points give an image of dimension at least n − (k − 1) (our own proof). That image is the span of the codeword's entries.

**Paper or page:** [On the list decodability of rank-metric codes containing Gabidulin codes](https://arxiv.org/abs/2103.07547v1). It says: “be a generalized Gabidulin code with minimum distance d = n − k + 1”

**Sources:** none listed.

### Noncatastrophic encoders admit parity checks

**Remember:** Over polynomials modulo a prime power, a code of words uG is noncatastrophic if an independent-row polynomial encoder G has a polynomial right inverse R giving u = (uG)R.

*Rules out counterexamples.* MSC 94B10 (Convolutional codes). arXiv cs.IT, math.IT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Work over the ring of polynomials with coefficients modulo a prime power. A code is the set of words uG, where the encoder G is a k-by-n polynomial matrix with independent rows and u is any message. The code is noncatastrophic if some such encoder has a polynomial right inverse R, so that every message is read back as u = (uG)R.

**Problem.** The code has an exact polynomial parity check precisely when it is noncatastrophic. Here an exact check is a matrix with n rows and n − k independent columns whose left kernel equals the code.

**How the definition helps.** A polynomial right inverse lets the encoder rows extend to an invertible square polynomial matrix, by the paper's completion theorem. In the coordinates of that matrix, the code is the set of words whose last n − k coordinates vanish. Reading those coordinates is an exact check. The converse is the paper's characterization of codes with exact polynomial parity checks.

**Paper or page:** [Noncatastrophic convolutional codes over a finite ring](https://arxiv.org/abs/2104.06754v1). It says: “if and only if 𝒞 is noncatastrophic.”

**Sources:**

- [Diego Napp, Raquel Pinto, Conceição Rocha, Noncatastrophic convolutional codes over a finite ring (2021)](https://arxiv.org/abs/2104.06754v1)

### Lifting matrices to graph subspaces doubles their rank distance

**Remember:** The graph of an m-by-n matrix A over a field is the m-dimensional space of all pairs (x, xA) for length-m row vectors x, equal to the row space of \[I A\].

*True by definition.* MSC 94B60 (Other types of codes), 94B05. arXiv cs.IT, math.IT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The graph of an m-by-n matrix A over a field is the space of pairs (x, xA), where x runs over the row vectors of length m. It is the row space of the block matrix \[I A\], and it has dimension m.

**Problem.** The subspace distance between subspaces U and V is dim U + dim V − 2 dim(U ∩ V). For two matrices of the same size, the subspace distance between their graphs is twice the rank of their difference.

**How the definition helps.** The graphs of A and B share exactly the pairs with xA = xB, that is, with x in the left kernel of A − B. By rank and nullity the intersection has dimension m − rank(A − B). So the subspace distance is 2m − 2(m − rank(A − B)) = 2 rank(A − B) (our own).

**Paper or page:** [On the list decodability of rank-metric codes containing Gabidulin codes](https://arxiv.org/abs/2103.07547v1). It says: “is a constant dimension subspace code with parameters”

**Sources:** none listed.

### Shortest paths measure phase rotations

**Remember:** On length-n words over a finite field, an edge joins two words when one changes a single coordinate or adds the same nonzero field element to every coordinate.

*True by definition.* MSC 94B60 (Other types of codes), 94B65. arXiv math.IT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Take as vertices the words of length n over a finite field. Join two words by an edge when one move turns one into the other. A move either changes one coordinate or is a common shift, which adds the same nonzero field element to every coordinate.

**Problem.** The shortest path distance in this graph equals the phase-rotation distance. The phase-rotation distance is the least number of coordinate changes needed, plus one if a common shift is also used.

**How the definition helps.** Coordinate changes and common shifts commute, so all shifts on a path combine into one shift or none (our own proof). After that shift, every mismatched coordinate needs its own move, and changing each mismatch once is enough.

**Paper or page:** [The Eigenvalue Method in Coding Theory](https://arxiv.org/abs/2509.08917v1). It says: “coincides with the phase-rotation distance.”

**Sources:**

- [The Eigenvalue Method in Coding Theory](https://arxiv.org/abs/2509.08917v1)
