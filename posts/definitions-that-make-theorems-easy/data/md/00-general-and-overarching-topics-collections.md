### March numbering removes leap day cases

**Remember:** March-based numbering keeps months 3–12 in their year and counts January and February as months 13 and 14 of the prior year.

*Makes the theorem clean to state or prove.* MSC 00A08 (Recreational mathematics), 01A55, 11A07. arXiv math.HO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The March-based numbering counts March to December as months 3 to 12 of their own year. It counts January and February as months 13 and 14 of the previous year. The adjusted year of a date is the year that this numbering gives it.

**Problem.** With Gregorian day d, March-based month m and adjusted year 100j + k (0 ≤ k &lt; 100), the weekday is d + ⌊13(m + 1)/5⌋ + k + ⌊k/4⌋ + ⌊j/4⌋ + 5j modulo 7. Remainders 0 to 6 give Saturday to Friday.

**How the definition helps.** The leap day falls at the end of the March-based year, so every month starts at a fixed offset from March 1 (our own). The term ⌊13(m + 1)/5⌋ matches the fixed month lengths from March to January (our own). The terms k, ⌊k/4⌋, ⌊j/4⌋ and 5j add the Gregorian leap-year and century rules (our own).

**Wikipedia:** [Zeller's congruence](https://en.wikipedia.org/wiki/Zeller%27s_congruence). It says: “In this algorithm January and February are counted as months 13 and 14 of the previous year.”

**Sources:**

- [Christian Zeller, Kalender-Formeln](https://doi.org/10.1007/BF02406733)

### Two parities block the puzzle

**Remember:** The parity invariant of a 15 puzzle is the permutation sign of the 15 tiles and blank times +1 for a white blank square or −1 for black.

*True by definition.* MSC 00A08 (Recreational mathematics), 05A05. arXiv math.HO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The parity invariant of a 15 puzzle board is the product of two signs. The first is the sign of the permutation of the fifteen tiles and the blank. The second is +1 if the blank's square is white on a checkerboard colouring, and −1 if it is black.

**Problem.** The standard solved 15 puzzle board cannot reach a board with just tiles 14 and 15 swapped.

**How the definition helps.** Each slide swaps the blank with a neighbouring tile, so it flips both signs and their product never changes (our own). Swapping only tiles 14 and 15 flips the permutation sign but not the blank's colour, so that board has the other product (our own calculation).

**Wikipedia:** [15 puzzle](https://en.wikipedia.org/wiki/15_puzzle). It says: “This is an invariant because each move changes both the parity of the permutation and the parity of the taxicab distance.”

**Paper or page:** [Modeling the 15 Tile Puzzle Through the Lens of Group Theory](https://arxiv.org/abs/2112.11634v1). It says: “Lloyd's 15 Tile Puzzle is unsolvable”

**Sources:**

- [Wm. Woolsey Johnson and William E. Story, Notes on the "15" Puzzle (1879)](https://doi.org/10.2307/2369492)
- [Viren Khandal, Modeling the 15 Tile Puzzle Through the Lens of Group Theory](https://arxiv.org/abs/2112.11634v1)

### Dimension labels preserve unit arithmetic

**Remember:** A derived dimension is integer powers of 1D base-dimension spaces, and a quantity scales the corresponding product of basis units.

*True by definition.* MSC 00A79 (Physics). arXiv math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Each base dimension, such as length or time, is a one-dimensional real vector space, and a unit is a basis vector of it. A derived dimension is a list of integer powers of the base dimensions. A quantity of a derived dimension is a number times the product of the base units raised to those powers.

**Problem.** Two choices of base units give isomorphic arithmetic on quantities. The change preserves addition within a dimension and multiplication across dimensions.

**How the definition helps.** A change of base units multiplies the number of a quantity by the conversion factors raised to its dimension's powers (our own). All numbers of one dimension get the same factor, so sums within a dimension are preserved (our own). The factor for a product is the product of the factors, because dimension powers add, so products are preserved too (our own).

**Paper or page:** [Measurand Spaces and Dimensioned Hamiltonian Mechanics](https://arxiv.org/abs/2208.08893). It says: “are related by a type-preserving isomorphism of typed fields.”

**Sources:**

- [Carlos Zapata-Carratala, Measurand Spaces and Dimensioned Hamiltonian Mechanics](https://arxiv.org/abs/2208.08893)
