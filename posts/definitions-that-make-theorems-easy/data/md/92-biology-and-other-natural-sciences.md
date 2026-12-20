### Recapture overlap estimates closed population size

**Remember:** Assuming equal catchability equates sample mark share R/K to population share M/N, giving N = MK/R.

*True by definition.* Rank \#10745. MSC 92B15 (General biostatistics), 92D25. arXiv q-bio.QM, stat.ME. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In two-sample mark-and-recapture, M individuals are captured, marked, and released into a closed population of size N, and a second independent sample of size K contains R marked individuals; the Lincoln–Petersen estimator is N̂ = MK/R.

**Problem.** Under equal capture probability and closed mixing, the recapture count R follows a hypergeometric law with expectation E\[R\] = MK/N, so equating empirical and population marked fractions yields N = MK/R.

**How the definition helps.** Equal catchability makes being marked statistically independent of recapture, turning the unknown denominator N into a single ratio identity R/K ≈ M/N (our own). Statistical care goes into Chapman's bias correction for small R and open-population Jolly–Seber extensions (our own).

**Wikipedia:** [Mark and recapture](https://en.wikipedia.org/wiki/Mark_and_recapture). It says: “Since the number of marked individuals within the second sample should be proportional to the number of marked individuals in the whole population, an estimate of the total population size can be obtained by dividing the number of marked individuals by the proportion of marked individuals in the second sample.”

**Sources:**

- G. A. F. Seber, The Estimation of Animal Abundance and Related Parameters (1982)

### Log-log allometry linearizes power laws

**Remember:** Taking logs of trait size and body mass turns Y = aM<sup>b</sup> into a line whose slope is the scaling exponent b.

*True by definition.* Rank \#13457. MSC 92B05 (General biology and biomathematics). arXiv q-bio.OT, q-bio.QM. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Allometry compares a biological trait Y against body mass M in log-log coordinates, modeling power-law scaling Y = a M<sup>b</sup> as ln Y = ln a + b ln M.

**Problem.** A trait obeys a scale-invariant power law Y = a M<sup>b</sup> if and only if ln Y is affine in ln M, with slope b unchanged by rescaling the units of Y or M.

**How the definition helps.** Logarithms turn multiplicative rescaling into additive shifts, so changing units shifts only the intercept while leaving the slope b fixed (our own). Testing power-law scaling and estimating the exponent reduce to ordinary linear regression (our own).

**Wikipedia:** [Allometry](https://en.wikipedia.org/wiki/Allometry). It says: “the study of the relationship of body size to shape, anatomy, physiology and behaviour”

**Sources:**

- Julian S. Huxley, Problems of Relative Growth (1932)

### Michaelis constant K<sub>M</sub> fixes half-maximal catalysis

**Remember:** Setting d\[ES\]/dt = 0 yields v = V<sub>max</sub>\[S\]/(K<sub>M</sub> + \[S\]), so K<sub>M</sub> is the exact half-maximal substrate concentration.

*True by definition.* Rank \#5446. MSC 92C45 (Kinetics in biochemical problems (pharmacokinetics, enzyme kinetics, etc.)), 92C40. arXiv q-bio.MN, q-bio.BM. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In single-substrate enzyme catalysis E + S ⇌ ES → E + P, the Briggs–Haldane quasi-steady-state assumption sets d\[ES\]/dt = 0 and defines the Michaelis constant K<sub>M</sub> = (k<sub>−1</sub> + k<sub>2</sub>)/k<sub>1</sub>.

**Problem.** Under the quasi-steady-state reduction, product formation rate equals v = V<sub>max</sub> \[S\] / (K<sub>M</sub> + \[S\]), which achieves exactly V<sub>max</sub> / 2 when \[S\] = K<sub>M</sub>.

**How the definition helps.** Setting d\[ES\]/dt = 0 turns the differential equation for \[ES\] into a linear algebraic equation with total enzyme conservation \[E\] + \[ES\] = E<sub>0</sub> (our own). Solving for \[ES\] yields the hyperbolic rate law directly, while singular perturbation theory justifies the separation of fast complex and slow substrate timescales (our own).

**Wikipedia:** [Michaelis–Menten kinetics](https://en.wikipedia.org/wiki/Michaelis%E2%80%93Menten_kinetics). It says: “The Michaelis constant Km has units of concentration, and for a given reaction is equal to the concentration of substrate at which the reaction rate is half of V.”

**Sources:**

- L. Michaelis and M. L. Menten, Die Kinetik der Invertinwirkung (1913)
- G. E. Briggs and J. B. S. Haldane, A note on the kinetics of enzyme action (1925)

### Threshold-and-reset RC decay gives exact neuron firing rates

**Remember:** Linear RC voltage decay with a hard threshold and reset yields an exact closed-form neuron firing-rate curve.

*True by definition.* Rank \#5965. MSC 92C20 (Neural biology), 92B20. arXiv q-bio.NC. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The leaky integrate-and-fire (LIF) neuron models subthreshold membrane voltage by the linear RC equation τ<sub>m</sub> dV/dt = −(V − V<sub>rest</sub>) + RI, emitting a spike and resetting to V<sub>r</sub> whenever V reaches threshold V<sub>th</sub>.

**Problem.** Under constant supercritical current RI &gt; V<sub>th</sub> − V<sub>rest</sub>, the interspike interval is exactly T = τ<sub>m</sub> ln((RI + V<sub>rest</sub> − V<sub>r</sub>)/(RI + V<sub>rest</sub> − V<sub>th</sub>)), giving an explicit frequency–current (f–I) curve with logarithmic onset.

**How the definition helps.** Replacing nonlinear sodium–potassium spike dynamics by an instantaneous boundary reset reduces each interspike trajectory to an elementary first-order linear ODE solved by one logarithm (our own). Adding refractory periods or white-noise diffusion extends this via first-passage Fokker–Planck equations (our own).

**Wikipedia:** [Biological neuron model](https://en.wikipedia.org/wiki/Biological_neuron_model). It says: “The leaky integrate-and-fire model, which can be traced back to Louis Lapicque, contains a "leak" term in the membrane potential equation that reflects the diffusion of ions through the membrane, unlike the non-leaky integrate-and-fire model.”

**Sources:**

- W. Gerstner and W. Kistler, Spiking Neuron Models (2002)

### Logarithmic absorbance turns X-ray attenuation into line integrals

**Remember:** Defining absorbance A = −ln(I/I<sub>0</sub>) turns multiplicative X-ray absorption into a linear Radon line integral.

*True by definition.* Rank \#6045. MSC 92C55 (Biomedical imaging and signal processing), 44A12. arXiv physics.med-ph, eess.IV. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Beer–Lambert law defines absorbance as the negative logarithm of transmitted-to-incident intensity ratio, A = −ln(I/I<sub>0</sub>), for a beam traversing an absorbing medium with local linear attenuation coefficient μ(x).

**Problem.** Along any straight X-ray ray L through heterogeneous tissue, measured log-attenuation equals the exact Radon line integral −ln(I/I<sub>0</sub>) = ∫<sub>L</sub> μ(x) ds, turning computed tomography into a linear inverse problem.

**How the definition helps.** Because fractional intensity loss dI/I = −μ(s) ds integrates to an exponential, taking the negative logarithm strips the exponential and yields a pure linear projection ready for Radon inversion (our own). Polychromatic X-ray beams break exact linearity via beam-hardening artifacts that require spectral calibration (our own).

**Wikipedia:** [Beer–Lambert law](https://en.wikipedia.org/wiki/Beer%E2%80%93Lambert_law). It says: “The Beer–Lambert law (also known as Beer's law) is used to determine the absorbance of substances in a solution. It describes how the amount of light that a solution absorbs is directly proportional to the solution's concentration.”

**Sources:**

- A. C. Kak and M. Slaney, Principles of Computerized Tomographic Imaging (1988)

### Monod saturation kinetics link microbial growth to limiting nutrient

**Remember:** Parametrizing growth as μ(S) = μ<sub>max</sub> S/(K<sub>s</sub> + S) makes uptake strictly monotone with a unique break-even S\*.

*True by definition.* Rank \#6851. MSC 92C70 (Microbiology), 92C45. arXiv q-bio.CB, q-bio.PE. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Monod equation relates a microbe's specific growth rate μ to the concentration S of a single limiting substrate via μ(S) = μ<sub>max</sub> S / (K<sub>s</sub> + S), where μ<sub>max</sub> is maximal growth rate and K<sub>s</sub> is the half-velocity constant.

**Problem.** Because μ(S) is strictly increasing and concave from 0 to μ<sub>max</sub>, every target growth rate 0 &lt; D &lt; μ<sub>max</sub> corresponds to a unique break-even substrate concentration S\* = K<sub>s</sub> D / (μ<sub>max</sub> − D).

**How the definition helps.** Inverting the hyperbolic law solves linearly for S\* in one step, immediately pinning equilibrium resource levels in continuous microbial cultures (our own). Accounting for substrate inhibition at high S or multiple co-limiting nutrients requires Haldane or Liebig extensions (our own).

**Wikipedia:** [Monod equation](https://en.wikipedia.org/wiki/Monod_equation). It says: “The Monod equation is a mathematical model for the growth of microorganisms. It is named for French biochemist Jacques Monod, who proposed using an equation of this form to relate microbial growth rates in an aqueous environment to the concentration of a limiting nutrient.”

**Sources:**

- J. Monod, The growth of bacterial cultures (1949)

### Diagnostic likelihood ratios update disease odds in one product

**Remember:** Defining LR = P(T\|D)/P(T\|¬D) turns Bayes's rule into post-test odds = pre-test odds × LR in one product.

*True by definition.* Rank \#8925. MSC 92C50 (Medical applications (general)), 92B15. arXiv stat.AP, q-bio.QM. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a diagnostic test result T, the likelihood ratio is LR(T) = P(T \| disease) / P(T \| no disease); for a binary test, LR+ = sensitivity / (1 − specificity) and LR− = (1 − sensitivity) / specificity.

**Problem.** Post-test odds of disease equal pre-test odds multiplied by LR(T), and conditionally independent sequential tests update odds simply by multiplying their individual likelihood ratios.

**How the definition helps.** Dividing Bayes's formula for P(D \| T) by P(¬D \| T) cancels the awkward marginal denominator P(T) completely, separating prevalence (prior odds) from test accuracy (LR) (our own). Multi-test dependence requires estimating joint conditional likelihood ratios instead of multiplying (our own).

**Wikipedia:** [Likelihood ratios in diagnostic testing](https://en.wikipedia.org/wiki/Likelihood_ratios_in_diagnostic_testing). It says: “They combine sensitivity and specificity into a single metric that indicates how much a test result shifts the probability that a condition (such as a disease) is present.”

**Sources:**

- D. L. Sackett et al., Clinical Epidemiology: A Basic Science for Clinical Medicine (1991)

### Marker mass balance fixes organ blood flow from uptake

**Remember:** Balancing arterial inflow against venous outflow plus uptake V̇ fixes blood flow directly as Q = V̇/(C<sub>a</sub> − C<sub>v</sub>).

*True by definition.* Rank \#8993. MSC 92C30 (Physiology (general)), 92C35. arXiv q-bio.TO, physics.med-ph. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Fick principle defines steady organ perfusion Q via conservation of a non-metabolized or consumed tracer with arterial concentration C<sub>a</sub>, venous concentration C<sub>v</sub>, and net organ uptake rate V̇.

**Problem.** In steady state without internal tracer accumulation, cardiac output or organ blood flow equals exactly Q = V̇ / (C<sub>a</sub> − C<sub>v</sub>), independent of vascular branching geometry inside the organ.

**How the definition helps.** Mass conservation across the organ as a black-box control volume forces Q C<sub>a</sub> = Q C<sub>v</sub> + V̇, solving for Q in one division without modeling capillary mechanics (our own). Clinical accuracy depends on steady-state sampling of true mixed venous blood (our own).

**Wikipedia:** [Fick principle](https://en.wikipedia.org/wiki/Fick_principle). It says: “The Fick principle states that blood flow to an organ can be calculated using a marker substance if the following information is known: Amount of marker substance taken up by the organ per unit time Concentration of marker substance in arterial blood supplying the organ Concentration of marker substance in venous blood leaving the organ”

**Sources:**

- A. Fick, Über die Messung des Blutquantums in den Herzventrikeln (1870)

### Logarithmic pH and pK<sub>a</sub> linearize physiological acid buffering

**Remember:** Taking −log<sub>10</sub> of acid equilibrium gives pH = pK<sub>a</sub> + log<sub>10</sub>(\[A⁻\]/\[HA\]), peaking buffer capacity at pH = pK<sub>a</sub>.

*True by definition.* Rank \#9837. MSC 92C30 (Physiology (general)), 92C40. arXiv physics.chem-ph, q-bio.BM. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Setting pH = −log<sub>10</sub>\[H⁺\] and pK<sub>a</sub> = −log<sub>10</sub> K<sub>a</sub> rewrites weak-acid dissociation equilibrium K<sub>a</sub> = \[H⁺\]\[A⁻\]/\[HA\] in the Henderson–Hasselbalch form pH = pK<sub>a</sub> + log<sub>10</sub>(\[A⁻\]/\[HA\]).

**Problem.** For a total buffer concentration C = \[HA\] + \[A⁻\], the buffer capacity β = d\[A⁻\]/d(pH) = (ln 10) C α(1 − α) attains its strict maximum at half-dissociation α = 1/2, where pH = pK<sub>a</sub>.

**How the definition helps.** Logarithms turn multiplicative equilibrium ratios into an additive shift around pK<sub>a</sub>, and differentiating the logistic fraction α = 1/(1 + 10<sup>pK<sub>a</sub> − pH</sup>) shows maximum slope at the symmetric midpoint α = 1/2 (our own). Real blood acid–base physiology extends this to an open CO<sub>2</sub>/bicarbonate system regulated by ventilation (our own).

**Wikipedia:** [Henderson–Hasselbalch equation](https://en.wikipedia.org/wiki/Henderson%E2%80%93Hasselbalch_equation). It says: “The equation relates the pH of a weak acid - weak base buffer solution to the numerical value of the acid dissociation constant, Ka, of the acid, and the ratio of the concentrations of the acid and its conjugate base.”

**Sources:**

- L. J. Henderson, Concerning the relationship between the strength of acids and their capacity to preserve neutrality (1908)

### Hill's shifted hyperbola fixes muscle peak mechanical power

**Remember:** Shifting tension and speed into (F + a)(v + b) = const turns muscle contraction into a hyperbola with peak power.

*True by definition.* Rank \#11474. MSC 92C10 (Biomechanics), 92C30. arXiv physics.bio-ph, q-bio.TO. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Hill's characteristic force–velocity relation models steady skeletal muscle shortening at tension F and speed v by the rectangular hyperbola (F + a)(v + b) = (F<sub>0</sub> + a)b, where F<sub>0</sub> is isometric force and a, b are thermal constants.

**Problem.** Mechanical power P = Fv attains a unique maximum at an intermediate shortening speed v\_\* = b(√(1 + F<sub>0</sub>/a) − 1), typically near one-third of maximum unloaded speed v<sub>max</sub> = b F<sub>0</sub>/a.

**How the definition helps.** Because (F + a)(v + b) is constant, solving for F(v) and differentiating Fv sets a simple quadratic in (v + b), giving a closed-form optimal speed and load (our own). Connecting the empirical heat constants a, b to microscopic cross-bridge cycling requires Huxley's sliding-filament kinetics (our own).

**Wikipedia:** [Hill's muscle model](https://en.wikipedia.org/wiki/Hill%27s_muscle_model). It says: “Within this model, the estimated force-velocity relation for the CE element is usually modeled by what is commonly called Hill's equation, which was based on careful experiments involving tetanized muscle contraction where various muscle loads and associated velocities were measured.”

**Sources:**

- A. V. Hill, The heat of shortening and the dynamic constants of muscle (1938)

### Population attributable fraction isolates preventable case share

**Remember:** Normalizing excess risk (I<sub>p</sub> − I<sub>u</sub>)/I<sub>p</sub> reduces preventable case share to Levin's p(RR−1)/(1 + p(RR−1)).

*True by definition.* Rank \#11522. MSC 92C60 (Medical epidemiology), 92B15. arXiv stat.AP, q-bio.PE. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The population attributable fraction AF<sub>p</sub> = (I<sub>p</sub> − I<sub>u</sub>)/I<sub>p</sub> measures the proportion of total disease incidence I<sub>p</sub> that would disappear if every individual had the unexposed baseline incidence I<sub>u</sub>.

**Problem.** In an unconfounded population with exposure prevalence p and relative risk RR = I<sub>e</sub> / I<sub>u</sub>, the preventable fraction depends solely on p and RR via Levin's formula AF<sub>p</sub> = p(RR − 1) / \[1 + p(RR − 1)\].

**How the definition helps.** Writing total incidence as the mixture I<sub>p</sub> = I<sub>u</sub>(1 − p + p RR) makes the baseline risk I<sub>u</sub> cancel identically in (I<sub>p</sub> − I<sub>u</sub>)/I<sub>p</sub> (our own). With multiple correlated risk factors, attributable fractions can sum above 1 and require stratified or causal counterfactual adjustment (our own).

**Wikipedia:** [Attributable fraction for the population](https://en.wikipedia.org/wiki/Attributable_fraction_for_the_population). It says: “It is calculated as AFp=(Ip−Iu)/Ip, where Ip is the incidence in the population, and Iu is the incidence in the unexposed group. Equivalently it can be calculated as AFp=Pe(RR−1)1+Pe(RR−1)”

**Sources:**

- M. L. Levin, The occurrence of lung cancer in man (1953)

### Reversal potential zeroes ionic membrane current

**Remember:** Balancing electrical and chemical potential gives the Nernst voltage E = (RT/zF) ln(\[C\]<sub>out</sub>/\[C\]<sub>in</sub>) of zero flux.

*True by definition.* Rank \#12215. MSC 92C05 (Biophysics), 92C20. arXiv q-bio.NC, physics.bio-ph. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a single ion of valence z across a permeable cell membrane, the reversal (Nernst equilibrium) potential E = (RT/zF) ln(\[C\]<sub>out</sub>/\[C\]<sub>in</sub>) is the voltage where electrical drift exactly balances diffusive flux.

**Problem.** Net passive current of a single permeant ion vanishes if and only if membrane voltage V equals E, and reverses sign across V = E.

**How the definition helps.** Equating inside and outside electrochemical potentials zFV + RT ln\[C\] solves in one line for E (our own). Writing ionic current as conductance times the driving force (V − E) then makes direction of ion flow an immediate sign check (our own).

**Wikipedia:** [Reversal potential](https://en.wikipedia.org/wiki/Reversal_potential). It says: “At the reversal potential, there is no net flow of ions from one side of the membrane to the other. For channels that are permeable to only a single type of ion, the reversal potential is identical to the equilibrium potential of the ion.”

**Sources:**

- Bertil Hille, Ion Channels of Excitable Membranes (2001)

### Hill log-odds slope quantifies binding cooperativity

**Remember:** Plotting log-odds of bound occupancy ln(θ/(1 − θ)) against ln\[L\] turns Hill binding into a line of slope n<sub>H</sub>.

*True by definition.* Rank \#13436. MSC 92C40 (Biochemistry, molecular biology), 92C45. arXiv q-bio.BM, physics.bio-ph. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the Hill binding model, fractional receptor occupancy is θ = \[L\]<sup>n</sup> / (K<sub>d</sub> + \[L\]<sup>n</sup>), where \[L\] is ligand concentration and n is the Hill coefficient. The Hill plot graphs ln(θ/(1 − θ)) against ln\[L\].

**Problem.** For the Hill equation, the Hill plot is a straight line of exact slope n; for a real macromolecule with N interacting sites, the slope at half-saturation is bounded above by N and exceeds 1 only with positive cooperativity.

**How the definition helps.** Taking the odds θ/(1 − θ) cancels the denominator (K<sub>d</sub> + \[L\]<sup>n</sup>), leaving \[L\]<sup>n</sup> / K<sub>d</sub>, whose logarithm is linear in ln\[L\] with slope n (our own). The bound n<sub>H</sub> ≤ N comes from comparing a multi-site binding polynomial against all-or-nothing simultaneous binding (our own).

**Wikipedia:** [Hill equation (biochemistry)](https://en.wikipedia.org/wiki/Hill_equation_%28biochemistry%29). It says: “The Hill equation reflects the occupancy of macromolecules: the fraction that is saturated or bound by the ligand.”

**Sources:**

- A. V. Hill, The possible effects of the aggregation of the molecules of haemoglobin on its dissociation curves (1910)

### Basic reproduction R<sub>0</sub> sets the herd immunity threshold

**Remember:** Defining R<sub>0</sub> as secondary cases in a naive population makes immune share p block outbreaks iff p &gt; 1 − 1/R<sub>0</sub>.

*True by definition.* Rank \#2251. MSC 92D30 (Epidemiology), 97M60, 60J85. arXiv q-bio.PE, math.HO. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The basic reproduction number R<sub>0</sub> is the expected number of secondary infections caused by one infectious individual in a completely susceptible population.

**Problem.** In a homogeneously mixed population with R<sub>0</sub> &gt; 1, vaccinating a fraction p prevents epidemic growth if and only if p &gt; 1 − 1/R<sub>0</sub>.

**How the definition helps.** When a fraction p is immune, only the susceptible fraction (1 − p) can be infected, so each case generates R<sub>0</sub>(1 − p) secondary cases (our own). Setting R<sub>0</sub>(1 − p) &lt; 1 solves in one algebraic step to p &gt; 1 − 1/R<sub>0</sub>, while heterogeneous mixing requires replacing R<sub>0</sub> by a spectral radius (our own).

**Wikipedia:** [Basic reproduction number](https://en.wikipedia.org/wiki/Basic_reproduction_number). It says: “the expected number of cases directly generated by one case in a population where all individuals are susceptible to infection.”

**Sources:**

- R. M. Anderson and R. M. May, Infectious Diseases of Humans (1991)

### Hardy–Weinberg fixes genotypes in one generation

**Remember:** Random gamete pairing fixes genotypes at (p², 2pq, q²) in one generation, keeping allele shares constant forever.

*True by definition.* Rank \#3623. MSC 92D10 (Genetics and epigenetics), 62P10, 97M60. arXiv q-bio.PE, math.HO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a large randomly mating diploid population with no selection, mutation, migration, or drift, Hardy–Weinberg equilibrium sets genotype frequencies for alleles A, a (shares p, q = 1 − p) to p² for AA, 2pq for Aa, and q² for aa.

**Problem.** From any starting genotype frequencies with equal shares in both sexes, one generation of random mating produces (p², 2pq, q²) and keeps both allele and genotype frequencies invariant forever.

**How the definition helps.** Random mating draws two gametes independently from the same allele pool, immediately giving binomial genotype shares (p², 2pq, q²) (our own). Computing the new allele share p² + pq = p(p + q) = p preserves the pool unchanged, so every subsequent generation repeats identically (our own).

**Wikipedia:** [Hardy–Weinberg principle](https://en.wikipedia.org/wiki/Hardy%E2%80%93Weinberg_principle). It says: “allele and genotype frequencies in a population will remain constant from generation to generation in the absence of other evolutionary influences.”

**Sources:**

- G. H. Hardy, Mendelian proportions in a mixed population (1908)
- W. Weinberg, Über den Nachweis der Vererbung beim Menschen (1908)

### Carrying capacity K makes logistic growth converge

**Remember:** Scaling per-capita growth by (1 − N/K) makes N' change sign only at K, so every positive population converges to K.

*True by definition.* Rank \#9068. MSC 92D25 (Population dynamics (general)). arXiv q-bio.PE, math.DS. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Verhulst logistic equation N' = rN(1 − N/K) with r, K &gt; 0 scales intrinsic per-capita growth linearly down to zero at the carrying capacity K.

**Problem.** Every solution starting at N(0) &gt; 0 stays positive and converges monotonically to the carrying capacity K as t → ∞.

**How the definition helps.** Factoring N' = rN(1 − N/K) makes N' strictly positive on (0, K) and strictly negative on (K, ∞), forcing monotone convergence to K (our own). Changing variables to u = 1/N even linearizes the ODE into u' + ru = r/K for an explicit closed-form solution (our own).

**Wikipedia:** [Carrying capacity](https://en.wikipedia.org/wiki/Carrying_capacity). It says: “the maximum population size of a living biological species that can be sustained by that specific environment”

**Sources:**

- P.-F. Verhulst, Notice sur la loi que la population suit dans son accroissement (1838)

### Economic injury thresholds trigger pest control only when damage exceeds cost

**Remember:** Setting the economic threshold where prevented crop loss equals control cost prevents wasteful spraying.

*Makes the theorem clean to state or prove.* Rank \#12628. MSC 92D45 (Pest management), 92D25. arXiv q-bio.PE. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In integrated pest management, the economic injury level is the lowest pest population density whose crop damage equals the cost of control, and the economic threshold is the actionable density at which intervention prevents reaching that level.

**Problem.** A control treatment yields a positive net economic return if and only if pest density reaches the economic threshold before crossing the economic injury level.

**How the definition helps.** Comparing marginal crop damage directly against treatment cost replaces indiscriminate eradication with an explicit breakeven inequality (our own). The hard work moves into estimating pest growth rates, damage-density curves, and ecological resistance dynamics (our own).

**Wikipedia:** [Economic threshold](https://en.wikipedia.org/wiki/Economic_threshold). It says: “In integrated pest management, the economic threshold is the density of a pest at which a control treatment will provide an economic return.”

**Sources:**

- V. M. Stern, R. F. Smith, R. van den Bosch, and K. S. Hagen, The integrated control concept (1959)

### Patch occupancy reduces metapopulations to c &gt; e

**Remember:** Tracking only the occupied patch fraction p gives p' = cp(1 − p) − ep, so persistence holds iff colonization c &gt; e.

*True by definition.* Rank \#13407. MSC 92D40 (Ecology), 92D25. arXiv q-bio.PE. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Levins's metapopulation model ignores local population sizes and tracks only the fraction p of habitat patches occupied, obeying p' = cp(1 − p) − ep with colonization rate c and local extinction rate e.

**Problem.** A positive equilibrium p\* = 1 − e/c exists and attracts every initially occupied metapopulation if and only if c &gt; e.

**How the definition helps.** Dropping within-patch counts collapses the spatial landscape into a single logistic-type ODE p' = (c − e)p − cp² (our own). Factoring out p makes persistence and the equilibrium occupancy 1 − e/c immediate from the sign of c − e (our own).

**Wikipedia:** [Metapopulation](https://en.wikipedia.org/wiki/Metapopulation). It says: “consists of a group of spatially separated populations of the same species which interact at some level.”

**Sources:**

- Richard Levins, Some demographic and genetic consequences of environmental heterogeneity for biological control (1969)

### Arrhenius log-rate versus 1/T linearizes activation barriers

**Remember:** Plotting ln k against 1/T turns Arrhenius rate scaling k = A e<sup>−E<sub>a</sub>/RT</sup> into a line of slope −E<sub>a</sub>/R.

*True by definition.* Rank \#6124. MSC 92E20 (Classical flows, reactions, etc. in chemistry), 80A30. arXiv physics.chem-ph. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Arrhenius equation parametrizes the temperature dependence of a chemical rate constant as k(T) = A exp(−E<sub>a</sub> / (RT)), defining the activation energy E<sub>a</sub> = −R d(ln k)/d(1/T) and pre-exponential factor A.

**Problem.** For any reaction with constant activation barrier E<sub>a</sub>, plotting ln k against 1/T produces a straight line whose slope directly gives −E<sub>a</sub>/R and whose intercept gives ln A.

**How the definition helps.** Taking logarithms and using inverse temperature 1/T converts the Boltzmann barrier factor exp(−E<sub>a</sub>/RT) into an affine coordinate relation, extracting the microscopic energy threshold from macroscopic rate measurements (our own). Curvature in Arrhenius plots diagnoses tunneling or competing parallel reaction pathways (our own).

**Wikipedia:** [Arrhenius equation](https://en.wikipedia.org/wiki/Arrhenius_equation). It says: “This equation has a vast and important application in determining the rate of chemical reactions and for calculation of energy of activation. The temperature dependence arises because a greater fraction of molecular collisions have sufficient energy to exceed the activation barrier as temperature increases.”

**Sources:**

- S. Arrhenius, Über die Reaktionsgeschwindigkeit bei der Inversion von Rohrzucker durch Säuren (1889)

### Degree of unsaturation counts rings and π-bonds from valence

**Remember:** Comparing hydrogen count to a saturated tree gives IHD = C + 1 − (H + X − N)/2, counting rings plus π-bonds.

*True by definition.* Rank \#10813. MSC 92E10 (Molecular structure (graph-theoretic methods, methods of differential topology, etc.)), 05C92. arXiv physics.chem-ph, math.CO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For an organic molecule with C carbons, H hydrogens, N nitrogens, and X halogens at standard valences, the degree of unsaturation (index of hydrogen deficiency) is IHD = C + 1 − (H + X − N)/2.

**Problem.** Every connected neutral molecular multigraph with those atom counts satisfies IHD = (number of independent rings) + (number of π-bonds), independent of how atoms are bonded.

**How the definition helps.** By the handshaking lemma, total bond multiplicity E equals half the valence sum (4C + 3N + 2O + H + X)/2, and subtracting the spanning-tree edge count V − 1 immediately reduces the circuit rank E − V + 1 to C + 1 − (H + X − N)/2 (our own). Distinguishing rings from multiple bonds still requires spectroscopy (our own).

**Wikipedia:** [Degree of unsaturation](https://en.wikipedia.org/wiki/Degree_of_unsaturation). It says: “In the analysis of the molecular formula of organic molecules, the degree of unsaturation (DU) (also known as the index of hydrogen deficiency (IHD), double bond equivalents (DBE), or unsaturation index) is a calculation that determines the total number of rings and π bonds.”

**Sources:**

- N. Trinajstić, Chemical Graph Theory (1992)

### Bragg's path-difference condition locks crystal diffraction angles

**Remember:** Equating adjacent crystal-plane path lag 2d sin θ to nλ reduces coherent X-ray diffraction to one angle law.

*True by definition.* Rank \#3050. MSC 92F05 (Other natural sciences (mathematical treatment)), 78A45. arXiv cond-mat.mtrl-sci, physics.optics. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Modeling coherent wave scattering from parallel crystal planes of spacing d at grazing incidence angle θ defines the optical path difference between adjacent planes as 2d sin θ.

**Problem.** Constructive diffraction peaks occur if and only if Bragg's law 2d sin θ = nλ holds for an integer order n ≥ 1, which directly prohibits diffraction whenever λ &gt; 2d.

**How the definition helps.** Specular reflection from adjacent lattice planes gives a path lag of two right-triangle legs d sin θ each, so integer-wavelength phase alignment immediately yields 2d sin θ = nλ and bounds observable spacings by d ≥ λ/2 (our own). Recovering full 3D electron density from peak intensities still faces the crystallographic phase problem (our own).

**Wikipedia:** [Bragg's law](https://en.wikipedia.org/wiki/Bragg%27s_law). It says: “In many areas of science, Bragg's law – also known as Wulff–Bragg's condition or Laue–Bragg interference – is a special case of Laue diffraction that gives the angles for coherent scattering of waves from a large crystal lattice.”

**Sources:**

- W. H. Bragg and W. L. Bragg, The reflection of X-rays by crystals (1913)

### Log-frequency magnitude plots linearize Gutenberg–Richter hazards

**Remember:** Measuring earthquake size on a log magnitude scale turns power-law hazards into the line log<sub>10</sub> N = a − bM.

*True by definition.* Rank \#6927. MSC 92F05 (Other natural sciences (mathematical treatment)), 86A15. arXiv physics.geo-ph, stat.AP. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Gutenberg–Richter relation models the cumulative count N(≥ M) of earthquakes of at least logarithmic magnitude M in a region and time window by log<sub>10</sub> N = a − bM, with productivity a and slope b ≈ 1.

**Problem.** Because magnitude is linear in log seismic moment, the Gutenberg–Richter law holds if and only if seismic moments follow a scale-free Pareto power-law tail, with each unit magnitude increase cutting event frequency by 10<sup>b</sup>.

**How the definition helps.** Logarithmic magnitude turns a power-law survival tail into an exact exponential distribution in M, so both the linear frequency–magnitude plot and the Aki–Utsu maximum-likelihood estimator b̂ = log<sub>10</sub>(e)/(M̄ − M<sub>min</sub>) follow in one line (our own). Bounding total finite seismic energy requires a high-magnitude taper or corner cutoff (our own).

**Wikipedia:** [Gutenberg–Richter law](https://en.wikipedia.org/wiki/Gutenberg%E2%80%93Richter_law). It says: “In seismology, the Gutenberg–Richter law (GR law) expresses the relationship between the magnitude and total number of earthquakes in any given region and time period of at least that magnitude. log10N=a−bM or N=10a−bM”

**Sources:**

- B. Gutenberg and C. F. Richter, Frequency of earthquakes in California (1944)

### Logarithmic decibels turn cascaded acoustic power ratios into sums

**Remember:** Expressing power ratios as 10 log<sub>10</sub>(P/P<sub>0</sub>) converts cascaded acoustic gains and inverse-square losses into sums.

*True by definition.* Rank \#7844. MSC 92F05 (Other natural sciences (mathematical treatment)), 76Q05. arXiv physics.class-ph, eess.AS. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The decibel expresses a power ratio P/P<sub>0</sub> as L<sub>P</sub> = 10 log<sub>10</sub>(P/P<sub>0</sub>) dB, and equivalently expresses a root-power (amplitude or sound-pressure) ratio A/A<sub>0</sub> as L<sub>A</sub> = 20 log<sub>10</sub>(A/A<sub>0</sub>) dB since P ∝ A<sup>2</sup>.

**Problem.** Cascading independent acoustic or optical stages with power factors g<sub>1</sub>, …, g<sub>k</sub> adds their decibel levels strictly linearly, while doubling distance from a point source always subtracts exactly 20 log<sub>10</sub>(2) ≈ 6.02 dB.

**How the definition helps.** Logarithms turn multiplicative transmission chains into running sums, and the factor-of-20 amplitude convention preserves exact numerical equality between power-level and field-level changes (our own). Combining incoherent sound sources still requires converting back from decibels to linear power before summing (our own).

**Wikipedia:** [Decibel](https://en.wikipedia.org/wiki/Decibel). It says: “When expressing a power ratio, the corresponding change in decibels is defined as ten times the logarithm with base 10 of that ratio. That is, a change in power by a factor of 10 corresponds to a 10 dB change in level.”

**Sources:**

- L. E. Kinsler et al., Fundamentals of Acoustics (2000)

### Hydraulic radius reduces non-circular open channels to one depth

**Remember:** Defining hydraulic radius R<sub>H</sub> = A/P forces steady open-channel wall shear to equal ρ g R<sub>H</sub> S for any shape.

*True by definition.* Rank \#9906. MSC 92F05 (Other natural sciences (mathematical treatment)), 76D05. arXiv physics.flu-dyn, physics.geo-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For steady uniform flow in an open channel or non-circular duct of cross-sectional water area A and wetted boundary perimeter P, the hydraulic radius is R<sub>H</sub> = A/P (with hydraulic diameter D<sub>H</sub> = 4 R<sub>H</sub>).

**Problem.** In any uniform open channel of bed slope S, momentum balance fixes the perimeter-averaged bed shear stress identically as τ̄<sub>0</sub> = ρ g R<sub>H</sub> S, reducing arbitrary cross-sectional shapes to one effective depth in the Manning and Darcy–Weisbach laws.

**How the definition helps.** Equating downslope gravitational weight ρ g A S per unit length to boundary drag τ̄<sub>0</sub> P solves immediately for τ̄<sub>0</sub> = ρ g (A/P) S without resolving 2D velocity contours (our own). Relating τ̄<sub>0</sub> to mean flow speed still requires an empirical roughness closure such as Manning's n (our own).

**Wikipedia:** [Hydraulic diameter](https://en.wikipedia.org/wiki/Hydraulic_diameter). It says: “More intuitively, the hydraulic diameter can be understood as a function of the hydraulic radius RH, which is defined as the cross-sectional area of the channel divided by the wetted perimeter. Here, the wetted perimeter includes all surfaces acted upon by shear stress from the fluid.”

**Sources:**

- V. T. Chow, Open-Channel Hydraulics (1959)

### Strahler stream order bounds watershed headwaters

**Remember:** Raising stream order only where equal-order branches merge forces an order-k river to have ≥ 2<sup>k−1</sup> headwaters.

*True by definition.* Rank \#13501. MSC 92F05 (Other natural sciences (mathematical treatment)), 92B10. arXiv physics.geo-ph, math.CO. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Assign every headwater leaf Strahler order 1; where tributaries join, the downstream branch gets the maximum incoming order, incremented by 1 only if two or more incoming branches tie for that maximum.

**Problem.** Any rooted river network (or binary tree) of Strahler order k has at least 2<sup>k−1</sup> headwater leaves, so k ≤ 1 + log<sub>2</sub>(leaves).

**How the definition helps.** By the tie-increment rule, the first vertex of order k has at least two disjoint subtrees of order k − 1 (our own). Induction on k immediately doubles the minimum leaf count at every step, giving 2<sup>k−1</sup> (our own).

**Wikipedia:** [Strahler number](https://en.wikipedia.org/wiki/Strahler_number). It says: “the Strahler number or Horton–Strahler number of a mathematical tree is a numerical measure of its branching complexity.”

**Sources:**

- A. N. Strahler, Hypsometric (area-altitude) analysis of erosional topography (1952)

### Single-neuron updates prevent Hopfield cycles

**Remember:** Symmetric loopless weights and single-neuron flips strictly drop Hopfield energy on every move, preventing cycles.

*Rules out counterexamples.* Rank \#4895. MSC 92B20 (Neural networks for/in biological studies, artificial life and related topics), 82C32. arXiv q-bio.NC, cond-mat.dis-nn. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Hopfield network has finitely many neurons with states ±1, symmetric weights between pairs, and no self-connections. An asynchronous update sets one neuron to the sign of its weighted input and keeps its state at zero input. The energy of a state is minus the sum, over pairs of neurons, of the weight times the product of the two states.

**Problem.** If asynchronous updates visit every neuron infinitely often, the network eventually reaches a state that no update changes.

**How the definition helps.** Because weights are symmetric and only one neuron moves, a flip changes the energy by minus the neuron's input times its state change, which is negative (our own). The energy takes finitely many values, so only finitely many flips occur (our own). After the last flip, repeated visits show that every neuron agrees with its input, so the state is fixed (our own). Under simultaneous updates, two positively coupled neurons in opposite states swap forever (our own).

**Wikipedia:** [Hopfield network](https://en.wikipedia.org/wiki/Hopfield_network). It says: “The constraint that weights are symmetric guarantees that the energy function decreases monotonically while following the activation rules.”

**Sources:**

- [J. J. Hopfield, Neural networks and physical systems with emergent collective computational abilities (1982)](https://doi.org/10.1073/pnas.79.8.2554)
- [J. Bruck, On the convergence properties of the Hopfield model (1990)](https://doi.org/10.1109/5.58341)

### Tree splits explain four-point ties

**Remember:** Summing lengths of edges separating two tips makes two of every three four-point distance sums tie for largest.

*True by definition.* Rank \#5704. MSC 92B10 (Taxonomy, cladistics, statistics in mathematical biology). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The distance between two tips of an evolutionary tree is the total length of the edges on their path, that is, of the edges whose removal separates the two tips.

**Problem.** For four distinct tips, sum the two distances in each of the three possible pairings. The largest sum occurs at least twice in any tree with nonnegative edge lengths.

**How the definition helps.** Each pairing sum counts every edge once for each of its pairs that the edge separates (our own). An edge that cuts one of the four tips from the other three adds its length to all three sums (our own). All edges that split the four tips two against two give the same split, because tree splits are compatible (our own). Those edges add twice their length to the two crossing pairings and nothing to the third, so the crossing sums tie for largest (our own).

**Paper or page:** [Tropical Grassmannian and Tropical Linear Varieties from phylogenetic trees](https://arxiv.org/abs/1312.0752v2). It says: “the maximum of three number is achieved at least twice D({i,j}) + D({k,l}), D({i,k}) + D({j,l}) and D({i,l}) + D({j,k}).”

**Sources:**

- [Peter Buneman, A note on the metric properties of trees (1974).](https://doi.org/10.1016/0095-8956(74)90047-1)

### Coarse-grained firing rates collapse neural populations to 2D

**Remember:** Coarse-graining excitatory and inhibitory firing rates collapses spiking networks to a 2D phase plane.

*Makes the theorem clean to state or prove.* Rank \#7179. MSC 92B20 (Neural networks for/in biological studies, artificial life and related topics), 92C20. arXiv q-bio.NC, math.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Wilson–Cowan equations replace individual spiking neurons by the coarse-grained fractions E(t) and I(t) of excitatory and inhibitory cells firing per unit time, driven through a sigmoidal response function reduced by the refractory fraction.

**Problem.** Excitatory–inhibitory neural populations exhibit multistable steady states, stimulus hysteresis, and self-sustained limit-cycle oscillations governed by planar nullcline intersections and Hopf bifurcations.

**How the definition helps.** Averaging over refractory windows reduces thousands of coupled spike equations to two coupled ODEs where Poincaré–Bendixson theory and nullcline geometry directly classify bistability and oscillations (our own). The hard work lies in deriving rigorous mean-field limits from heterogeneous spiking networks (our own).

**Wikipedia:** [Wilson–Cowan model](https://en.wikipedia.org/wiki/Wilson%E2%80%93Cowan_model). It says: “The model is important historically because it uses phase plane methods and numerical solutions to describe the responses of neuronal populations to stimuli. The key findings include the existence of multiple stable states, and hysteresis, in the population response.”

**Sources:**

- H. R. Wilson and J. D. Cowan, Excitatory and inhibitory interactions in localized populations of model neurons (1972)

### Hazard rate turns survival into an exponential integral

**Remember:** Defining risk h(t) = −S'(t)/S(t) integrates directly to S(t) = exp(−∫ h) and makes Cox covariate ratios multiply.

*True by definition.* Rank \#9314. MSC 92B15 (General biostatistics). arXiv stat.ME, q-bio.QM. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a lifetime with survival function S(t) = P(T &gt; t), the hazard rate is h(t) = −S'(t)/S(t), the instantaneous failure rate given survival past time t.

**Problem.** Survival is recovered from hazard by S(t) = exp(−∫<sub>0</sub><sup>t</sup> h(u) du), and scaling a baseline hazard by a covariate factor exp(β·x) raises survival to the power exp(β·x).

**How the definition helps.** Recognizing h(t) as the negative logarithmic derivative of S(t) integrates directly without extra assumptions (our own). In Cox's proportional-hazards model, multiplicative covariate factors then cancel the unknown baseline hazard in partial likelihoods (our own).

**Wikipedia:** [Proportional hazards model](https://en.wikipedia.org/wiki/Proportional_hazards_model). It says: “In a proportional hazards model, the unique effect of a unit increase in a covariate is multiplicative with respect to the hazard rate.”

**Sources:**

- D. R. Cox, Regression models and life-tables (1972)

### Fitch sets count minimum changes

**Remember:** Storing all cheapest root states per subtree lets Fitch's intersect/union rule count minimum changes in one pass.

*True by definition.* Rank \#12307. MSC 92B10 (Taxonomy, cladistics, statistics in mathematical biology). arXiv q-bio.PE, q-bio.QM. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Take a rooted binary tree with known leaf states, where a change is an edge whose two ends have different states. The Fitch set of a vertex holds every state that the vertex takes in some assignment with the fewest changes within its subtree.

**Problem.** The Fitch set of a vertex is the intersection of its two children's Fitch sets if that is nonempty, and their union otherwise. The number of vertices where the union is used equals the smallest possible number of changes on the tree.

**How the definition helps.** A parent state in a child's Fitch set adds no change for that child, and any other parent state adds exactly one, on the joining edge (our own). So if some state lies in both child sets, exactly those states are cheapest, at no extra charge (our own). Otherwise the states in either set are cheapest, at one extra change (our own). Keeping a single minimizing state instead of the whole set can overcount (our own).

**Wikipedia:** [Ancestral reconstruction](https://en.wikipedia.org/wiki/Ancestral_reconstruction). It says: “if the intersection is the empty set, then it is the set union.”

**Sources:**

- [W. M. Fitch, Toward Defining the Course of Evolution: Minimum Change for a Specific Tree Topology (1971)](https://doi.org/10.2307/2412116)

### Clock trees give ultrametric distances

**Remember:** Placing all tips equidistant from the root forces the two largest distances in any triple to tie (ultrametric).

*Rules out counterexamples.* Rank \#12956. MSC 92B10 (Taxonomy, cladistics, statistics in mathematical biology). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A clock tree is a rooted tree with edge lengths in which every tip is at the same distance from the root. This models a strict evolutionary clock with all tips sampled at one time.

**Problem.** For any three tips of a clock tree with positive edge lengths, the largest two pair distances are equal. Its tip distances are therefore an ultrametric.

**How the definition helps.** The distance between two tips is twice the height of their most recent common ancestor above the tips (our own). Among three tips, two pairs share the oldest common ancestor, so their distances tie for largest (our own). This tie is the ultrametric inequality: each distance is at most the larger of the other two (our own). A three-tip star with edge lengths 1, 2 and 3 gives distances 3, 4 and 5 instead (our own).

**Paper or page:** [Hit and Run Sampling from Tropically Convex Sets](https://arxiv.org/abs/2209.15045v1). It says: “Then, u is an ultrametric if and only if T is an equidistant tree.”

**Sources:**

- [Peter Buneman, A note on the metric properties of trees (1974).](https://doi.org/10.1016/0095-8956(74)90047-1)

### Split counts give a tree metric

**Remember:** Encoding each tree as its 0–1 vector of edge-cut tip splits turns symmetric split difference into a Hamming metric.

*True by definition.* Rank \#13253. MSC 92B10 (Taxonomy, cladistics, statistics in mathematical biology). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For two unrooted evolutionary trees on the same labeled tips, list each tree’s splits, the two-part partitions of the tips made by cutting one edge. The Robinson–Foulds distance is the number of splits that appear in exactly one list.

**Problem.** This distance is a metric on unweighted trees with the same labeled tips and no degree-two internal nodes. Identify trees when an isomorphism preserves their tip labels.

**How the definition helps.** Each tree becomes a 0–1 list over all possible splits, and the distance counts unequal entries, so the triangle inequality holds as for Hamming distance (our own). Distance zero identifies the trees by the theorem that a tree’s splits determine it (our own).

**Wikipedia:** [Robinson–Foulds metric](https://en.wikipedia.org/wiki/Robinson%E2%80%93Foulds_metric). It says: “the number of splits that differ between a pair of trees”

**Sources:**

- [D. F. Robinson and L. R. Foulds, Comparison of phylogenetic trees (1981).](https://doi.org/10.1016/0025-5564(81)90043-2)

### Gradient k-space encoding turns MRI reconstruction into an FFT

**Remember:** Integrating field gradients into wavevector k(t) makes the MRI signal the exact Fourier transform of spin density.

*True by definition.* Rank \#3852. MSC 92C55 (Biomedical imaging and signal processing), 42B10. arXiv physics.med-ph, eess.IV. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** In magnetic resonance imaging, applying linear magnetic field gradients G(t) defines a spatial-frequency trajectory k(t) = (γ/2π) ∫<sub>0</sub><sup>t</sup> G(τ) dτ in reciprocal k-space.

**Problem.** Neglecting relaxation during readout, the complex demodulated NMR signal S(t) equals the exact 2D or 3D Fourier transform of proton spin density ρ(r) evaluated at k(t), so an inverse FFT reconstructs the anatomical image.

**How the definition helps.** Because Larmor precession frequency shifts linearly with position r·G(t), accumulated spin phase equals −2π k(t)·r, turning the spatial integral of transverse magnetization directly into a Fourier integral (our own). Fast imaging exploits k-space trajectory design and compressed sensing for undersampled reconstructions (our own).

**Wikipedia:** [K-space in magnetic resonance imaging](https://en.wikipedia.org/wiki/K-space_in_magnetic_resonance_imaging). It says: “In magnetic resonance imaging (MRI), the k-space or reciprocal space (a mathematical space of spatial frequencies) is obtained as the 2D or 3D Fourier transform of the image measured.”

**Sources:**

- P. Mansfield and P. G. Morris, NMR Imaging in Biomedicine (1982)

### Fluctuation variance-to-mean tests separate random from induced mutation

**Remember:** Comparing mutant colony variance against mean separates induced Poisson resistance (1) from jackpot clones (≫ 1).

*Makes the theorem clean to state or prove.* Rank \#4355. MSC 92C70 (Microbiology), 92D10. arXiv q-bio.PE, math.PR. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The Luria–Delbrück fluctuation test measures the variance-to-mean ratio (Fano factor) of mutant colony counts across many parallel bacterial cultures grown from small wild-type inocula before applying selection.

**Problem.** If resistance were induced independently upon plating, mutant counts would be Poisson with variance equal to mean; instead, random mutations occurring during prior exponential growth generate heavy-tailed jackpot clones with variance vastly exceeding the mean.

**How the definition helps.** A single early mutation doubles every generation into a huge clone, inflating the second moment by a factor proportional to final culture size while leaving the zero-mutant probability P<sub>0</sub> = exp(−m) simple for estimating mutation rate μ (our own). Computing the exact probability mass function of the Luria–Delbrück distribution requires Lea–Coulson generating functions (our own).

**Wikipedia:** [Luria–Delbrück experiment](https://en.wikipedia.org/wiki/Luria%E2%80%93Delbr%C3%BCck_experiment). It says: “Luria hypothesized that if mutations occurred after and in response to exposure to the selective agent, the number of survivors would be distributed according to a Poisson distribution with the mean equal to the variance.”

**Sources:**

- S. E. Luria and M. Delbrück, Mutations of bacteria from virus sensitivity to virus resistance (1943)

### Independent gating powers factorize ion conductance

**Remember:** Factoring conductance into independent gate powers (m³h, n⁴) reduces voltage-clamped kinetics to linear ODEs.

*Makes the theorem clean to state or prove.* Rank \#4974. MSC 92C20 (Neural biology). arXiv q-bio.NC. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Hodgkin–Huxley model expresses sodium and potassium conductances as g<sub>Na</sub> m³h and g<sub>K</sub> n⁴, where each gating variable x ∈ \[0, 1\] obeys x' = α<sub>x</sub>(V)(1 − x) − β<sub>x</sub>(V)x.

**Problem.** Under a voltage clamp holding V fixed, every gating variable relaxes exponentially to x<sub>∞</sub>(V) = α<sub>x</sub>/(α<sub>x</sub> + β<sub>x</sub>), allowing closed-form fitting of delayed sigmoidal currents that generate action potentials.

**How the definition helps.** Decomposing a multi-subunit channel into independent two-state gates turns nonlinear conductance activation into first-order linear ODEs at constant voltage (our own). Raising an exponential rise to the fourth power explains the observed delay of potassium activation without higher-order differential equations (our own).

**Wikipedia:** [Hodgkin–Huxley model](https://en.wikipedia.org/wiki/Hodgkin%E2%80%93Huxley_model). It says: “a set of nonlinear differential equations that approximates the electrical engineering characteristics of excitable cells such as neurons and muscle cells.”

**Sources:**

- A. L. Hodgkin and A. F. Huxley, A quantitative description of membrane current and its application to conduction and excitation in nerve (1952)

### Eliminating time gives the SIR epidemic final-size equation

**Remember:** Dividing dS/dt by dR/dt removes time from SIR and integrates to ln(S<sub>∞</sub>/S<sub>0</sub>) = −R<sub>0</sub>(1 − S<sub>∞</sub>/N), proving S<sub>∞</sub> &gt; 0.

*True by definition.* Rank \#5044. MSC 92C60 (Medical epidemiology), 92D30. arXiv q-bio.PE, math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the closed Kermack–McKendrick SIR epidemic model (S′ = −βSI/N, I′ = βSI/N − γI, R′ = γI) with basic reproduction number R<sub>0</sub> = β/γ, the phase trajectory eliminates time by writing dS/dR = −(R<sub>0</sub>/N) S.

**Problem.** Every SIR outbreak starting with S<sub>0</sub> &gt; 0 susceptibles terminates with a strictly positive fraction remaining uninfected, fixed uniquely by the implicit final-size equation S<sub>∞</sub> = S<sub>0</sub> exp(−(R<sub>0</sub>/N)(R<sub>∞</sub> − R<sub>0</sub>)).

**How the definition helps.** Because I(t) cancels completely from dS/dR = −(R<sub>0</sub>/N) S, separating variables integrates in one line to an exponential invariant of motion, and setting I<sub>∞</sub> = 0 with S + R = N closes the equation for S<sub>∞</sub> &gt; 0 (our own). Extending the exact final-size relation to heterogeneous contact networks requires a coupled system over degree classes (our own).

**Wikipedia:** [Compartmental models (epidemiology)](https://en.wikipedia.org/wiki/Compartmental_models_%28epidemiology%29). It says: “In these models, the population is divided into compartments labeled with shorthand notation – most commonly S, I, and R, representing Susceptible, Infectious, and Removed individuals.”

**Sources:**

- W. O. Kermack and A. G. McKendrick, A contribution to the mathematical theory of epidemics (1927)

### Golden-angle divergence locks phyllotaxis to Fibonacci spirals

**Remember:** Spacing primordia by the golden angle 2π/φ<sup>2</sup> forces opposing plant spiral counts to be consecutive Fibonacci numbers.

*True by definition.* Rank \#5110. MSC 92C80 (Plant biology), 11B39. arXiv q-bio.TO, math.NT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In spiral phyllotaxis, successive leaves or florets emerge around a plant apex separated by a constant divergence angle α; the golden angle is α = 2π(1 − 1/φ) = 2π/φ<sup>2</sup> ≈ 137.5°, where φ = (1 + √5)/2.

**Problem.** At golden-angle divergence, the nearest neighbors of each primordium on the cylindrical or disk lattice form clockwise and counterclockwise parastichy spirals whose counts are consecutive Fibonacci numbers (F<sub>n</sub>, F<sub>n+1</sub>).

**How the definition helps.** Because the golden ratio has all-ones continued fraction \[1; 1, 1, …\], its best rational approximations are exact Fibonacci ratios F<sub>k</sub>/F<sub>k+1</sub>, which correspond directly to the shortest lattice vectors joining nearest primordia (our own). Proving why inhibitory auxin spacing converges dynamically to the golden angle uses Hofmeister–Douady–Couder iteration (our own).

**Wikipedia:** [Phyllotaxis](https://en.wikipedia.org/wiki/Phyllotaxis). It says: “In 1754, Charles Bonnet observed that the spiral phyllotaxis of plants were frequently expressed in both clockwise and counter-clockwise golden ratio series.”

**Sources:**

- S. Douady and Y. Couder, Phyllotaxis as a physical self-organized growth process (1992)

### Two-hit mutation counts separate hereditary from sporadic cancer

**Remember:** Requiring two independent allele hits turns sporadic cancer into quadratic hazard versus hereditary one-hit onset.

*Makes the theorem clean to state or prove.* Rank \#5778. MSC 92C32 (Pathology, pathophysiology), 92C60. arXiv q-bio.PE, q-bio.TO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Knudson's two-hit model assumes a tumor suppressor requires inactivation of both alleles at constant somatic mutation rate; hereditary carriers inherit one disabled allele and need only one further hit, whereas sporadic cases require two.

**Problem.** In an age-of-diagnosis cohort, the unaffected fraction decays exponentially in age t for hereditary one-hit retinoblastoma, whereas sporadic two-hit disease follows a slower quadratic-in-t hazard (log-linear versus log-quadratic survival).

**How the definition helps.** Independent Poisson hits make the waiting time to k hits Erlang-distributed, whose small-rate hazard scales as t<sup>k−1</sup>, separating k = 1 from k = 2 immediately on a semi-log survival plot (our own). Generalizing to clonal expansion between hits requires the Moolgavkar–Venzon–Knudson branching model (our own).

**Wikipedia:** [Two-hit hypothesis](https://en.wikipedia.org/wiki/Two-hit_hypothesis). It says: “The two-hit hypothesis, also known as the Knudson hypothesis, is the hypothesis that most tumor suppressor genes require both alleles to be inactivated, either through mutations or through epigenetic silencing, to cause a phenotypic change.”

**Sources:**

- A. G. Knudson, Mutation and cancer: statistical study of retinoblastoma (1971)

### Concerted R/T symmetry turns allostery into binomial ratios

**Remember:** Forcing all n subunits to switch concertedly between T and R reduces cooperative binding to two binomial sums.

*True by definition.* Rank \#6355. MSC 92C40 (Biochemistry, molecular biology), 92C45. arXiv q-bio.BM, physics.bio-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Monod–Wyman–Changeux (MWC) model assumes an n-subunit oligomer switches as a symmetric whole between low-affinity T and high-affinity R states with equilibrium ratio L = \[T<sub>0</sub>\]/\[R<sub>0</sub>\] and dissociation ratio c = K<sub>R</sub>/K<sub>T</sub>.

**Problem.** Fractional ligand saturation equals Y(α) = \[α(1 + α)<sup>n−1</sup> + L c α(1 + cα)<sup>n−1</sup>\] / \[(1 + α)<sup>n</sup> + L(1 + cα)<sup>n</sup>\], proving that positive cooperativity arises purely from population shift without direct subunit-to-subunit contact changes.

**How the definition helps.** Inside each pure state R or T, the n binding sites are independent, so the binding partition function is simply the sum of two binomial expansions (1 + α)<sup>n</sup> + L(1 + cα)<sup>n</sup>, whose log-derivative gives Y immediately (our own). Accounting for negative cooperativity requires breaking concerted symmetry as in the KNF sequential model (our own).

**Wikipedia:** [Monod–Wyman–Changeux model](https://en.wikipedia.org/wiki/Monod%E2%80%93Wyman%E2%80%93Changeux_model). It says: “The concept of two distinct symmetric states is the central postulate of the MWC model. The main idea is that regulated proteins, such as many enzymes and receptors, exist in different interconvertible states in the absence of any regulator.”

**Sources:**

- J. Monod, J. Wyman, and J.-P. Changeux, On the nature of allosteric transitions: a plausible model (1965)

### Poisson read coverage predicts shotgun sequencing gaps via e<sup>−c</sup>

**Remember:** Defining fold depth c = LN/G for random shotgun reads makes the uncovered genome fraction exactly e<sup>−c</sup>.

*True by definition.* Rank \#6422. MSC 92C75 (Biotechnology), 92D20. arXiv q-bio.GN, math.PR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In the Lander–Waterman shotgun sequencing model, N reads of length L are placed uniformly at random along a genome of length G, defining the coverage depth c = LN/G.

**Problem.** In the large-genome Poisson limit, the fraction of bases left uncovered is exp(−c), and the expected number of disjoint assembled contigs requiring overlap fraction θ is N exp(−c(1 − θ)).

**How the definition helps.** Treating read left endpoints as a Poisson process of rate N/G makes the probability that no read starts within the preceding length L (or L(1 − θ)) a single exponential exp(−c), giving immediate coverage targets for genome projects (our own). Accounting for GC-content sampling bias and repetitive sequences requires non-homogeneous coverage models (our own).

**Wikipedia:** [DNA sequencing theory](https://en.wikipedia.org/wiki/DNA_sequencing_theory). It says: “In 1988, Eric Lander and Michael Waterman published an important paper examining the covering problem from the standpoint of gaps. They furnished a number of useful results that were adopted as the standard theory from the earliest days of "large-scale" genome sequencing.”

**Sources:**

- E. S. Lander and M. S. Waterman, Genomic mapping by fingerprinting random clones: a mathematical analysis (1988)

### Constant membrane field integrates multi-ion resting potential

**Remember:** A constant electric field integrates Nernst–Planck drift-diffusion into a closed multi-ion resting voltage.

*True by definition.* Rank \#7245. MSC 92C05 (Biophysics), 92C20. arXiv physics.bio-ph, q-bio.NC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Goldman–Hodgkin–Katz (GHK) model approximates the transmembrane electric field as spatially constant inside a homogeneous lipid bilayer, assigning each monovalent ion species i an effective permeability P<sub>i</sub>.

**Problem.** At zero net transmembrane current, the resting voltage for permeant Na⁺, K⁺, and Cl⁻ ions is explicitly V<sub>m</sub> = (RT/F) ln((P<sub>K</sub>\[K⁺\]<sub>out</sub> + P<sub>Na</sub>\[Na⁺\]<sub>out</sub> + P<sub>Cl</sub>\[Cl⁻\]<sub>in</sub>)/(P<sub>K</sub>\[K⁺\]<sub>in</sub> + P<sub>Na</sub>\[Na⁺\]<sub>in</sub> + P<sub>Cl</sub>\[Cl⁻\]<sub>out</sub>)).

**How the definition helps.** A constant electric field makes the Nernst–Planck ODE linear with constant coefficients across the membrane thickness, so integrating each ion's flux and setting their sum to zero solves algebraically for exp(FV<sub>m</sub>/RT) (our own). The hard physics lies in justifying constant-field behavior against discrete single-file ion-channel interactions (our own).

**Wikipedia:** [Goldman equation](https://en.wikipedia.org/wiki/Goldman_equation). It says: “The Goldman–Hodgkin–Katz voltage equation, sometimes called the Goldman equation, is used in cell membrane physiology to determine the resting potential across a cell's membrane, taking into account all of the ions that are permeant through that membrane.”

**Sources:**

- D. E. Goldman, Potential, impedance, and rectification in membranes (1943)

### Proton-motive force unifies voltage and pH driving ATP synthesis

**Remember:** Summing voltage and scaled pH difference into Δp = Δψ − (2.3RT/F)ΔpH unifies proton free energy for ATP synthesis.

*True by definition.* Rank \#7322. MSC 92C37 (Cell biology), 92C05. arXiv physics.bio-ph, q-bio.SC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Mitchell's chemiosmotic theory defines the proton-motive force across an energy-transducing membrane as the electrochemical potential per unit charge, Δp = Δψ − (RT ln 10 / F) ΔpH.

**Problem.** Synthesizing one mole of ATP with free energy ΔG<sub>ATP</sub> via a rotary ATP synthase translocating n protons is thermodynamically possible if and only if n F Δp ≥ ΔG<sub>ATP</sub>, regardless of how Δp is split between electrical voltage Δψ and ΔpH.

**How the definition helps.** Adding electrical work F Δψ and chemical potential work −RT ln(\[H⁺\]<sub>in</sub>/\[H⁺\]<sub>out</sub>) places both gradients on a single voltage scale, turning cellular energetics into a scalar free-energy inequality (our own). Determining the exact stoichiometry n from the c-ring subunit count required structural biology of F<sub>0F</sub><sub>1</sub> ATP synthase (our own).

**Wikipedia:** [Chemiosmosis](https://en.wikipedia.org/wiki/Chemiosmosis). It says: “Hydrogen ions, or protons, will diffuse from a region of high proton concentration to a region of lower proton concentration, and an electrochemical concentration gradient of protons across a membrane can be harnessed to make ATP.”

**Sources:**

- P. Mitchell, Coupling of phosphorylation to electron and hydrogen transfer by a chemi-osmotic type of mechanism (1961)

### Logarithmic flux control coefficients sum identically to one

**Remember:** Defining flux control C<sub>i</sub><sup>J</sup> = ∂ ln J/∂ ln E<sub>i</sub> makes Euler's homogeneity theorem force ∑ C<sub>i</sub><sup>J</sup> = 1.

*True by definition.* Rank \#7393. MSC 92C42 (Systems biology, networks), 92C45. arXiv q-bio.MN. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In metabolic control analysis, the flux control coefficient of enzyme i with concentration E<sub>i</sub> on a steady-state pathway flux J is the dimensionless log-sensitivity C<sub>i</sub><sup>J</sup> = (E<sub>i</sub> / J)(∂J / ∂E<sub>i</sub>) = ∂ ln J / ∂ ln E<sub>i</sub>.

**Problem.** In any metabolic network whose reaction rates scale linearly with enzyme concentrations, the flux control coefficients over all enzymes sum identically to 1: ∑<sub>i</sub> C<sub>i</sub><sup>J</sup> = 1, proving control is shared across the network rather than localized to one rate-limiting step.

**How the definition helps.** Scaling every enzyme concentration by a common factor λ leaves steady-state metabolite concentrations fixed while multiplying every flux by λ, so Euler's theorem for degree-1 homogeneous functions immediately gives ∑ C<sub>i</sub><sup>J</sup> = 1 (our own). Relating global control coefficients to local enzyme elasticities requires inverting the network Jacobian via connectivity theorems (our own).

**Wikipedia:** [Metabolic control analysis](https://en.wikipedia.org/wiki/Metabolic_control_analysis). It says: “The flux control summation theorem implies that metabolic fluxes are systemic properties and that their control is shared by all reactions in the system.”

**Sources:**

- H. Kacser and J. A. Burns, The control of flux (1973)

### Reversible site binding yields the hyperbolic Langmuir isotherm

**Remember:** Equating first-order adsorption and desorption on uniform sites yields hyperbolic coverage θ = c/(K<sub>d</sub> + c).

*True by definition.* Rank \#8095. MSC 92C47 (Biosensors (not for medical applications)), 92E20. arXiv physics.bio-ph, physics.chem-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Langmuir model represents a biosensor surface as identical, independent binding sites of fractional occupancy θ obeying dθ/dt = k<sub>on</sub> c (1 − θ) − k<sub>off</sub> θ at bulk analyte concentration c, with affinity K<sub>d</sub> = k<sub>off</sub>/k<sub>on</sub>.

**Problem.** At equilibrium, fractional sensor coverage satisfies θ = c / (K<sub>d</sub> + c), and under constant concentration c, binding approaches equilibrium along a single exponential with observed rate k<sub>obs</sub> = k<sub>on</sub> c + k<sub>off</sub>.

**How the definition helps.** Independence of sites makes the adsorption ODE linear in θ, so both the equilibrium hyperbola and the linear slope k<sub>on</sub> of k<sub>obs</sub> versus c follow by one-line algebra (our own). Surface heterogeneity or steric crowding requires Freundlich or multi-exponential corrections (our own).

**Wikipedia:** [Langmuir adsorption model](https://en.wikipedia.org/wiki/Langmuir_adsorption_model). It says: “The adsorbent, as indicated in the figure, is assumed to be an ideal solid surface composed of a series of distinct sites capable of binding the adsorbate.”

**Sources:**

- I. Langmuir, The adsorption of gases on plane surfaces of glass, mica and platinum (1918)

### Morphogen decay length maps thresholds to tissue domains

**Remember:** Decay length λ = √(D/k) turns steady morphogen gradients into c<sub>0</sub> e<sup>−x/λ</sup>, mapping thresholds to domains.

*True by definition.* Rank \#8160. MSC 92C15 (Developmental biology, pattern formation). arXiv q-bio.TO, q-bio.CB. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In Wolpert's French flag model, a morphogen secreted at x = 0 diffuses with diffusivity D and degrades at rate k, establishing a decay length λ = √(D/k) and triggering distinct cell fates across concentration thresholds θ<sub>1</sub> &gt; θ<sub>2</sub>.

**Problem.** At steady state on a half-line, the morphogen profile is c(x) = c<sub>0</sub> exp(−x/λ), so threshold positions satisfy x<sub>i</sub> = λ ln(c<sub>0</sub>/θ<sub>i</sub>) and the width x<sub>2</sub> − x<sub>1</sub> = λ ln(θ<sub>1</sub>/θ<sub>2</sub>) is completely independent of source amplitude c<sub>0</sub>.

**How the definition helps.** Combining D and k into λ nondimensionalizes D c″ − k c = 0 to a pure exponential, whose logarithm cancels c<sub>0</sub> when subtracting two boundary positions (our own). Achieving exact scale invariance across embryos of varying size L requires feedback regulation of λ with L (our own).

**Wikipedia:** [French flag model](https://en.wikipedia.org/wiki/French_flag_model). It says: “A morphogen is defined as a signaling molecule that acts directly on cells (not through serial induction) to produce specific cellular responses dependent on morphogen concentration. During early development, morphogen gradients generate different cell types in distinct spatial order.”

**Sources:**

- L. Wolpert, Positional information and the spatial pattern of cellular differentiation (1969)

### Spin-echo 180° pulses reverse dephasing to isolate true T<sub>2</sub>

**Remember:** Flipping spins by 180° at time τ reverses static frequency offsets, refocusing an echo at 2τ to measure true T<sub>2</sub>.

*True by definition.* Rank \#8213. MSC 92C55 (Biomedical imaging and signal processing), 81V55. arXiv physics.med-ph, physics.chem-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Hahn spin echo applies a 90° excitation pulse at t = 0 followed by a 180° refocusing pulse at t = τ, reversing the accumulated precession phase φ(τ) = Δω τ of every spin in a static inhomogeneous field.

**Problem.** At echo time TE = 2τ, all static field-inhomogeneity dephasing cancels identically, so echo amplitude decays purely as exp(−2τ/T<sub>2</sub>) and isolates intrinsic spin–spin relaxation T<sub>2</sub> from magnet imperfections.

**How the definition helps.** Inverting phase from +Δω τ to −Δω τ lets faster and slower spins continue evolving at their same static offsets Δω for another interval τ until (−Δω τ) + Δω τ = 0 simultaneously for all spins (our own). Irreversible molecular diffusion across gradients prevents full refocusing and enables diffusion-weighted MRI (our own).

**Wikipedia:** [Spin echo](https://en.wikipedia.org/wiki/Spin_echo). It says: “If the inversion pulse is applied after a period t of dephasing, the inhomogeneous evolution will rephase to form an echo at time 2t. In simple cases, the intensity of the echo relative to the initial signal is given by e–2t/T2 where T2 is the time constant for spin–spin relaxation.”

**Sources:**

- E. L. Hahn, Spin echoes (1950)

### Chemostat dilution rate pins steady growth and washout thresholds

**Remember:** Defining dilution rate D = F/V locks steady microbial growth μ(S\*) = D, making washout and exclusion immediate.

*True by definition.* Rank \#8289. MSC 92C70 (Microbiology), 92D25. arXiv q-bio.PE, math.DS. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In a well-mixed chemostat of volume V fed at flow rate F with nutrient concentration S<sub>in</sub>, the dilution rate D = F/V is the per-capita washout rate of both cells and medium.

**Problem.** A microbe persists in a chemostat if and only if μ(S<sub>in</sub>) &gt; D, locking steady-state substrate to S\* = μ<sup>−1</sup>(D) independently of feed S<sub>in</sub>; among competitors on one nutrient, only the species with the lowest break-even S\* survives.

**How the definition helps.** At positive biomass equilibrium, dX/dt = (μ(S) − D) X = 0 immediately forces μ(S\*) = D regardless of inflow concentration, and any second species with larger break-even concentration faces μ<sub>2</sub>(S<sub>1</sub>\*) &lt; D and washes out (our own). Proving global stability from all positive initial states uses a conserved mass combination S + X/Y (our own).

**Wikipedia:** [Chemostat](https://en.wikipedia.org/wiki/Chemostat). It says: “The rate of nutrient exchange is expressed as the dilution rate D. At steady state, the specific growth rate μ of the micro-organism is equal to the dilution rate D.”

**Sources:**

- H. L. Smith and P. Waltman, The Theory of the Chemostat (1995)

### Parallel L-system rewriting generates fractal plant branching

**Remember:** Rewriting every symbol in parallel generates fractal plant forms whose segment counts obey matrix powers.

*Makes the theorem clean to state or prove.* Rank \#8366. MSC 92C80 (Plant biology), 68Q42. arXiv q-bio.TO, cs.FL. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A deterministic context-free Lindenmayer system (D0L-system) consists of an alphabet, an initial axiom string, and production rules applied simultaneously to every symbol in the current string at each developmental step.

**Problem.** Because every symbol rewrites independently in parallel, the symbol-count vector after n steps evolves linearly as v<sub>n</sub> = M<sup>n</sup> v<sub>0</sub> via the production matrix M, fixing asymptotic plant growth rates and self-similar fractal dimension.

**How the definition helps.** Simultaneous replacement mirrors synchronous cell division and makes string length counts an exact linear recurrence governed by the Perron–Frobenius eigenvalue of M (our own). Modeling nutrient signaling or tropisms between neighboring shoots extends the grammar to context-sensitive or parametric L-systems (our own).

**Wikipedia:** [L-system](https://en.wikipedia.org/wiki/L-system). It says: “An L-system or Lindenmayer system is a parallel rewriting system and a type of formal grammar. Lindenmayer used L-systems to describe the behaviour of plant cells and to model the growth processes of plant development.”

**Sources:**

- A. Lindenmayer, Mathematical models for cellular interactions in development (1968)

### Starling pressure balance linearizes capillary fluid filtration

**Remember:** Combining hydrostatic and reflection-weighted oncotic drops makes capillary filtration linear in one force.

*True by definition.* Rank \#9387. MSC 92C30 (Physiology (general)), 92C35, 76Z05. arXiv q-bio.TO, physics.bio-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Starling equation models transcapillary water flux J<sub>v</sub> as proportional to net driving pressure (P<sub>c</sub> − P<sub>i</sub>) − σ(π<sub>c</sub> − π<sub>i</sub>), where P and π are hydrostatic and colloid oncotic pressures and σ ∈ \[0, 1\] is the Staverman reflection coefficient.

**Problem.** Net microvascular filtration reverses sign precisely where the hydrostatic drop P<sub>c</sub> − P<sub>i</sub> equals the reflection-weighted oncotic drop σ(π<sub>c</sub> − π<sub>i</sub>), unifying capillary filtration, reabsorption, and edema thresholds in one linear law.

**How the definition helps.** Combining mechanical pressure and chemical-potential osmotic pressure via irreversible thermodynamics yields a single effective driving force linear in both gradients (our own). Modern glycocalyx physiology refines π<sub>i</sub> to the subglycocalyx cleft concentration rather than bulk interstitial fluid (our own).

**Wikipedia:** [Starling equation](https://en.wikipedia.org/wiki/Starling_equation). It says: “The Starling principle holds that fluid movement across a semi-permeable blood vessel such as a capillary or small venule is determined by the hydrostatic pressures and colloid osmotic pressures (oncotic pressure) on either side of a semipermeable barrier that sieves the filtrate”

**Sources:**

- E. H. Starling, On the absorption of fluids from the connective tissue spaces (1896)

### Thiele modulus balances reaction against porous biocatalyst diffusion

**Remember:** Forming φ<sup>2</sup> = k L<sup>2</sup>/D<sub>eff</sub> collapses porous immobilized-enzyme efficiency to the exact factor η = (tanh φ)/φ.

*True by definition.* Rank \#9456. MSC 92C75 (Biotechnology), 92E20. arXiv physics.chem-ph, q-bio.QM. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a first-order reaction of rate constant k inside a porous biocatalyst slab of half-thickness L and effective diffusivity D<sub>eff</sub>, the Thiele modulus is the dimensionless ratio φ = L √(k / D<sub>eff</sub>).

**Problem.** The catalyst effectiveness factor η (actual reaction rate divided by the rate without diffusion limits) equals exactly η = (tanh φ)/φ, approaching 1 for φ ≪ 1 and decaying as 1/φ under strong diffusion limitation.

**How the definition helps.** Nondimensionalizing D<sub>eff</sub> c″ − k c = 0 by L produces c″ − φ<sup>2</sup> c = 0, whose hyperbolic cosine solution integrates across the slab in one line to (tanh φ)/φ (our own). Nonlinear Michaelis–Menten kinetics in pellets require numerical shooting or asymptotic high-φ approximations (our own).

**Wikipedia:** [Thiele modulus](https://en.wikipedia.org/wiki/Thiele_modulus). It says: “The Thiele Modulus was developed to describe the relationship between diffusion and reaction rates in porous catalyst pellets with no mass transfer limitations. This value is generally used to measure the effectiveness factor of pellets.”

**Sources:**

- E. W. Thiele, Relation between catalytic activity and size of particle (1939)

### Impermeant charges force Donnan ion-product equality

**Remember:** Trapping impermeant charge on one side forces mobile-ion product equality \[K⁺\]<sub>in</sub>\[Cl⁻\]<sub>in</sub> = \[K⁺\]<sub>out</sub>\[Cl⁻\]<sub>out</sub>.

*True by definition.* Rank \#10118. MSC 92C05 (Biophysics), 92C30. arXiv physics.bio-ph, q-bio.CB. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In Gibbs–Donnan equilibrium, a semipermeable membrane traps impermeant charged macromolecules on one side while small monovalent cations and anions equilibrate subject to bulk electroneutrality on each side.

**Problem.** At equilibrium, mobile ion concentrations satisfy the Donnan product law \[K⁺\]<sub>in</sub>\[Cl⁻\]<sub>in</sub> = \[K⁺\]<sub>out</sub>\[Cl⁻\]<sub>out</sub>, creating a nonzero transmembrane Donnan voltage and strictly higher total ion concentration (osmotic pressure) on the macromolecule side.

**How the definition helps.** Equating each mobile ion's Nernst potential eliminates the unknown membrane voltage in one step to give the product law, and AM–GM with electroneutrality immediately forces \[K⁺\]<sub>in</sub> + \[Cl⁻\]<sub>in</sub> &gt; \[K⁺\]<sub>out</sub> + \[Cl⁻\]<sub>out</sub> (our own). Real cells counter this osmotic swelling via active Na⁺/K⁺ pumping (our own).

**Wikipedia:** [Gibbs–Donnan effect](https://en.wikipedia.org/wiki/Gibbs%E2%80%93Donnan_effect). It says: “The Gibbs–Donnan effect (also known as the Donnan's effect, Donnan law, Donnan equilibrium, or Gibbs–Donnan equilibrium) is a name for the behaviour of charged particles near a semi-permeable membrane that sometimes fail to distribute evenly across the two sides of the membrane.”

**Sources:**

- F. G. Donnan, Theorie der Membrangleichgewichte und Membranpotentiale (1911)

### Specificity constant k<sub>cat</sub>/K<sub>M</sub> ranks enzyme substrate preference

**Remember:** Dividing k<sub>cat</sub> by K<sub>M</sub> cancels free enzyme, fixing competing substrate rates in exact ratio (k<sub>cat</sub>/K<sub>M</sub>)<sub>i</sub>\[S<sub>i</sub>\].

*True by definition.* Rank \#10193. MSC 92C45 (Kinetics in biochemical problems (pharmacokinetics, enzyme kinetics, etc.)), 92C40. arXiv q-bio.BM, physics.bio-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a Michaelis–Menten enzyme with turnover number k<sub>cat</sub> and Michaelis constant K<sub>M</sub> = (k<sub>r</sub> + k<sub>cat</sub>)/k<sub>f</sub>, the specificity constant (catalytic efficiency) is the apparent second-order rate constant k<sub>cat</sub> / K<sub>M</sub>.

**Problem.** When two substrates S<sub>1</sub> and S<sub>2</sub> compete simultaneously for the same enzyme at any concentrations, their exact ratio of reaction rates equals \[(k<sub>cat</sub>/K<sub>M</sub>)<sub>1</sub> \[S<sub>1</sub>\]\] / \[(k<sub>cat</sub>/K<sub>M</sub>)<sub>2</sub> \[S<sub>2</sub>\]\], and k<sub>cat</sub>/K<sub>M</sub> is strictly bounded above by the diffusive encounter rate k<sub>f</sub>.

**How the definition helps.** Writing each rate as (k<sub>cat</sub>/K<sub>M</sub>)<sub>i</sub> \[E\]<sub>free</sub> \[S<sub>i</sub>\] makes the unknown free-enzyme concentration \[E\]<sub>free</sub> cancel identically in the ratio even under saturation, while K<sub>M</sub> = (k<sub>r</sub> + k<sub>cat</sub>)/k<sub>f</sub> &gt; k<sub>cat</sub>/k<sub>f</sub> gives k<sub>cat</sub>/K<sub>M</sub> ≤ k<sub>f</sub> in one line (our own). Reaching this diffusion limit defines catalytically perfect enzymes (our own).

**Wikipedia:** [Specificity constant](https://en.wikipedia.org/wiki/Specificity_constant). It says: “In the field of biochemistry, the specificity constant (also called kinetic efficiency or kcat/KM), is a measure of how efficiently an enzyme converts substrates into products. A comparison of specificity constants can also be used as a measure of the preference of an enzyme for different substrates”

**Sources:**

- A. Fersht, Structure and Mechanism in Protein Science (1999)

### Gradient-biased tumble rates turn random walks into drift

**Remember:** Biasing Poisson tumble rates by temporal concentration change turns 1D random runs into drift along ∇c.

*True by definition.* Rank \#10274. MSC 92C17 (Cell movement (chemotaxis, etc.)), 92C70. arXiv physics.bio-ph, q-bio.CB. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In run-and-tumble chemotaxis, a bacterium swims straight at speed v and randomly reorients at a Poisson tumbling rate λ that decreases when temporal concentration change dc/dt along its path is positive.

**Problem.** In a weak chemical gradient, linearizing the direction-dependent tumble rate yields a macroscopic drift-diffusion PDE whose chemotactic drift velocity is proportional to the spatial gradient ∇c without spatial sensing across the cell body.

**How the definition helps.** Writing left- and right-moving population densities with rates λ<sub>0</sub> ∓ δλ and taking the diffusive telegraph limit cancels symmetric runs and leaves net flux proportional to v<sup>2</sup> δλ / λ<sub>0</sub> (our own). Accounting for receptor adaptation memory kernels requires integrating over past ligand trajectories (our own).

**Wikipedia:** [Run-and-tumble motion](https://en.wikipedia.org/wiki/Run-and-tumble_motion). It says: “It consists of an alternating sequence of "runs" and "tumbles": during a run, the agent propels itself in a fixed (or slowly varying) direction, and during a tumble, it remains stationary while it reorients itself in preparation for the next run.”

**Sources:**

- H. C. Berg, Random Walks in Biology (1993)

### Water potential unifies osmotic and pressure gradients in plants

**Remember:** Summing solute, pressure, matrix, and gravity terms into ψ makes passive plant water flow follow −∇ψ.

*True by definition.* Rank \#10334. MSC 92C80 (Plant biology), 92C05. arXiv physics.bio-ph, q-bio.TO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Water potential ψ is the chemical potential of water relative to pure reference water divided by its partial molar volume, decomposed additively as ψ = ψ<sub>s</sub> + ψ<sub>p</sub> + ψ<sub>m</sub> + ψ<sub>g</sub> (solute, pressure, matrix, and gravitational components).

**Problem.** Passive water movement across membranes, cells, xylem, and soil proceeds spontaneously strictly from higher to lower ψ, and cell plasmolysis occurs precisely when turgor pressure ψ<sub>p</sub> drops to zero so ψ = ψ<sub>s</sub>.

**How the definition helps.** Putting osmotic concentration, hydrostatic turgor, capillary tension, and elevation into common pressure units lets all competing physical forces add algebraically into one scalar potential whose gradient sets flow direction (our own). Explaining how tall trees sustain strongly negative xylem tensions without cavitation requires cohesion–tension mechanics (our own).

**Wikipedia:** [Water potential](https://en.wikipedia.org/wiki/Water_potential). It says: “Water potential is the potential energy of water per unit volume relative to pure water in reference conditions. If the flow is not restricted, water will move from an area of higher water potential to an area that is lower potential.”

**Sources:**

- P. S. Nobel, Physicochemical and Environmental Plant Physiology (2009)

### Exponentially slowing growth yields Gompertz tumor curves

**Remember:** Exponentially decaying specific growth r<sub>0</sub> e<sup>−αt</sup> linearizes ln(K/N) and pins tumor inflection at K/e.

*True by definition.* Rank \#11010. MSC 92C32 (Pathology, pathophysiology), 92D25. arXiv q-bio.TO, math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Gompertz growth law models tumor size N(t) by dN/dt = r(t) N with exponentially decaying specific growth rate dr/dt = −α r, equivalently dN/dt = α N ln(K/N) for carrying capacity K.

**Problem.** Every Gompertz tumor trajectory integrates in closed form to N(t) = K exp(−b e<sup>−αt</sup>), whose maximum absolute growth rate occurs asymmetrically at N = K/e ≈ 0.368 K rather than K/2.

**How the definition helps.** Substituting u = ln(K/N) transforms the nonlinear ODE into the linear exponential decay du/dt = −α u, and setting d<sup>2N</sup>/dt<sup>2</sup> = 0 gives ln(K/N) = 1 immediately (our own). This asymmetric early peak motivates Norton–Simon dose-dense chemotherapy scheduling (our own).

**Wikipedia:** [Gompertz function](https://en.wikipedia.org/wiki/Gompertz_function). It says: “It is a sigmoid function which describes growth as being slowest at the start and end of a given time period. The right-side or future value asymptote of the function is approached much more gradually by the curve than the left-side or lower valued asymptote.”

**Sources:**

- A. K. Laird, Dynamics of tumor growth (1964)

### Diffusion-limited electrode current decays strictly as t<sup>−1/2</sup>

**Remember:** Zero surface concentration after a potential step solves 1D Fick diffusion in self-similar form, scaling i ∝ c<sub>0</sub> t<sup>−1/2</sup>.

*True by definition.* Rank \#11059. MSC 92C47 (Biosensors (not for medical applications)), 92E20. arXiv physics.chem-ph, physics.app-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In chronoamperometric biosensing, a diffusion-controlled planar electrode imposes a sudden potential step that drives analyte concentration to zero at the surface x = 0 while bulk concentration remains c<sub>0</sub>.

**Problem.** The resulting amperometric current obeys the Cottrell equation i(t) = n F A c<sub>0</sub> √(D / (π t)), so plotting i against t<sup>−1/2</sup> yields a straight line through the origin whose slope measures analyte concentration c<sub>0</sub>.

**How the definition helps.** Combining 1D Fick diffusion with the absorbing boundary c(0, t) = 0 admits the self-similar error-function profile c(x, t) = c<sub>0</sub> erf(x / √(4Dt)), whose surface flux ∂c/∂x\|<sub>x=0</sub> immediately gives t<sup>−1/2</sup> scaling (our own). Deviations from linearity diagnose finite reaction kinetics or convective mixing (our own).

**Wikipedia:** [Cottrell equation](https://en.wikipedia.org/wiki/Cottrell_equation). It says: “For a simple redox event, such as the ferrocene/ferrocenium couple, the current measured depends on the rate at which the analyte diffuses to the electrode. That is, the current is said to be "diffusion controlled".”

**Sources:**

- F. G. Cottrell, Der Reststrom bei galvanischer Polarisation, betrachtet als ein Diffusionsproblem (1903)

### Dose-equivalence isoboles define zero-interaction drug additivity

**Remember:** Normalizing doses by single-agent equivalents makes non-interacting drug pairs satisfy d<sub>1</sub>/D<sub>1</sub> + d<sub>2</sub>/D<sub>2</sub> = 1.

*True by definition.* Rank \#11117. MSC 92C50 (Medical applications (general)), 92C45. arXiv q-bio.QM, q-bio.TO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Under Loewe additivity, doses (d<sub>1</sub>, d<sub>2</sub>) achieving effect e are normalized by the single-drug doses (D<sub>1</sub>, D<sub>2</sub>) achieving the same effect e alone, defining the combination index CI = d<sub>1</sub>/D<sub>1</sub> + d<sub>2</sub>/D<sub>2</sub>.

**Problem.** A drug combined with itself is identically additive (CI = 1) along linear isoboles, so CI &lt; 1 certifies concave-up synergy and CI &gt; 1 certifies antagonism across monotone dose–response curves.

**How the definition helps.** Measuring each drug in units of its own potency D<sub>i</sub>(e) ensures sham self-combinations automatically satisfy d<sub>1</sub>/D<sub>1</sub> + d<sub>2</sub>/D<sub>1</sub> = 1, eliminating false synergy artifacts that arise under multiplicative Bliss models for steep Hill curves (our own). Non-monotonic or unequal maximal-efficacy curves require generalized response-surface definitions (our own).

**Wikipedia:** [Loewe additivity](https://en.wikipedia.org/wiki/Loewe_additivity). It says: “Let d1 and d2 be doses of compounds 1 and 2 producing in combination an effect e. We denote by De1 and De2 the doses of compounds 1 and 2 required to produce effect e alone”

**Sources:**

- S. Loewe, The problem of synergism and antagonism of combined drugs (1953)

### Interfacial adhesion energy predicts embryonic cell sorting

**Remember:** Assigning interfacial tension γ<sub>AB</sub> to cell contacts turns embryonic cell sorting into energy minimization.

*True by definition.* Rank \#11686. MSC 92C15 (Developmental biology, pattern formation), 92C37. arXiv q-bio.TO, physics.bio-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Steinberg's differential adhesion hypothesis assigns each cell–cell contact type a work of adhesion W<sub>ij</sub>, defining the effective tissue interfacial tension γ<sub>AB</sub> = (W<sub>AA</sub> + W<sub>BB</sub>)/2 − W<sub>AB</sub> as in immiscible liquids.

**Problem.** Mixed mobile cells segregate whenever γ<sub>AB</sub> &gt; 0, and tissue A completely engulfs tissue B whenever the surface tensions with medium satisfy γ<sub>BM</sub> &gt; γ<sub>AM</sub> + γ<sub>AB</sub>.

**How the definition helps.** Casting total cell-adhesion free energy as a sum of interfacial areas weighted by γ<sub>ij</sub> reduces morphogenesis to Young's wetting inequality for liquid droplets (our own). Measuring tissue surface tensions experimentally requires parallel-plate compression tensiometry (our own).

**Wikipedia:** [Differential adhesion hypothesis](https://en.wikipedia.org/wiki/Differential_adhesion_hypothesis). It says: “In DAH tissues are treated as liquids consisting of mobile cells whose varying degrees of surface adhesion cause them to reorganize spontaneously to minimize their interfacial free energy.”

**Sources:**

- M. S. Steinberg, Reconstruction of tissues by dissociated cells (1963)

### Cell-free plasma layers lower microvascular blood viscosity

**Remember:** Splitting capillary flow into a cell core and plasma annulus proves apparent blood viscosity falls in tiny vessels.

*True by definition.* Rank \#11728. MSC 92C35 (Physiological flow), 76Z05. arXiv physics.bio-ph, physics.flu-dyn. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The two-phase core–annulus model of microvascular blood flow places a concentrated erythrocyte core of viscosity μ<sub>c</sub> inside radius r<sub>c</sub> = R − δ surrounded by a cell-free plasma sleeve of thickness δ and lower viscosity μ<sub>p</sub> &lt; μ<sub>c</sub>.

**Problem.** Because the low-viscosity annulus occupies the high-shear near-wall zone, the effective Poiseuille viscosity μ<sub>app</sub> = μ<sub>p</sub> / \[1 − (1 − μ<sub>p</sub>/μ<sub>c</sub>)(1 − δ/R)<sup>4</sup>\] decreases monotonically as vessel radius R approaches the micrometer scale.

**How the definition helps.** Integrating axisymmetric Stokes shear stress piecewise across the core and annulus yields a fourth-power wall weighting that magnifies the lubricating effect of the plasma sleeve as δ/R grows (our own). Predicting the sleeve thickness δ from red-blood-cell deformability requires coupled fluid–structure simulation (our own).

**Wikipedia:** [Fåhræus–Lindqvist effect](https://en.wikipedia.org/wiki/F%C3%A5hr%C3%A6us%E2%80%93Lindqvist_effect). It says: “In particular there is a decrease in viscosity as the vessel diameter decreases, but only at small diameters of 10–300 micrometers (mainly capillaries). This is because erythrocytes move to the centre of the vessel, leaving only plasma near the wall of the vessel.”

**Sources:**

- R. Fåhræus and T. Lindqvist, The viscosity of the blood in narrow capillary tubes (1931)

### Steady stoichiometry Sv = 0 makes metabolism linear

**Remember:** Setting steady mass balance Sv = 0 restricts metabolic fluxes to a convex cone, turning optimal growth into an LP.

*True by definition.* Rank \#12335. MSC 92C42 (Systems biology, networks), 92E20. arXiv q-bio.MN. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In flux balance analysis, a metabolic network with stoichiometric matrix S and reaction flux vector v obeys the steady-state mass balance Sv = 0 subject to capacity bounds l ≤ v ≤ u.

**Problem.** Maximizing any linear cellular objective c·v (such as biomass production) over steady-state fluxes is a linear program that needs no kinetic rate constants.

**How the definition helps.** Replacing nonlinear enzyme kinetics by exact steady-state conservation Sv = 0 turns the feasible flux space into a convex polytope (our own). Linear optimization over this polytope scales to genome-wide networks, though it predicts feasible fluxes rather than transient concentrations (our own).

**Wikipedia:** [Flux balance analysis](https://en.wikipedia.org/wiki/Flux_balance_analysis). It says: “a mathematical method for simulating the metabolism of cells or entire unicellular organisms, such as E. coli or yeast, using genome-scale reconstructions of metabolic networks.”

**Sources:**

- A. Varma and B. Ø. Palsson, Metabolic flux balancing: basic concepts, scientific and practical use (1994)

### Nested base pairs enable dynamic-programming RNA folding

**Remember:** Forbidding crossing base pairs splits any RNA interval cleanly at paired positions, yielding O(n³) optimal folding.

*Rules out counterexamples.* Rank \#12975. MSC 92C40 (Biochemistry, molecular biology), 92D20. arXiv q-bio.BM, q-bio.QM. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A pseudoknot-free RNA secondary structure is a matching of complementary bases along a sequence such that no two pairs (i, j) and (k, l) interleave as i &lt; k &lt; j &lt; l.

**Problem.** The maximum number of base pairs (or minimum additive free energy) over all pseudoknot-free structures of length n is computed exactly in O(n³) time by Nussinov's interval recurrence.

**How the definition helps.** Excluding crossing pairs guarantees that if nucleotide i pairs with k ∈ (i, j\], the structure decomposes into two completely independent subintervals (i, k) and (k, j\] (our own). Without this non-crossing condition, optimal folding with general pseudoknots becomes NP-hard (our own).

**Wikipedia:** [Nussinov algorithm](https://en.wikipedia.org/wiki/Nussinov_algorithm). It says: “a nucleic acid structure prediction algorithm used in computational biology to predict the folding of an RNA molecule that makes use of dynamic programming principles.”

**Sources:**

- R. Nussinov, G. Pieczenik, J. R. Griggs and D. J. Kleitman, Algorithms for loop matchings (1978)

### Clearance makes total drug exposure geometry-free

**Remember:** Defining clearance as elimination rate over plasma concentration gives AUC = Dose/CL for any tissue layout.

*True by definition.* Rank \#13421. MSC 92C45 (Kinetics in biochemical problems (pharmacokinetics, enzyme kinetics, etc.)). arXiv q-bio.TO, q-bio.QM. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Drug clearance CL is the elimination rate divided by plasma concentration C(t), so instantaneous removal is CL·C(t). Area under the curve is AUC = ∫<sub>0</sub><sup>∞</sup> C(t) dt.

**Problem.** For a drug eliminated linearly at constant clearance CL after an intravenous bolus Dose, total plasma exposure obeys AUC = Dose / CL regardless of multi-compartment tissue distribution.

**How the definition helps.** Integrating total elimination rate CL·C(t) from 0 to ∞ must equal the entire administered Dose, giving CL·AUC = Dose in one line (our own). Internal reversible transfers between organs cancel out of the global integral, avoiding multi-exponential compartment fits (our own).

**Wikipedia:** [Clearance (pharmacology)](https://en.wikipedia.org/wiki/Clearance_%28pharmacology%29). It says: “the rate of elimination of a substance divided by its concentration.”

**Sources:**

- M. Rowland and T. N. Tozer, Clinical Pharmacokinetics and Pharmacodynamics (2011)

### Relative fitness isolates selection

**Remember:** Dividing fitness by its mean splits trait change into fitness–trait covariance plus within-family transmission.

*True by definition.* Rank \#3271. MSC 92D15 (Problems related to evolution). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Assign each descendant to one ancestor, and assume at least one descendant exists. An ancestor’s relative fitness is its descendant count divided by the mean count per ancestor, so relative fitnesses average to one (our own).

**Problem.** The change in mean trait equals the covariance of relative fitness with ancestral trait, plus the average of relative fitness times the change from each ancestor’s trait to its descendants’ mean trait. Both averages weight ancestors equally, and childless ancestors add zero.

**How the definition helps.** Because relative fitness has mean one, the fitness-weighted ancestral mean differs from the plain mean by exactly the covariance (our own). Adding and subtracting this weighted mean splits the change into that covariance and the change within families (our own). Predicting either term still needs a model of reproduction and transmission (our own).

**Wikipedia:** [Price equation](https://en.wikipedia.org/wiki/Price_equation). It says: “The equation uses a covariance between a characteristic and fitness, to give a mathematical description of evolution and natural selection.”

**Sources:**

- [George R. Price, Selection and Covariance (1970).](https://doi.org/10.1038/227520a0)

### Neutral fixation cancels population size in molecular clocks

**Remember:** Neutral symmetry gives any mutant fixation chance 1/(2N), canceling 2N so substitution rate equals mutation rate μ.

*True by definition.* Rank \#3943. MSC 92D15 (Problems related to evolution), 92D10. arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A mutant allele is selectively neutral if all 2N gene copies in a diploid population have identical fitness distributions. The substitution rate K is the long-term rate at which new mutations reach fixation.

**Problem.** In a diploid population of size N with neutral mutation rate μ per copy per generation, the substitution rate is K = μ, completely independent of N.

**How the definition helps.** By symmetry among the 2N identically fit gene copies, any single new neutral mutant eventually becomes the ancestor of the whole population with probability exactly 1/(2N) (our own). Multiplying the 2Nμ new mutants per generation by 1/(2N) cancels N identically, explaining a constant molecular clock (our own).

**Wikipedia:** [Neutral theory of molecular evolution](https://en.wikipedia.org/wiki/Neutral_theory_of_molecular_evolution). It says: “holds that most of the genetic variation within and between species is due to random genetic drift of mutant alleles that are selectively neutral.”

**Sources:**

- Motoo Kimura, Evolutionary rate at the molecular level (1968)

### Relatedness r reduces kin selection to rB &gt; C

**Remember:** Defining relatedness r as regression of recipient on actor genotype turns inclusive-fitness selection into rB &gt; C.

*True by definition.* Rank \#6507. MSC 92D15 (Problems related to evolution). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Hamilton's genetic relatedness r is the linear regression slope Cov(G<sub>recipient</sub>, G<sub>actor</sub>) / Var(G<sub>actor</sub>) between social partners' breeding values for an altruistic trait.

**Problem.** When an altruistic act changes the actor's fitness by −C and the recipient's fitness by +B additively, natural selection favors the allele if and only if rB &gt; C.

**How the definition helps.** Substituting w = w<sub>0</sub> − C G<sub>actor</sub> + B G<sub>recipient</sub> into the Price selection term Cov(w, G<sub>actor</sub>) yields −C Var(G<sub>actor</sub>) + B Cov(G<sub>recipient</sub>, G<sub>actor</sub>) (our own). Dividing by Var(G<sub>actor</sub>) turns Cov(w, G<sub>actor</sub>) &gt; 0 into rB − C &gt; 0 immediately (our own).

**Wikipedia:** [Kin selection](https://en.wikipedia.org/wiki/Kin_selection). It says: “combines the number of offspring produced with the number an individual can ensure the production of by supporting others (weighted by the relatedness between individuals).”

**Sources:**

- W. D. Hamilton, The genetical evolution of social behaviour (1964)

### Fixation index F<sub>ST</sub> proves the Wahlund deficit

**Remember:** Defining F<sub>ST</sub> = (H<sub>T</sub> − H<sub>S</sub>)/H<sub>T</sub> equals Var(p)/\[p̄(1 − p̄)\], proving subdivision never increases heterozygosity.

*True by definition.* Rank \#7483. MSC 92D10 (Genetics and epigenetics). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a subdivided population with average subpopulation expected heterozygosity H<sub>S</sub> and pooled Hardy–Weinberg heterozygosity H<sub>T</sub> = 2p̄(1 − p̄), Wright's fixation index is F<sub>ST</sub> = (H<sub>T</sub> − H<sub>S</sub>)/H<sub>T</sub>.

**Problem.** Subdividing a randomly mating population into demes with allele frequencies p<sub>i</sub> reduces overall heterozygosity by 2 Var(p<sub>i</sub>), so F<sub>ST</sub> = Var(p<sub>i</sub>)/\[p̄(1 − p̄)\] ≥ 0 with equality iff all demes share the same allele frequency.

**How the definition helps.** Expanding H<sub>T</sub> − H<sub>S</sub> = 2p̄(1 − p̄) − E\[2p<sub>i</sub>(1 − p<sub>i</sub>)\] = 2(E\[p<sub>i</sub>²\] − p̄²) expresses the heterozygosity deficit directly as twice the allele-frequency variance (our own). Nonnegativity of variance then proves the Wahlund effect in a single line (our own).

**Wikipedia:** [Fixation index](https://en.wikipedia.org/wiki/Fixation_index). It says: “a measure of population differentiation due to genetic structure.”

**Sources:**

- Sewall Wright, The genetical structure of populations (1951)
- Sten Wahlund, Zusammensetzung von Populationen und Korrelationserscheinungen vom Standpunkt der Vererbungslehre aus betrachtet (1928)

### Prefix scores make global sequence alignment quadratic

**Remember:** Storing best alignment score F(i, j) on prefixes of lengths i, j cuts exponential search to an O(mn) recurrence.

*True by definition.* Rank \#7566. MSC 92D20 (Protein sequences, DNA sequences). arXiv q-bio.GN, q-bio.QM. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For sequences x\[1..m\] and y\[1..n\] with additive match/mismatch scores and gap penalty d, the Needleman–Wunsch table stores F(i, j), the optimal global alignment score of prefixes x\[1..i\] and y\[1..j\].

**Problem.** The table satisfies F(i, j) = max{F(i−1, j−1) + s(x<sub>i</sub>, y<sub>j</sub>), F(i−1, j) − d, F(i, j−1) − d}, finding the globally optimal alignment in O(mn) time.

**How the definition helps.** Because the final column of any prefix alignment can only match (x<sub>i</sub>, y<sub>j</sub>) or gap one of them, additive scoring gives optimal substructure on shorter prefixes (our own). Caching each prefix score once collapses exponentially many alignments into an m × n grid (our own).

**Wikipedia:** [Needleman–Wunsch algorithm](https://en.wikipedia.org/wiki/Needleman%E2%80%93Wunsch_algorithm). It says: “essentially divides a large problem (e.g. the full sequence) into a series of smaller problems, and it uses the solutions to the smaller problems to find an optimal solution to the larger problem.”

**Sources:**

- S. B. Needleman and C. D. Wunsch, A general method applicable to the search for similarities in the amino acid sequence of two proteins (1970)

### Reproductive value gives exact growth

**Remember:** Weighting age counts by the left eigenvector wA = λw makes total reproductive value grow by exactly λ every step.

*True by definition.* Rank \#8437. MSC 92D25 (Population dynamics (general)). arXiv q-bio.PE, math.DS. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** An age projection matrix A sends the vector of age counts at one step to the vector at the next step. Its reproductive values are the entries of a positive left eigenvector w for its dominant eigenvalue λ, so wA = λw (our own). The weighted total adds each age count times its reproductive value.

**Problem.** For a primitive age projection matrix, the weighted total grows by its dominant eigenvalue every step, from any starting age distribution. Primitive means that some power of the matrix has strictly positive entries.

**How the definition helps.** Since wA = λw, one step multiplies the weighted total by exactly λ, from any starting age counts (our own). The Perron–Frobenius theorem supplies the positive w for a primitive matrix, and the age model ties it to discounted future offspring (our own). The plain head count’s growth factor generally approaches λ only in the limit (our own).

**Wikipedia:** [Reproductive value (population genetics)](https://en.wikipedia.org/wiki/Reproductive_value_%28population_genetics%29). It says: “he proposed that future offspring be discounted at the rate of growth of the population”

**Sources:**

- [Ronald A. Fisher, The Genetical Theory of Natural Selection (1930).](https://doi.org/10.5962/bhl.title.27468)
- [P. H. Leslie, On the use of matrices in certain population mathematics (1945).](https://doi.org/10.1093/biomet/33.3.183)

### Effective size N<sub>e</sub> maps real drift to Wright–Fisher

**Remember:** Matching real drift to a Wright–Fisher size N<sub>e</sub> transfers neutral laws and gives the harmonic-mean bottleneck rule.

*Makes the theorem clean to state or prove.* Rank \#10380. MSC 92D10 (Genetics and epigenetics). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The effective population size N<sub>e</sub> of a real population is the size of an idealized Wright–Fisher population that undergoes the same one-generation rate of genetic drift (or heterozygosity loss 1/(2N<sub>e</sub>)).

**Problem.** When census population size fluctuates over T generations as N<sub>1</sub>, …, N<sub>T</sub>, the long-term effective size equals their harmonic mean T / ∑(1/N<sub>t</sub>), so bottlenecks dominate drift.

**How the definition helps.** Defining N<sub>e</sub> through the per-generation retention factor (1 − 1/(2N<sub>e</sub>)) equates T-step heterozygosity survival ∏(1 − 1/(2N<sub>t</sub>)) to (1 − 1/(2N<sub>e</sub>))<sup>T</sup> (our own). Taking first-order logarithms immediately gives 1/N<sub>e</sub> ≈ (1/T) ∑(1/N<sub>t</sub>), showing why small-N generations dominate (our own).

**Wikipedia:** [Effective population size](https://en.wikipedia.org/wiki/Effective_population_size). It says: “the size of an idealised population that would experience the same rate of genetic drift as the real population.”

**Sources:**

- Sewall Wright, Evolution in Mendelian populations (1931)

### Discounted maternity fixes intrinsic growth uniquely

**Remember:** Discounting maternity ℓ(a)b(a) by λ<sup>−a</sup> makes ∑ λ<sup>−a</sup>ℓ(a)b(a) strictly monotone, fixing a unique growth rate λ.

*True by definition.* Rank \#10430. MSC 92D25 (Population dynamics (general)). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an age-structured population with survival ℓ(a) to age a and fertility b(a) at age a, the Euler–Lotka function is ψ(λ) = ∑<sub>a=1</sub><sup>ω</sup> λ<sup>−a</sup> ℓ(a) b(a).

**Problem.** Whenever total lifetime fertility is positive, ψ(λ) = 1 has a unique positive real root λ, which equals the asymptotic population growth factor and exceeds 1 iff net reproductive rate R<sub>0</sub> = ∑ ℓ(a)b(a) &gt; 1.

**How the definition helps.** Because every term λ<sup>−a</sup> ℓ(a) b(a) is strictly decreasing in λ &gt; 0, ψ drops continuously from ∞ to 0 and crosses 1 exactly once (our own). Evaluating ψ(1) = R<sub>0</sub> immediately links population growth (λ &gt; 1) to replacement (R<sub>0</sub> &gt; 1), while renewal theory proves convergence to λ (our own).

**Wikipedia:** [Euler–Lotka equation](https://en.wikipedia.org/wiki/Euler%E2%80%93Lotka_equation). It says: “where λ is the discrete growth rate, ℓ(a) is the fraction of individuals surviving to age a and b(a) is the number of offspring born to an individual of age a during the time step.”

**Sources:**

- Alfred J. Lotka, Relation between birth rates and death rates (1907)

### Effective reproduction locates infection peaks

**Remember:** Setting R = βS/γ factors SIR growth as I' = γI(R − 1), locating the unique infection peak exactly when R = 1.

*True by definition.* Rank \#10494. MSC 92D30 (Epidemiology). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The closed SIR model is S′ = −βSI, I′ = βSI − γI, where S and I count susceptible and infected people and β, γ &gt; 0 are constants. Its effective reproduction number is R = βS/γ, the transmission rate per infected person divided by the recovery rate.

**Problem.** If I starts positive and R starts above one, I has a unique peak when R reaches one.

**How the definition helps.** Since I′ = γI(R − 1), infections grow exactly while R &gt; 1 (our own). S only decreases, so R falls through one at most once, and I′ changes sign there from positive to negative (our own). While R ≥ 1, I stays above its positive start, so S decreases at least at the fixed rate γI(0) and reaches γ/β in finite time (our own).

**Paper or page:** [The SIR model of an epidemic](https://arxiv.org/abs/2104.12029). It says: “The peak infection takes place when the effective reproduction number r₀ S = 1.”

**Sources:**

- [The SIR model of an epidemic](https://arxiv.org/abs/2104.12029)

### Linkage excess decays geometrically

**Remember:** Subtracting the independent product pq from joint haplotype share gives D, decaying cleanly as (1 − c)D per step.

*True by definition.* Rank \#11773. MSC 92D10 (Genetics and epigenetics). arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Linkage disequilibrium D is the frequency of chromosomes carrying both chosen variants at two positions, minus the product of the two variants’ separate frequencies. It measures the excess over independent pairing.

**Problem.** In a deterministic random-mating model with no selection, mutation or migration, D becomes (1 − c)D each generation. Here c is the fixed fraction of reproductive cells in which recombination separates the two positions.

**How the definition helps.** Let p and q be the two variants' frequencies and J the frequency of chromosomes carrying both. Each generation, recombinant chromosomes carry both variants with the independent frequency pq, and the others keep the joint frequency J (our own). So J′ = (1 − c)J + cpq while p and q stay fixed, and subtracting pq gives D′ = (1 − c)D (our own).

**Wikipedia:** [Linkage disequilibrium](https://en.wikipedia.org/wiki/Linkage_disequilibrium). It says: “recombination is expected to decrease the value of D in each generation by a factor (1 - c)”

**Sources:** none listed.

### Log populations preserve volume

**Remember:** Log population sizes make self-term-free Lotka–Volterra flows divergence-free, preserving volume in log space.

*True by definition.* Rank \#11807. MSC 92D25 (Population dynamics (general)). arXiv math.DS, q-bio.PE. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In a Lotka–Volterra system, each species' per capita growth rate is a constant plus multiples of the species' sizes. Assume that no growth rate has a term in its own species' size. The log coordinates of the system are the logarithms of the population sizes.

**Problem.** The flow preserves ordinary volume in log coordinates wherever the solutions exist and stay positive.

**How the definition helps.** The velocity of each log coordinate is that species' per capita growth rate, which does not depend on the coordinate itself (our own). So the divergence is zero, and Liouville's theorem gives preservation of volume in log coordinates (our own). In population coordinates, the same volume weights each region by the reciprocal product of the population sizes (our own).

**Paper or page:** [On a quadratic Poisson algebra and integrable Lotka-Volterra systems with solutions in terms of Lambert's W function](https://arxiv.org/abs/2408.14720v2). It says: “with aᵢᵢ = 0 are measure preserving with density M = (∏ᵢ₌₁ⁿ xᵢ)⁻¹.”

**Sources:**

- [Peter H. van der Kamp, D. I. McLaren and G. R. W. Quispel, On a quadratic Poisson algebra and integrable Lotka-Volterra systems with solutions in terms of Lambert's W function (2024).](https://arxiv.org/abs/2408.14720v2)

### Minimal resource level R\* selects the sole winner

**Remember:** Defining R\* as the zero-growth resource level proves the lowest-R\* species starves every single-resource rival.

*True by definition.* Rank \#12511. MSC 92D25 (Population dynamics (general)), 92D40. arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a consumer–resource model where species i has increasing per-capita growth g<sub>i</sub>(R) − m<sub>i</sub> on a single limiting resource R, Tilman's R\*<sub>i</sub> is the unique resource level satisfying g<sub>i</sub>(R\*<sub>i</sub>) = m<sub>i</sub>.

**Problem.** When multiple species compete solely for one well-mixed limiting resource, the species with the strictly smallest R\*<sub>i</sub> drives R down to R\*<sub>i</sub> and competitively excludes all others.

**How the definition helps.** Because g<sub>i</sub> is increasing, any species j with R\*<sub>j</sub> &gt; R\*<sub>i</sub> has negative growth whenever R ≤ R\*<sub>i</sub> (our own). Once the lowest-R\* species holds the resource at or below its own equilibrium, every rival declines to extinction; global convergence needs a chemostat Lyapunov check (our own).

**Wikipedia:** [R\* rule (ecology)](https://en.wikipedia.org/wiki/R%2A_rule_%28ecology%29). It says: “predicts that if multiple species are competing for a single limiting resource, then whichever species can survive at the lowest equilibrium resource level (i.e., the R\*) can outcompete all other species.”

**Sources:**

- David Tilman, Resource Competition and Community Structure (1982)

### Crossover distances add across intervals

**Remember:** Measuring genetic distance as expected crossover count makes distances add across intervals, unlike recombination.

*True by definition.* Rank \#12993. MSC 92D10 (Genetics and epigenetics). arXiv q-bio.GN, q-bio.PE. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Genetic distance in morgans is the expected number of crossovers, exchanges of segments between paired chromosomes, between two markers on a transmitted chromosome. The recombination fraction is instead the probability that the two markers come from different parental chromosomes.

**Problem.** Genetic distances add across adjacent intervals. If the crossover count has a Poisson distribution with mean d, the recombination fraction equals (1 − exp(−2d))/2.

**How the definition helps.** Crossover counts on adjacent intervals add on each chromosome, so their expectations add without any independence assumption (our own). The markers come from different parental chromosomes exactly when the count N is odd (our own). For a Poisson count with mean d, E\[(−1)ᴺ\] = exp(−2d), and this equals one minus twice the probability of an odd count (our own).

**Wikipedia:** [Centimorgan](https://en.wikipedia.org/wiki/Centimorgan). It says: “the distance in centimorgans does not correspond exactly to the probability of genetic recombination.”

**Sources:** none listed.

### Log-odds substitution scores make alignments additive

**Remember:** Scoring residue pairs by log(p<sub>ab</sub>/(q<sub>a</sub> q<sub>b</sub>)) turns homologous-versus-random likelihood ratios into additive sums.

*True by definition.* Rank \#13094. MSC 92D20 (Protein sequences, DNA sequences). arXiv q-bio.GN, q-bio.BM. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A log-odds substitution matrix (such as BLOSUM) assigns amino-acid pair (a, b) the score s(a, b) = c log(p<sub>ab</sub> / (q<sub>a</sub> q<sub>b</sub>)), comparing target alignment frequency p<sub>ab</sub> to independent background q<sub>a</sub> q<sub>b</sub>.

**Problem.** Under an independent-site model, summing s(a<sub>i</sub>, b<sub>i</sub>) across columns gives the exact log-likelihood ratio distinguishing homologous sequences from unrelated random sequences.

**How the definition helps.** Taking logarithms converts the product of column likelihood ratios ∏ p<sub>a<sub>i</sub> b<sub>i</sub></sub>/(q<sub>a<sub>i</sub></sub> q<sub>b<sub>i</sub></sub>) into a simple sum of table entries (our own). Additivity lets dynamic programming find maximum-likelihood alignments without ever multiplying tiny probabilities (our own).

**Wikipedia:** [BLOSUM](https://en.wikipedia.org/wiki/BLOSUM). It says: “they calculated a log-odds score for each of the 210 possible substitution pairs of the 20 standard amino acids.”

**Sources:**

- S. Henikoff and J. G. Henikoff, Amino acid substitution matrices from protein blocks (1992)

### Effective diversity scales with replication

**Remember:** Exponentiating Shannon entropy gives effective count exp(H), multiplying by m when pooling m disjoint copies.

*True by definition.* Rank \#13267. MSC 92D40 (Ecology). arXiv q-bio.QM. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For each species with positive frequency p, form −p ln p and sum over species to obtain Shannon entropy H. Define order-one Hill diversity as exp(H), the number of equally common species that would give the same entropy.

**Problem.** Pool equally weighted communities with disjoint species and the same species frequency pattern. The pooled order-one Hill diversity equals the diversity of one community times the number of communities.

**How the definition helps.** Exponentiation turns the additive entropy increase into a multiplicative change in diversity (our own). Pooling m equal communities replaces each frequency p with m copies of p/m because the species sets are disjoint (our own). Substitution in the entropy sum adds ln m, so the effective number of species grows by a factor of m (our own).

**Wikipedia:** [Diversity index](https://en.wikipedia.org/wiki/Diversity_index). It says: “Hill numbers of order q or effective number of species”

**Sources:**

- [Lou Jost, Entropy and diversity (2006).](https://doi.org/10.1111/j.2006.0030-1299.14714.x)

### Marginal intake rate fixes optimal patch departure

**Remember:** Maximizing average intake g(t)/(τ + t) sets marginal patch gain g'(t) equal to the habitat's long-run average rate.

*True by definition.* Rank \#13280. MSC 92D50 (Animal behavior), 92D40. arXiv q-bio.PE, q-bio.NC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In Charnov's foraging model, a predator spends travel time τ between patches and harvests concave cumulative gain g(t) during residence time t in a depleting patch, giving long-run rate R(t) = g(t)/(τ + t).

**Problem.** The residence time t\* maximizing long-run intake satisfies g'(t\*) = g(t\*)/(τ + t\*), so the forager should leave when instantaneous patch intake drops to the habitat average.

**How the definition helps.** Differentiating the quotient g(t)/(τ + t) and setting the numerator to zero immediately yields g'(t)(τ + t) − g(t) = 0 (our own). Concavity of g ensures this tangent condition gives the unique global maximum and shows that longer travel times τ require staying longer (our own).

**Wikipedia:** [Marginal value theorem](https://en.wikipedia.org/wiki/Marginal_value_theorem). It says: “The predator should leave the patch it is presently in when the marginal capture rate in the patch drops to the average capture rate for the habitat.”

**Sources:**

- Eric L. Charnov, Optimal foraging, the marginal value theorem (1976)

### Handling time produces saturating Holling predation

**Remember:** Splitting foraging into search plus handling time h turns attack rate aN into Holling's saturating aN/(1 + ahN).

*True by definition.* Rank \#13377. MSC 92D40 (Ecology), 92D25. arXiv q-bio.PE. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Holling's type II functional response divides total foraging time T into search time T<sub>s</sub> and handling time h per captured prey, with captures C = a N T<sub>s</sub> proportional to prey density N.

**Problem.** Eliminating search time yields the hyperbolic intake rate C/T = aN / (1 + ahN), which saturates at 1/h as prey density grows.

**How the definition helps.** Substituting T<sub>s</sub> = T − hC into C = a N T<sub>s</sub> gives a linear equation for C that solves in one step to C/T = aN/(1 + ahN) (our own). Replacing linear Lotka–Volterra predation with this saturating response creates the hump-shaped prey nullcline behind the paradox of enrichment (our own).

**Wikipedia:** [Functional response](https://en.wikipedia.org/wiki/Functional_response). It says: “the intake rate of a consumer as a function of food density (the amount of food available in a given ecotope).”

**Sources:**

- C. S. Holling, Some characteristics of simple types of predation and parasitism (1959)

### Eyring transition state ties rates to activation free energy

**Remember:** Quasi-equilibrating the saddle complex gives k = (κk<sub>BT</sub>/h)e<sup>−ΔG‡/RT</sup>, linearizing ln(k/T) vs 1/T into ΔH‡ and ΔS‡.

*True by definition.* Rank \#8520. MSC 92E20 (Classical flows, reactions, etc. in chemistry), 80A30. arXiv physics.chem-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Transition state theory defines an activated complex at the potential-energy saddle dividing reactants from products, assuming quasi-equilibrium with reactants and a universal crossing frequency k<sub>B</sub> T / h.

**Problem.** The Eyring equation k = (κ k<sub>B</sub> T / h) exp(−ΔH‡/(RT) + ΔS‡/R) predicts that ln(k/T) is linear in 1/T, simultaneously separating activation enthalpy ΔH‡ from the slope and activation entropy ΔS‡ from the intercept.

**How the definition helps.** Dividing out the universal quantum thermal frequency k<sub>B</sub> T/h reduces the reaction rate to an equilibrium constant K‡ = exp(−ΔG‡/RT), replacing Arrhenius's empirical factor A with an explicit entropic term (our own). Calculating recrossing corrections κ and quantum tunneling requires dynamical trajectory or instanton methods (our own).

**Wikipedia:** [Eyring equation](https://en.wikipedia.org/wiki/Eyring_equation). It says: “If one assumes a constant enthalpy of activation and constant entropy of activation, the Eyring equation is similar to the Arrhenius equation, despite the Arrhenius equation being phenomenological and the Eyring equation based on statistical mechanical justification.”

**Sources:**

- H. Eyring, The activated complex in chemical reactions (1935)

### Bipartite carbon graphs pair π-orbital energies

**Remember:** Two-coloring a bipartite hydrocarbon flips eigenvector signs on one set, pairing orbital energies α ± xβ.

*True by definition.* Rank \#11851. MSC 92E10 (Molecular structure (graph-theoretic methods, methods of differential topology, etc.)). arXiv physics.chem-ph, math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An alternant hydrocarbon is a conjugated molecule whose carbon skeleton has no odd-membered rings, so its molecular graph is bipartite (atoms split into starred and unstarred sets with no same-set bonds).

**Problem.** In Hückel theory, every bonding π-orbital of energy α + xβ in an alternant hydrocarbon pairs with an antibonding orbital of energy α − xβ whose coefficients negate on the unstarred atoms.

**How the definition helps.** The bipartite adjacency matrix has zero diagonal blocks, so multiplying an eigenvector by +1 on starred atoms and −1 on unstarred atoms reverses the sign of every neighbor sum (our own). That involution maps eigenvalue x to −x immediately, yielding the Coulson–Rushbrooke pairing theorem (our own).

**Wikipedia:** [Alternant hydrocarbon](https://en.wikipedia.org/wiki/Alternant_hydrocarbon). It says: “The molecular orbital energies for the π system are paired, that is for an orbital of energy E = α + xβ there is one of energy E = α − xβ.”

**Sources:**

- C. A. Coulson and G. S. Rushbrooke, Note on the method of molecular orbitals (1940)

### Hückel's 4n+2 count closes aromatic ring shells

**Remember:** Cycle-graph eigenvalues give one bottom orbital plus degenerate pairs, closing aromatic shells at 4n + 2 electrons.

*True by definition.* Rank \#13109. MSC 92E10 (Molecular structure (graph-theoretic methods, methods of differential topology, etc.)). arXiv physics.chem-ph, math.CO. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Hückel molecular orbital theory models a planar conjugated N-carbon ring by the adjacency matrix of the cycle graph C<sub>N</sub>, with orbital energies E<sub>k</sub> = α + 2β cos(2πk/N) (β &lt; 0).

**Problem.** Filling spin-paired orbitals from lowest energy upward yields a completely closed, non-degenerate π-electron shell exactly when the ring holds 4n + 2 π-electrons.

**How the definition helps.** Discrete Fourier modes diagonalize the cycle graph explicitly, putting k = 0 uniquely lowest and pairing every ±k mode at equal energy (our own). Two electrons in the bottom orbital plus four per degenerate pair total 2 + 4n, explaining Hückel aromaticity (our own).

**Wikipedia:** [Hückel's rule](https://en.wikipedia.org/wiki/H%C3%BCckel%27s_rule). It says: “predicts that a planar ring molecule will have aromatic properties if it has (4n + 2) π-electrons, where n is a non-negative integer.”

**Sources:**

- Erich Hückel, Quantentheoretische Beiträge zum Benzolproblem (1931)

### Wiener distance sum ranks tree branching extremes

**Remember:** Summing tree distances equals ∑ n<sub>e</sub>(n − n<sub>e</sub>), uniquely minimized by the star and maximized by the path.

*True by definition.* Rank \#13485. MSC 92E10 (Molecular structure (graph-theoretic methods, methods of differential topology, etc.)). arXiv math.CO, physics.chem-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Wiener index W(G) of a connected molecular graph is the sum of shortest-path lengths over all unordered pairs of non-hydrogen atoms.

**Problem.** Among all n-vertex trees, W(T) equals ∑<sub>e</sub> n<sub>e</sub>(n − n<sub>e</sub>) over edges e splitting T into sides of sizes n<sub>e</sub> and n − n<sub>e</sub>, and is uniquely minimized by the star and maximized by the path.

**How the definition helps.** Counting how many atom pairs cross each tree edge e rewrites W(T) as ∑<sub>e</sub> n<sub>e</sub>(n − n<sub>e</sub>) (our own). Since k(n − k) is smallest at k = 1 (all pendant edges in a star) and largest when cut sizes spread over 1, …, n − 1 (the path), both extrema follow directly (our own).

**Wikipedia:** [Wiener index](https://en.wikipedia.org/wiki/Wiener_index). It says: “defined as the sum of the lengths of the shortest paths between all pairs of vertices in the chemical graph representing the non-hydrogen atoms in the molecule.”

**Sources:**

- Harry Wiener, Structural determination of paraffin boiling points (1947)

### Hosoya index counts molecular matchings recursively

**Remember:** Counting all bond matchings (including empty) obeys Z(G) = Z(G − e) + Z(G − u − v), giving Fibonacci alkane counts.

*True by definition.* Rank \#13515. MSC 92E10 (Molecular structure (graph-theoretic methods, methods of differential topology, etc.)). arXiv math.CO, physics.chem-ph. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Hosoya index Z(G) of a molecular graph G is its total number of matchings (sets of pairwise disjoint edges), counting the empty matching as 1.

**Problem.** For any edge e = uv of G, Z(G) = Z(G − e) + Z(G − u − v); consequently, the Hosoya index of the n-carbon linear alkane path P<sub>n</sub> is the Fibonacci number F<sub>n+1</sub>.

**How the definition helps.** Partitioning all matchings into those omitting e and those containing e (which forbid every edge touching u or v) makes the recurrence true by definition (our own). Applying it to an end edge of a path immediately gives Z(P<sub>n</sub>) = Z(P<sub>n−1</sub>) + Z(P<sub>n−2</sub>) with Z(P<sub>0</sub>) = Z(P<sub>1</sub>) = 1 (our own).

**Wikipedia:** [Hosoya index](https://en.wikipedia.org/wiki/Hosoya_index). It says: “the total number of matchings in it. The Hosoya index is always at least one, because the empty set of edges is counted as a matching for this purpose.”

**Sources:**

- Haruo Hosoya, Topological index: a newly proposed quantity characterizing the topological nature of structural isomers of saturated hydrocarbons (1971)

### Miller reciprocal indices parametrize crystal lattice planes

**Remember:** Indexing crystal planes by coprime reciprocal coordinates (h k l) makes normals G<sub>hkl</sub> and spacing 1/\|G\| immediate.

*True by definition.* Rank \#4024. MSC 92F05 (Other natural sciences (mathematical treatment)), 82D25. arXiv cond-mat.mtrl-sci, physics.chem-ph. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For a 3D Bravais crystal lattice with reciprocal basis b<sub>1</sub>, b<sub>2</sub>, b<sub>3</sub>, the Miller indices (h k l) of a family of parallel lattice planes are the coprime integers defining the shortest reciprocal vector G<sub>hkl</sub> = h b<sub>1</sub> + k b<sub>2</sub> + l b<sub>3</sub> normal to the planes.

**Problem.** Every family of lattice planes (h k l) is strictly orthogonal to G<sub>hkl</sub>, has exact interplanar spacing d<sub>hkl</sub> = 2π / \|G<sub>hkl</sub>\| (or 1/\|G<sub>hkl</sub>\| in crystallographic units), and intercepts the direct crystal axes at a<sub>1</sub>/h, a<sub>2</sub>/k, a<sub>3</sub>/l.

**How the definition helps.** Dualizing planes to vectors in the reciprocal lattice replaces awkward non-orthogonal direct-space geometry with integer dot products G<sub>hkl</sub>·r = 2πn, giving spacing and diffraction selection rules in one line (our own). Predicting missing reflections requires evaluating the unit-cell structure factor over atomic basis positions (our own).

**Wikipedia:** [Miller index](https://en.wikipedia.org/wiki/Miller_index). It says: “They are written (hkl), and denote the family of (parallel) lattice planes (of the given Bravais lattice) orthogonal to ghkℓ=hb1+kb2+ℓb3, where bi are the basis or primitive translation vectors of the reciprocal lattice”

**Sources:**

- N. W. Ashcroft and N. D. Mermin, Solid State Physics (1976)

### Stable-isotope normalization solves rock age from isochron slope

**Remember:** Normalizing daughter and parent by a stable isotope turns cogenetic minerals into a line of slope e<sup>λt</sup> − 1.

*True by definition.* Rank \#5178. MSC 92F05 (Other natural sciences (mathematical treatment)), 86A99. arXiv physics.geo-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In radiometric isochron dating, each mineral's radiogenic daughter D and radioactive parent P are normalized by a non-radiogenic stable isotope D<sub>i</sub> of the same daughter element, plotting D/D<sub>i</sub> against P/D<sub>i</sub>.

**Problem.** All cogenetic minerals that closed simultaneously at time t ago with uniform initial ratio (D/D<sub>i</sub>)<sub>0</sub> lie on a single straight line D/D<sub>i</sub> = (D/D<sub>i</sub>)<sub>0</sub> + (P/D<sub>i</sub>)(e<sup>λt</sup> − 1), yielding exact rock age t without knowing initial daughter abundance.

**How the definition helps.** Because chemical crystallization fractionates parent-to-daughter ratios across minerals while leaving isotope ratios (D/D<sub>i</sub>)<sub>0</sub> identical, dividing D(t) = D<sub>0</sub> + P(t)(e<sup>λt</sup> − 1) by constant D<sub>i</sub> produces an exact affine line whose slope gives t and whose intercept recovers (D/D<sub>i</sub>)<sub>0</sub> (our own). Scatter off the line simultaneously diagnoses open-system metamorphic disturbance (our own).

**Wikipedia:** [Isochron dating](https://en.wikipedia.org/wiki/Isochron_dating). It says: “The advantage of isochron dating as compared to simple radiometric dating techniques is that no assumptions are needed about the initial amount of the daughter nuclide in the radioactive decay sequence.”

**Sources:**

- G. Faure and T. M. Mensing, Isotopes: Principles and Applications (2005)

### Sediment flux divergence turns river bed evolution into Exner PDE

**Remember:** Balancing bed elevation against sediment flux divergence gives (1−λ<sub>p</sub>)∂η/∂t = −∇·q<sub>s</sub> and dune wave speeds.

*True by definition.* Rank \#9524. MSC 92F05 (Other natural sciences (mathematical treatment)), 35L65. arXiv physics.geo-ph, math.AP. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Exner equation expresses conservation of sediment volume in an alluvial bed of elevation η(x, t) and porosity λ<sub>p</sub> under volumetric bedload flux q<sub>s</sub> as (1 − λ<sub>p</sub>) ∂η/∂t = −∇·q<sub>s</sub>.

**Problem.** Whenever sediment transport q<sub>s</sub> depends algebraically on flow depth h(η), the Exner equation becomes a 1D hyperbolic conservation law whose characteristic wave speed c = (1 − λ<sub>p</sub>)<sup>−1</sup> dq<sub>s</sub>/dη directly predicts sand-dune migration and shock-like avalanche faces.

**How the definition helps.** Writing mass balance in divergence form immediately reveals that a bed aggrades where flux converges (∇·q<sub>s</sub> &lt; 0) and erodes where flux diverges, while the chain rule gives the kinematic wave speed of bedforms (our own). Coupling Exner to shallow-water hydraulics introduces resonant Froude-number instabilities forming antidunes (our own).

**Wikipedia:** [Exner equation](https://en.wikipedia.org/wiki/Exner_equation). It says: “The Exner equation states that the change in bed elevation, η, over time, t, is equal to one over the grain packing density, εo, times the negative divergence of sediment flux, qs”

**Sources:**

- C. Paola and V. R. Voller, A generalized Exner equation for sediment mass balance (2005)

### Bowen heat-flux ratio partitions surface radiation algebraically

**Remember:** Defining β = H/LE cancels turbulent eddy diffusivity, splitting surface radiation directly into LE = (R<sub>n</sub>−G)/(1+β).

*True by definition.* Rank \#11185. MSC 92F05 (Other natural sciences (mathematical treatment)), 86A10. arXiv physics.ao-ph, physics.geo-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Bowen ratio β = H / (LE) is the dimensionless ratio of upward sensible heat flux H to latent heat flux LE at a moist land or water surface, estimated from vertical temperature and humidity gradients via β = γ ΔT / Δe.

**Problem.** Combining the surface energy balance R<sub>n</sub> − G = H + LE with β immediately partitions available energy into exact evaporation LE = (R<sub>n</sub> − G)/(1 + β) and sensible heating H = β(R<sub>n</sub> − G)/(1 + β) without measuring turbulent wind transport.

**How the definition helps.** Because sensible heat and water vapor share the same atmospheric eddy diffusivity K<sub>H</sub> ≈ K<sub>E</sub>, taking their ratio H/(LE) cancels K completely and leaves a 1-line algebraic split of net radiation R<sub>n</sub> − G (our own). The method degrades near β = −1 or under strong horizontal advection where K<sub>H</sub> ≠ K<sub>E</sub> (our own).

**Wikipedia:** [Bowen ratio](https://en.wikipedia.org/wiki/Bowen_ratio). It says: “The Bowen ratio is generally used to calculate heat lost (or gained) in a substance; it is the ratio of sensible heat to latent heat (i.e., energy associated with changes of state), respectively. It is a unitless quantity.”

**Sources:**

- I. S. Bowen, The ratio of heat losses by conduction and by evaporation from any water surface (1926)

### Hack's length–area exponent quantifies fractal watershed elongation

**Remember:** Relating main-stream length to basin area via L = C A<sup>h</sup> proves basins elongate self-affinely whenever h &gt; 1/2.

*True by definition.* Rank \#11241. MSC 92F05 (Other natural sciences (mathematical treatment)), 86A05. arXiv physics.geo-ph, nlin.AO. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Hack's law models the scaling between the longest stream length L in a drainage basin and its catchment area A by the power law L = C A<sup>h</sup>, with Hack exponent h typically near 0.56–0.60.

**Problem.** Because Euclidean geometric similarity requires L ∝ A<sup>1/2</sup>, observing h &gt; 1/2 proves that larger river basins systematically elongate and/or have meandering channels of fractal dimension D = 2h &gt; 1.

**How the definition helps.** Comparing the empirical log-log exponent h against the isometric benchmark 1/2 isolates scale-dependent shape anisotropy in one number, and optimal channel networks explain h ≈ 0.57 from minimum-energy branching (our own). Separating basin elongation from single-channel sinuosity requires measuring straight-line basin length alongside stream length (our own).

**Wikipedia:** [Hack's law](https://en.wikipedia.org/wiki/Hack%27s_law). It says: “If L is the length of the longest stream in a basin, and A is the area of the basin, then Hack's law may be written as L=CAh for some constant C where the exponent h is slightly less than 0.6 in most basins.”

**Sources:**

- J. T. Hack, Studies of longitudinal stream profiles in Virginia and Maryland (1957)

### Phase response curves reduce weakly coupled cycles to phase ODEs

**Remember:** Recording phase shift Z(φ) per impulse reduces weakly coupled limit-cycle oscillators to a 1D phase ODE.

*True by definition.* Rank \#6746. MSC 92B25 (Biological rhythms and synchronization), 34C15. arXiv q-bio.NC, math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a stable limit-cycle oscillator parametrized by phase φ ∈ \[0, T), the phase response curve (PRC) records the asymptotic phase shift Δφ caused by a brief perturbation delivered at phase φ, with infinitesimal sensitivity Z(φ) = ∇<sub>x</sub> φ on the cycle.

**Problem.** Under weak coupling of strength ε, any pair of identical limit-cycle oscillators reduces to an averaged equation for their phase difference ψ = φ<sub>2</sub> − φ<sub>1</sub>, whose zeros with negative slope determine stable phase-locking.

**How the definition helps.** Projecting perturbations onto the cycle's phase gradient Z(φ) eliminates all transverse amplitude variables to order ε, and averaging over one period converts coupling into an explicit 1D interaction function H(ψ) (our own). Computing Z(φ) in high dimensions uses the adjoint linear variational equation (our own).

**Wikipedia:** [Phase response curve](https://en.wikipedia.org/wiki/Phase_response_curve). It says: “A phase response curve (PRC) illustrates the transient change (phase response) in the cycle period of an oscillation induced by a perturbation as a function of the phase at which it is received.”

**Sources:**

- A. T. Winfree, The Geometry of Biological Time (1980)

### Autocatalytic sets close self-sustaining reaction networks

**Remember:** Requiring every reaction to be catalyzed and food-generated gives a unique maximal RAF set in polynomial time.

*Makes the theorem clean to state or prove.* Rank \#10718. MSC 92B05 (General biology and biomathematics), 92C42. arXiv q-bio.MN, q-bio.PE. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** Given a food set F and a catalytic reaction network, a subset of reactions is reflexively autocatalytic and food-generated (an RAF set) if every reaction is catalyzed by some molecule present in the set or F, and every reactant can be built from F using reactions in the set.

**Problem.** Because the union of two RAF sets is again an RAF set, every chemical network either contains no RAF set or has a unique maximal RAF set computable in polynomial time by iteratively pruning unsupported reactions.

**How the definition helps.** Closure under unions immediately yields a unique maximum element without searching all subsets, and monotone pruning reaches its fixed point in at most \|R\| steps (our own). The modeling work lies in showing that random polymer networks undergo a sharp percolation threshold for RAF emergence (our own).

**Wikipedia:** [Autocatalytic set](https://en.wikipedia.org/wiki/Autocatalytic_set). It says: “An autocatalytic set is a collection of entities, each of which can be created catalytically by other entities within the set, such that as a whole, the set is able to catalyze its own production.”

**Sources:**

- W. Hordijk and M. Steel, Detecting autocatalytic, self-sustaining sets in chemical reaction systems (2004)

### Subtree likelihoods prune phylogenetic sums to linear time

**Remember:** Caching subtree likelihoods conditioned on root states turns exponential ancestral sums into one linear tree pass.

*True by definition.* Rank \#11410. MSC 92B10 (Taxonomy, cladistics, statistics in mathematical biology). arXiv q-bio.PE, q-bio.QM. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a Markov substitution model on a rooted phylogenetic tree, Felsenstein's conditional likelihood L<sub>v</sub>(s) is the probability of observing the leaf data below vertex v given that v has state s.

**Problem.** The full likelihood of a site across all exponentially many internal-node state assignments is computed in O(n \|S\|²) time via L<sub>v</sub>(s) = ∏<sub>u child of v</sub> ∑t P{st}(t<sub>vu</sub>) L<sub>u</sub>(t).

**How the definition helps.** Conditioning on vertex v's state makes its child subtrees conditionally independent by the tree Markov property (our own). Factoring the sum over internal states along the tree distributes products inside sums, turning exponential enumeration into bottom-up dynamic programming (our own).

**Wikipedia:** [Felsenstein's tree-pruning algorithm](https://en.wikipedia.org/wiki/Felsenstein%27s_tree-pruning_algorithm). It says: “an algorithm for efficiently computing the likelihood of an evolutionary tree from nucleic acid sequence data.”

**Sources:**

- Joseph Felsenstein, Evolutionary trees from DNA sequences: a maximum likelihood approach (1981)

### Weighted contrasts give independent comparisons

**Remember:** Inverse-variance sister contrasts and parent means cancel shared ancestry, turning tip traits into i.i.d. normals.

*True by definition.* Rank \#12157. MSC 92B10 (Taxonomy, cladistics, statistics in mathematical biology), 92B15. arXiv q-bio.QM. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Independent contrasts are computed from the tips of a tree toward the root, where each branch adds trait variance equal to its length. For sister estimates x, y with variances a, b, the contrast is (x − y)/√(a + b). Their parent gets the weighted mean (bx + ay)/(a + b), with variance ab/(a + b) plus the variance of the branch above the parent.

**Problem.** Suppose changes on separate branches are independent centered Gaussian variables with variance equal to the positive branch length. Then the contrasts are independent centered Gaussian variables with variance one.

**How the definition helps.** Each contrast cancels the common ancestral value, and the weights make it have zero covariance with the mean passed up (our own). Jointly Gaussian variables with zero covariance are independent (our own). An unweighted mean lacks this property when the variances differ (our own). The updated variance lets the same argument repeat at each parent (our own).

**Wikipedia:** [Phylogenetic comparative methods](https://en.wikipedia.org/wiki/Phylogenetic_comparative_methods). It says: “transform the original tip data (mean values for a set of species) into values that are statistically independent and identically distributed.”

**Sources:**

- [J. Felsenstein, Phylogenies and the Comparative Method (1985)](https://doi.org/10.1086/284325)

### Isochrons collapse limit-cycle basins to one phase

**Remember:** Grouping states that converge to the same limit-cycle point assigns a phase advancing at constant unit speed.

*True by definition.* Rank \#12867. MSC 92B25 (Biological rhythms and synchronization), 92C20, 34C25. arXiv q-bio.NC, math.DS. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a hyperbolic attracting T-periodic limit cycle Γ, the isochron I(φ) of phase φ ∈ \[0, T) is the set of initial states x whose trajectories satisfy ‖x(t) − γ(φ + t)‖ → 0 as t → ∞.

**Problem.** Assigning every x ∈ I(φ) the asymptotic phase Φ(x) = φ foliates the cycle's basin smoothly and satisfies dΦ/dt = 1 identically off the cycle, reducing weak perturbations to a 1D phase equation.

**How the definition helps.** Because the flow maps each isochron I(φ) onto I(φ + t) by definition, asymptotic phase advances uniformly at speed 1 everywhere in the basin (our own). Applying the chain rule to a weak stimulus p(t) immediately gives Φ' = 1 + ∇Φ·p(t), where ∇Φ is the infinitesimal phase response curve (our own).

**Wikipedia:** [Isochron](https://en.wikipedia.org/wiki/Isochron). It says: “an isochron is a set of initial conditions for the system that all lead to the same long-term behaviour.”

**Sources:**

- Arthur T. Winfree, Patterns of phase compromise in biological cycles (1974)
- John Guckenheimer, Isochrons and phaseless sets (1975)

### Quadratic weight decay turns Hebbian learning into PCA

**Remember:** Subtracting y²w from Hebb's rule keeps weights on the unit sphere and converges to the top covariance eigenvector.

*Rules out counterexamples.* Rank \#13356. MSC 92B20 (Neural networks for/in biological studies, artificial life and related topics). arXiv q-bio.NC, stat.ML. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For linear neuron output y = w·x on zero-mean inputs x, Oja's rule updates synaptic weights by Δw = η(yx − y²w), adding a multiplicative decay term to Hebbian learning.

**Problem.** In expectation with input covariance C = E\[xx<sup>T</sup>\], Oja's averaged flow w' = Cw − (w<sup>T</sup> Cw)w keeps ‖w‖ = 1 invariant and converges from almost every nonzero start to the leading eigenvector of C.

**How the definition helps.** Dotting w' = Cw − (w<sup>T</sup> Cw)w with w yields (‖w‖²)' = 2(w<sup>T</sup> Cw)(1 − ‖w‖²), preventing Hebbian blow-up and attracting weights to the unit sphere (our own). On the sphere, the flow is the exact Riemannian gradient ascent of the Rayleigh quotient w<sup>T</sup> Cw (our own).

**Wikipedia:** [Oja's rule](https://en.wikipedia.org/wiki/Oja%27s_rule). It says: “a modification of the standard Hebb's Rule that, through multiplicative normalization, solves all stability problems and generates an algorithm for principal components analysis.”

**Sources:**

- Erkki Oja, A simplified neuron model as a principal component analyzer (1982)

### Fourier modes reveal diffusion-driven Turing patterns

**Remember:** Linearizing a stable reaction–diffusion system in wavenumber k isolates the exact band of Turing pattern modes.

*True by definition.* Rank \#2952. MSC 92C15 (Developmental biology, pattern formation). arXiv q-bio.TO, nlin.PS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A homogeneous steady state of a two-species reaction–diffusion system u<sub>t</sub> = D∇²u + f(u) exhibits Turing instability when the reaction Jacobian J is stable (tr J &lt; 0, det J &gt; 0) yet J − k²D has a positive eigenvalue for some wavenumber k &gt; 0.

**Problem.** Turing instability occurs if and only if the two species have unequal diffusion rates and the determinant polynomial det(J − k²D) dips below zero on a bounded band of spatial wavenumbers.

**How the definition helps.** Fourier transformation diagonalizes ∇² as −k², reducing the PDE stability problem to a 2 × 2 matrix J − k²D whose trace stays strictly negative (our own). Instability can therefore arise only from det(J − k²D) &lt; 0, a quadratic in k² that yields the exact diffusion-ratio threshold immediately (our own).

**Wikipedia:** [Turing pattern](https://en.wikipedia.org/wiki/Turing_pattern). It says: “arises due to Turing instability, which in turn arises due to the interplay between differential diffusion of chemical species and chemical reaction.”

**Sources:**

- A. M. Turing, The chemical basis of morphogenesis (1952)

### DNA linking number conserves twist plus writhe under supercoiling

**Remember:** Splitting DNA linking number into local twist plus global writhe proves Lk = Tw + Wr is conserved without cuts.

*True by definition.* Rank \#3030. MSC 92C40 (Biochemistry, molecular biology), 57K10. arXiv q-bio.BM, math.GT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a covalently closed circular DNA double helix modeled as a closed ribbon, the linking number Lk is the Gauss integer winding of one strand around the other, twist Tw measures local helical turns, and writhe Wr measures 3D self-crossing of the duplex axis.

**Problem.** Călugăreanu–White–Fuller's theorem guarantees Lk = Tw + Wr: under any continuous deformation of closed circular DNA without breaking a backbone strand, every change in helical twist ΔTw is exactly offset by an equal and opposite change in supercoiled writhe ΔWr.

**How the definition helps.** Splitting the topological invariant Lk into two geometric integrals Tw and Wr turns DNA supercoiling mechanics into a single conservation law ΔTw + ΔWr = 0 (our own). Proving that the Gauss double integral splits identically into Tw + Wr requires careful regularization of the singular diagonal in 3D space (our own).

**Wikipedia:** [DNA supercoil](https://en.wikipedia.org/wiki/DNA_supercoil). It says: “Supercoiling can be represented mathematically by the sum of twist and writhe. The twist is the number of helical turns in the DNA and the writhe is the number of times the double helix crosses over on itself.”

**Sources:**

- J. H. White, Self-linking and the Gauss integral in higher dimensions (1969)

### Tangent phase coordinates canonicalize Type I neural firing

**Remember:** Setting V = tan(θ/2) maps any SNIC excitable neuron onto S<sup>1</sup>, proving universal square-root firing onset √I/π.

*True by definition.* Rank \#7816. MSC 92C20 (Neural biology), 34C23. arXiv q-bio.NC, math.DS. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Ermentrout–Kopell theta neuron transforms the quadratic integrate-and-fire normal form V′ = V<sup>2</sup> + I via V = tan(θ/2) onto the unit circle S<sup>1</sup>, where θ = π represents a spike.

**Problem.** Every smooth excitable neuron near a saddle-node-on-invariant-circle (SNIC) bifurcation is locally conjugate to θ′ = (1 − cos θ) + (1 + cos θ)I, whose firing rate for I &gt; 0 is exactly f(I) = √I / π.

**How the definition helps.** Compactifying V ∈ (−∞, +∞) onto the circle eliminates finite-time blow-up at spikes, and integrating dθ/(1 − cos θ + (1 + cos θ)I) = dV/(V<sup>2</sup> + I) over ℝ gives π/√I immediately (our own). The hard bifurcation work proves that higher-order terms in multi-dimensional Hodgkin–Huxley models reduce to this center-manifold normal form (our own).

**Wikipedia:** [Theta model](https://en.wikipedia.org/wiki/Theta_model). It says: “The single variable of the theta model obeys relatively simple equations, allowing for analytic, or closed-form solutions, which are useful for understanding the properties of parabolic bursting neurons.”

**Sources:**

- G. B. Ermentrout and N. Kopell, Parabolic bursting in an excitable system coupled with a slow oscillation (1986)

### Persistence length fixes semiflexible polymer bending stiffness

**Remember:** Defining persistence length P by ⟨cos θ(L)⟩ = e<sup>−L/P</sup> ties DNA bending rigidity κ = k<sub>B</sub> T P to coil size.

*True by definition.* Rank \#8770. MSC 92C05 (Biophysics), 92C40. arXiv physics.bio-ph, cond-mat.soft. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the worm-like chain model of a semiflexible biopolymer, the persistence length P is the arc-length decay scale of unit tangent correlations, ⟨t(0)·t(L)⟩ = exp(−L/P), where bending energy is (κ/2) ∫ \|dt/ds\|<sup>2</sup> ds.

**Problem.** For a 3D worm-like chain of contour length L, persistence length equals κ/(k<sub>B</sub> T) and determines the exact mean-square end-to-end distance ⟨R<sup>2⟩</sup> = 2PL − 2P<sup>2</sup>(1 − e<sup>−L/P</sup>), interpolating smoothly from rigid rod to random walk.

**How the definition helps.** Writing R = ∫<sub>0</sub><sup>L</sup> t(s) ds makes ⟨R<sup>2⟩</sup> a double integral of the exponential correlation exp(−\|s−s′\|/P), which evaluates in two lines (our own). Computing the full force-extension curve under tension requires solving a Schrödinger-like eigenvalue problem on the sphere (our own).

**Wikipedia:** [Persistence length](https://en.wikipedia.org/wiki/Persistence_length). It says: “Formally, the persistence length, P, is defined as the length over which correlations in the direction of the tangent are lost. It can be shown that the expectation value of the cosine of the angle falls off exponentially with distance, ⟨cos θ⟩ = e<sup>−(L/P)</sup>”

**Sources:**

- O. Kratky and G. Porod, Röntgenuntersuchung aufgelöster Fadenmoleküle (1949)

### Elementary modes generate every steady metabolic flux conically

**Remember:** Support-minimal steady fluxes in Nv = 0, v<sub>irr</sub> ≥ 0 decompose every viable metabolism into nonnegative pathways.

*True by definition.* Rank \#8841. MSC 92C42 (Systems biology, networks), 52B11. arXiv q-bio.MN, math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An elementary flux mode of a metabolic network with stoichiometry matrix N is a nonzero steady-state vector v satisfying Nv = 0 and irreversibility constraints v<sub>irr</sub> ≥ 0 whose set of active reactions is inclusion-minimal.

**Problem.** Every steady-state metabolic flux vector can be expressed as a nonnegative linear combination of elementary flux modes without cancellation of irreversible steps, and the set of elementary modes is unique up to positive scaling.

**How the definition helps.** Interpreting steady irreversible fluxes as a pointed polyhedral cone turns minimal pathways into the cone's extreme rays (plus reversible extensions), so Minkowski–Weyl decomposition immediately guarantees nonnegative generation (our own). Enumerating all elementary modes in genome-scale networks remains computationally demanding because the number of extreme rays can grow exponentially (our own).

**Wikipedia:** [Elementary modes](https://en.wikipedia.org/wiki/Elementary_modes). It says: “In biochemistry, elementary modes may be considered minimal realizable flow patterns through a biochemical network that can sustain a steady state. All possible flows through a network can be constructed from linear combinations of the elementary modes.”

**Sources:**

- S. Schuster, D. A. Fell, and T. Dandekar, A general definition of metabolic pathways useful for systematic organization and analysis of complex metabolic networks (2000)

### Two-state switching governs microtubule dynamic instability

**Remember:** Switching between growth v\_+ and shrinkage v\_− at rates f<sub>c</sub>, f<sub>r</sub> yields a microtubule transition at v\_+f<sub>r</sub> = v\_−f<sub>c</sub>.

*Makes the theorem clean to state or prove.* Rank \#9734. MSC 92C37 (Cell biology), 92C05. arXiv q-bio.SC, physics.bio-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Dogterom–Leibler two-state model represents a microtubule tip as alternating stochastically between a growing state at speed v\_+ and a shrinking state at speed v\_−, with constant catastrophe rate f<sub>c</sub> and rescue rate f<sub>r</sub>.

**Problem.** Microtubule length undergoes a sharp phase transition at v\_+ f<sub>r</sub> = v\_− f<sub>c</sub>: when v\_+ f<sub>r</sub> &lt; v\_− f<sub>c</sub>, steady-state lengths follow an exact exponential distribution with finite mean L̄ = v\_+ v\_− / (v\_− f<sub>c</sub> − v\_+ f<sub>r</sub>), whereas above threshold filaments grow without bound.

**How the definition helps.** Coupled first-order advection-switching PDEs for growing and shrinking tip densities reduce at steady state to a 1D linear ODE whose decay exponent changes sign precisely at the drift balance v\_+ f<sub>r</sub> − v\_− f<sub>c</sub> = 0 (our own). Linking catastrophe rate f<sub>c</sub> to GTP-cap hydrolysis kinetics requires multi-step microscopic models (our own).

**Wikipedia:** [Microtubule](https://en.wikipedia.org/wiki/Microtubule). It says: “Dynamic instability refers to the coexistence of assembly and disassembly at the ends of a microtubule. The microtubule can dynamically switch between growing and shrinking phases in this region.”

**Sources:**

- M. Dogterom and S. Leibler, Physical aspects of the growth and regulation of microtubule structures (1993)

### Two-state transfer matrices solve helix–coil melting exactly

**Remember:** Encoding helix nucleation σ and extension s in a 2×2 transfer matrix solves polypeptide melting via two eigenvalues.

*True by definition.* Rank \#9807. MSC 92C40 (Biochemistry, molecular biology), 82B23. arXiv q-bio.BM, cond-mat.stat-mech. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Zimm–Bragg model assigns each amino acid residue a binary coil/helix state, weighting helix initiation by nucleation factor σ ≪ 1 and helix extension by propagation factor s via a 2×2 transfer matrix W.

**Problem.** The exact statistical partition function of an N-residue polypeptide equals the matrix product v<sub>L</sub><sup>T</sup> W<sup>N</sup> v<sub>R</sub>, whose leading eigenvalue λ<sub>1</sub> = \[(1 + s) + √((1 − s)<sup>2</sup> + 4σs)\]/2 yields the exact fractional helicity θ = (s/λ<sub>1</sub>)(∂λ<sub>1</sub>/∂s) and cooperative transition width ∝ √σ.

**How the definition helps.** Expressing nearest-neighbor nucleation penalties as a 2×2 matrix converts an exponential sum over 2<sup>N</sup> conformations into N-th powers of two eigenvalues (our own). Extending the model to sequence-dependent heteropolymers keeps the 2×2 product form with position-varying matrices W<sub>j</sub> (our own).

**Wikipedia:** [Zimm–Bragg model](https://en.wikipedia.org/wiki/Zimm%E2%80%93Bragg_model). It says: “The statistical mechanics of the Zimm–Bragg model may be solved exactly using the transfer-matrix method. The two parameters of the Zimm–Bragg model are σ, the statistical weight for nucleating a helix and s, the statistical weight for propagating a helix.”

**Sources:**

- B. H. Zimm and J. K. Bragg, Theory of the phase transition between helix and random coil in polypeptide chains (1959)

### Spike edit costs vary continuously

**Remember:** Minimizing unpaired spikes plus q times shift over ordered pairings makes Victor–Purpura distance Lipschitz in q.

*True by definition.* Rank \#13538. MSC 92C20 (Neural biology). arXiv q-bio.NC, q-bio.QM. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For two finite spike trains, pair any subsets of their spikes one-to-one in chronological order. The Victor–Purpura distance at q ≥ 0 minimizes the number of unpaired spikes plus q times total absolute timing displacement over all such pairings.

**Problem.** For trains with at most one spike at each integer time from 0 to T, the distance is Lipschitz in q ≥ 0. Its change is at most T(T + 1) ÷ 2 times the absolute change in q.

**How the definition helps.** Each pairing’s cost is affine in q with slope equal to its total displacement, and a minimum of such functions is Lipschitz with the largest slope (our own). With k pairs matched in order, the two times in each pair differ by at most T + 1 − k (our own). So the total displacement is at most k(T + 1 − k) ≤ T(T + 1)/2 (our own).

**Paper or page:** [A Persistent Homology Pipeline for the Analysis of Neural Spike Train Data](https://arxiv.org/abs/2512.08637). It says: “Let 𝖲 and 𝖲′ be two spike trains over the time domain X = {0, 1, 2, …, T}. For any q,q′ ≥ 0, we have \|VP<sub>q</sub>(𝖲, 𝖲′) − VP<sub>q</sub>′(𝖲, 𝖲′)\| ≤ T(T+1)/2 \|q−q′\|”

**Sources:**

- [A Persistent Homology Pipeline for the Analysis of Neural Spike Train Data](https://arxiv.org/abs/2512.08637)

### Kingman's coalescent decouples genealogy from mutation

**Remember:** Merging n lineages backward in pairs at rate k(k−1)/2 builds a universal gene tree before adding neutral mutations.

*Makes the theorem clean to state or prove.* Rank \#2629. MSC 92D10 (Genetics and epigenetics), 92D15. arXiv q-bio.PE, math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Kingman's n-coalescent is a continuous-time Markov chain on partitions of {1, …, n} starting at singletons, where each pair of the k current blocks merges independently at rate 1 (total rate k(k − 1)/2).

**Problem.** Rescaling time by 2N<sub>e</sub> generations, the genealogy of a neutral Wright–Fisher sample converges to Kingman's coalescent, giving expected time to most recent common ancestor 2(1 − 1/n) and allowing mutations to be overlaid independently.

**How the definition helps.** Reversing time removes the huge unsampled population from the state space, leaving only n lineages whose independent exponential waiting times have means 2/\[k(k − 1)\] (our own). Summing telescoping fractions 2/(k − 1) − 2/k gives the MRCA time immediately, and neutrality separates mutations onto the finished tree (our own).

**Wikipedia:** [Coalescent theory](https://en.wikipedia.org/wiki/Coalescent_theory). It says: “The model looks backward in time, merging alleles into a single ancestral copy according to a random process in coalescence events.”

**Sources:**

- J. F. C. Kingman, The coalescent (1982)

### Evolutionary stability rejects neutral ties

**Remember:** Beating every tying mutant against that mutant makes an ESS locally asymptotically stable under replicator flow.

*Rules out counterexamples.* Rank \#3534. MSC 92D15 (Problems related to evolution). arXiv q-bio.PE, math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A strategy of a symmetric game is evolutionarily stable if it earns more than each alternative in a population with a small enough positive share of that alternative. Equivalently, it does at least as well against itself as any alternative does, and in a tie it does strictly better against the alternative.

**Problem.** Under replicator dynamics, each strategy’s share grows at its payoff minus the mean payoff. Every evolutionarily stable strategy of a finite symmetric two-player game is then locally asymptotically stable.

**How the definition helps.** Evolutionary stability gives the resident a strict payoff advantage over every nearby population mix (our own). Under replicator dynamics, relative entropy from the resident to the population then strictly decreases, a local Lyapunov function that proves attraction and stability (our own). If only mutual B earns one, all-A is a Nash equilibrium but a rare B grows (our own).

**Wikipedia:** [Evolutionarily stable strategy](https://en.wikipedia.org/wiki/Evolutionarily_stable_strategy). It says: “the population of players who continue to play strategy S has an advantage when playing against T.”

**Sources:**

- [John Maynard Smith and George R. Price, The Logic of Animal Conflict (1973).](https://doi.org/10.1038/246015a0)
- [Peter D. Taylor and Leo B. Jonker, Evolutionary stable strategies and game dynamics (1978).](https://doi.org/10.1016/0025-5564(78)90077-9)

### Additive variance equals selection's fitness gain

**Remember:** Projecting fitness linearly onto allele counts defines additive variance, equaling fitness gain from selection.

*True by definition.* Rank \#4609. MSC 92D15 (Problems related to evolution), 92D10. arXiv q-bio.PE. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The additive genetic value (breeding value) of a genotype is the least-squares linear projection of its fitness onto its allele counts; its variance across the population is the additive genetic variance V<sub>A</sub>.

**Problem.** Fisher's fundamental theorem states that the instantaneous change in mean fitness attributable to natural selection acting through allele-frequency changes equals V<sub>A</sub> (or V<sub>A</sub> / w̄ in relative fitness).

**How the definition helps.** Because the breeding value is an orthogonal L² projection onto the span of allele indicators, its residual is uncorrelated with every allele frequency shift (our own). Computing the partial fitness gain ∑ α<sub>i</sub> dp<sub>i</sub> therefore reduces directly to the variance of the projection, V<sub>A</sub>, isolating environmental and dominance shifts into a separate term (our own).

**Wikipedia:** [Fisher's fundamental theorem of natural selection](https://en.wikipedia.org/wiki/Fisher%27s_fundamental_theorem_of_natural_selection). It says: “The rate of increase in the mean fitness of any organism, at any time, that is ascribable to natural selection acting through changes in gene frequencies, is exactly equal to its genetic variance in fitness at that time”

**Sources:**

- R. A. Fisher, The Genetical Theory of Natural Selection (1930)
- George R. Price, Fisher's 'fundamental theorem' made clear (1972)

### Next-generation matrix extends R<sub>0</sub> to structured epidemics

**Remember:** Splitting infection ODEs into new cases F and transitions V sets R<sub>0</sub> = ρ(FV⁻¹), governing disease-free stability.

*True by definition.* Rank \#5427. MSC 92D30 (Epidemiology), 47N60. arXiv q-bio.PE, math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Linearizing a multi-compartment epidemic model around its disease-free equilibrium as x' = (F − V)x separates new-infection rates F ≥ 0 from within-infected transitions V (an M-matrix). The next-generation matrix is K = F V⁻¹.

**Problem.** Defining R<sub>0</sub> = ρ(F V⁻¹) as the spectral radius of K, the disease-free equilibrium is locally asymptotically stable if R<sub>0</sub> &lt; 1 and unstable if R<sub>0</sub> &gt; 1.

**How the definition helps.** Because V⁻¹ gives the expected residence time in each infected class, F V⁻¹ maps one infection generation directly to the next (our own). M-matrix theory ensures that all eigenvalues of F − V have negative real part if and only if ρ(F V⁻¹) &lt; 1 (our own).

**Wikipedia:** [Next-generation matrix](https://en.wikipedia.org/wiki/Next-generation_matrix). It says: “used to derive the basic reproduction number, for a compartmental model of the spread of infectious diseases.”

**Sources:**

- O. Diekmann, J. A. P. Heesterbeek and J. A. J. Metz, On the definition and the computation of the basic reproduction ratio R0 in models for infectious diseases in heterogeneous populations (1990)
- P. van den Driessche and J. Watmough, Reproduction numbers and sub-threshold endemic equilibria for compartmental models of disease transmission (2002)

### De Bruijn k-mer graphs turn assembly into Eulerian paths

**Remember:** Putting k-mers on edges between (k−1)-mer vertices turns NP-hard Hamiltonian assembly into linear Eulerian paths.

*Makes the theorem clean to state or prove.* Rank \#12195. MSC 92D20 (Protein sequences, DNA sequences). arXiv q-bio.GN, math.CO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A sequencing De Bruijn graph represents each length-k read substring (k-mer) as a directed edge from its (k − 1)-prefix vertex to its (k − 1)-suffix vertex.

**Problem.** Reconstructing a genome that uses every observed k-mer once is equivalent to finding an Eulerian path, solvable in linear time by checking vertex in-degrees and out-degrees.

**How the definition helps.** Shifting reads from vertices to edges transforms the NP-complete Hamiltonian path problem of overlap graphs into Euler's degree-balance condition (our own). Hierholzer's algorithm then extracts a consistent assembly in linear time, though repeated k-mers still create branching ambiguities (our own).

**Wikipedia:** [De Bruijn graph](https://en.wikipedia.org/wiki/De_Bruijn_graph). It says: “an n-dimensional De Bruijn graph of m symbols is a directed graph representing overlaps between sequences of symbols.”

**Sources:**

- P. A. Pevzner, H. Tang and M. S. Waterman, An Eulerian path approach to DNA fragment assembly (2001)

### Quasispecies error threshold caps genome length

**Remember:** Balancing error-free fidelity (1 − q)<sup>L</sup> against advantage σ caps maintainable genome length at L &lt; (ln σ)/q.

*True by definition.* Rank \#12889. MSC 92D15 (Problems related to evolution), 92D20. arXiv q-bio.PE, q-bio.MN. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** In Eigen's sharp-peak quasispecies model, a length-L master sequence replicates σ &gt; 1 times faster than mutants with per-base error probability q and error-free copy fraction Q = (1 − q)<sup>L</sup>.

**Problem.** Neglecting back-mutations, the master sequence survives in the stationary quasispecies if and only if Q &gt; 1/σ, giving the maximum sustainable genome length L<sub>max</sub> ≈ (ln σ)/q.

**How the definition helps.** The master sequence's net replication rate is σQ while mutant background grows at rate 1, so master-sequence fraction stays positive iff σQ &gt; 1 (our own). Taking logarithms of (1 − q)<sup>L</sup> &gt; 1/σ immediately yields L &lt; (ln σ)/q, revealing the delocalization transition (our own).

**Wikipedia:** [Error threshold (evolution)](https://en.wikipedia.org/wiki/Error_threshold_%28evolution%29). It says: “a limit on the number of base pairs a self-replicating molecule may have before mutation will destroy the information in subsequent generations of the molecule.”

**Sources:**

- Manfred Eigen, Selforganization of matter and the evolution of biological macromolecules (1971)

### Invasion fitness directs adaptive trait evolution

**Remember:** Defining invasion fitness s<sub>x</sub>(y) as a rare mutant's growth in resident x directs trait evolution by ∂<sub>y</sub> s<sub>x</sub>.

*True by definition.* Rank \#13161. MSC 92D15 (Problems related to evolution), 92D25. arXiv q-bio.PE, math.DS. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In adaptive dynamics, the invasion fitness s<sub>x</sub>(y) is the initial exponential growth rate of a rare mutant with trait y introduced into the ecological attractor established by a resident with trait x.

**Problem.** Under small, rare mutations, directional trait evolution follows the selection gradient ∂<sub>y</sub> s<sub>x</sub>(y)\|<sub>y=x</sub>, and singular points where it vanishes branch into two coexisting lineages when ∂²<sub>y</sub> s<sub>x</sub> &gt; 0.

**How the definition helps.** Fixing the resident environment decouples ecological dynamics from mutant growth, reducing invasion to a single scalar sign s<sub>x</sub>(y) &gt; 0 (our own). Expanding s<sub>x</sub>(y) to first and second order around y = x then classifies convergence stability and evolutionary branching directly by partial derivatives (our own).

**Wikipedia:** [Evolutionary invasion analysis](https://en.wikipedia.org/wiki/Evolutionary_invasion_analysis). It says: “Central to evolutionary invasion analysis is the mutant's invasion fitness – a mathematical expression for the long-term exponential growth rate of the mutant subpopulation when it is introduced into the resident population in small numbers.”

**Sources:**

- J. A. J. Metz, R. M. Nisbet and S. A. H. Geritz, How should we define 'fitness' for general ecological scenarios? (1992)
- S. A. H. Geritz, É. Kisdi, G. Meszéna and J. A. J. Metz, Evolutionarily singular strategies and the adaptive growth and branching of the evolutionary tree (1998)

### Orbital symmetry conservation separates allowed pericyclic reactions

**Remember:** Classifying orbitals by conserved reflection or C<sub>2</sub> parity separates allowed pericyclic reactions in one sign check.

*True by definition.* Rank \#3604. MSC 92E10 (Molecular structure (graph-theoretic methods, methods of differential topology, etc.)), 20C35. arXiv physics.chem-ph, quant-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In the Woodward–Hoffmann correlation method, every reactant and product molecular orbital along a concerted pericyclic reaction path is classified as symmetric (S) or antisymmetric (A) under a symmetry element preserved throughout the transition.

**Problem.** A concerted thermal pericyclic reaction is symmetry-allowed if and only if all occupied reactant orbitals correlate smoothly with occupied product orbitals of the same symmetry parity; otherwise a forced level crossing creates a large activation barrier.

**How the definition helps.** Because the molecular Hamiltonian commutes with the conserved symmetry along the path, orbitals of identical symmetry cannot cross and must connect strictly in energy order, turning stereochemical selection rules into simple parity counting (our own). Generalized counting of (4q + 2)<sub>s</sub> and (4r)<sub>a</sub> electron components handles paths without global point symmetry (our own).

**Wikipedia:** [Woodward–Hoffmann rules](https://en.wikipedia.org/wiki/Woodward%E2%80%93Hoffmann_rules). It says: “The rules originate in certain symmetries of the molecule's orbital structure that any molecular Hamiltonian conserves. Consequently, any symmetry-violating reaction must couple extensively to the environment; this imposes an energy barrier on its occurrence, and such reactions are called symmetry-forbidden.”

**Sources:**

- R. B. Woodward and R. Hoffmann, The Conservation of Orbital Symmetry (1970)

### Electronic degeneracy forces Jahn–Teller molecular distortion

**Remember:** Finding a non-totally-symmetric mode in \[Γ<sup>2</sup>\] proves every degenerate nonlinear molecule must distort.

*True by definition.* Rank \#4688. MSC 92E10 (Molecular structure (graph-theoretic methods, methods of differential topology, etc.)), 81V55. arXiv physics.chem-ph, quant-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a nonlinear polyatomic molecule whose electronic ground state transforms as a degenerate irreducible representation Γ of its point group, first-order vibronic coupling is controlled by the symmetric tensor square \[Γ<sup>2</sup>\] relative to the vibrational representations.

**Problem.** The Jahn–Teller theorem states that every nonlinear molecule with a spatially degenerate electronic ground state has at least one non-totally-symmetric normal coordinate with nonzero linear energy slope, so the symmetric geometry cannot be an energy minimum.

**How the definition helps.** Expanding the potential energy in normal coordinates Q<sub>k</sub> gives linear matrix elements ⟨ψ<sub>i</sub> \| ∂H/∂Q<sub>k</sub> \| ψ<sub>j</sub>⟩, which group theory shows cannot all vanish whenever a vibrational mode sits inside \[Γ<sup>2</sup>\]; exhaustive enumeration over all finite point groups confirms such a mode always exists for nonlinear molecules (our own). Computing the exact distortion amplitude requires adding quadratic restoring forces (our own).

**Wikipedia:** [Jahn–Teller effect](https://en.wikipedia.org/wiki/Jahn%E2%80%93Teller_effect). It says: “The Jahn–Teller theorem essentially states that any non-linear molecule with a spatially degenerate electronic ground state will undergo a geometrical distortion that removes that degeneracy”

**Sources:**

- H. A. Jahn and E. Teller, Stability of polyatomic molecules in degenerate electronic states (1937)

### Weak reversibility excludes one-way sinks

**Remember:** Putting every reaction arrow on a cycle ensures deficiency-zero mass-action networks have positive equilibria.

*Rules out counterexamples.* Rank \#6813. MSC 92E20 (Classical flows, reactions, etc. in chemistry), 92C42. arXiv q-bio.MN. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A complex is the combination of species on one side of a reaction arrow. A reaction network is weakly reversible if every arrow between complexes lies on a directed cycle of arrows. Its deficiency is the number of complexes, minus the number of connected components of the reaction graph, minus the dimension spanned by the reaction change vectors.

**Problem.** Suppose each reaction rate equals a positive constant times the product of reactant concentrations raised to their reaction coefficients. Every weakly reversible network of deficiency zero then has a positive equilibrium where incoming and outgoing rates balance at each complex.

**How the definition helps.** A return path excludes complexes that can only lose material through a one-way reaction (our own). For example, A → B has deficiency zero but no equilibrium with A positive (our own). The deficiency-zero theorem proves existence for every choice of positive rate constants (our own).

**Paper or page:** [Advancing Mathematical Epidemiology and Chemical Reaction Network Theory via Synergies Between Them](https://arxiv.org/abs/2411.00488). It says: “𝒩 admits a “complex-balanced” equilibrium, and all its equilibria are complex-balanced.”

**Sources:**

- [Advancing Mathematical Epidemiology and Chemical Reaction Network Theory via Synergies Between Them](https://arxiv.org/abs/2411.00488)

### Detailed balance holds iff reaction cycles multiply to one

**Remember:** Balancing forward and reverse flux on every step holds iff forward-to-reverse rate ratios multiply to 1 on cycles.

*True by definition.* Rank \#8898. MSC 92E20 (Classical flows, reactions, etc. in chemistry), 92C45, 80A30. arXiv physics.chem-ph, q-bio.MN. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A reversible chemical reaction network satisfies detailed balance at a positive equilibrium c\* if every elementary pair i ⇌ j balances individually: k<sub>ij</sub> c\*i = k{ji} c\*<sub>j</sub> (for mass-action rates, forward equals reverse on every edge).

**Problem.** A reversible mass-action network admits a detailed-balanced positive equilibrium if and only if the product of forward-to-reverse rate constant ratios around every stoichiometric cycle equals 1 (Wegscheider's condition).

**How the definition helps.** At detailed balance, the log equilibrium concentration vector solves ln(k<sub>r</sub><sup>+</sup>/k<sub>r</sub><sup>−</sup>) = (y'<sub>r</sub> − y<sub>r</sub>)·ln c\*, putting the log rate-ratio vector in the row space of the stoichiometric matrix (our own). Orthogonality to the cycle kernel ker(S) then becomes the exact cycle-product-one condition immediately (our own).

**Wikipedia:** [Detailed balance](https://en.wikipedia.org/wiki/Detailed_balance). It says: “at equilibrium, each elementary process is in equilibrium with its reverse process.”

**Sources:**

- Rudolf Wegscheider, Über simultane Gleichgewichte und die Beziehungen zwischen Thermodynamik und Reactionskinetik homogener Systeme (1901)

### Molecular point groups force spectroscopic selection rules

**Remember:** Classifying states by point-group irreps forces forbidden spectroscopic transition integrals to vanish cleanly.

*True by definition.* Rank \#12609. MSC 92E10 (Molecular structure (graph-theoretic methods, methods of differential topology, etc.)). arXiv physics.chem-ph, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A molecule's point group consists of all isometries (rotations, reflections, inversions) fixing its equilibrium nuclear geometry, acting linearly on its molecular orbitals and vibrational modes.

**Problem.** A spectroscopic transition ⟨ψ<sub>f</sub> \| μ \| ψ<sub>i</sub>⟩ vanishes identically unless the tensor product of the initial, operator, and final irreducible representations contains the totally symmetric representation.

**How the definition helps.** Because integration over all space is invariant under every symmetry in the point group, any integrand transforming without a totally symmetric component averages to zero by Schur orthogonality (our own). Computing one character inner product replaces evaluating complicated multi-electron integrals (our own).

**Wikipedia:** [Molecular symmetry](https://en.wikipedia.org/wiki/Molecular_symmetry). It says: “classifying the states of the molecule using the irreducible representations from the character table of the symmetry group of the molecule.”

**Sources:**

- F. Albert Cotton, Chemical Applications of Group Theory (1990)

### Reaction propensities make stochastic kinetics exact

**Remember:** Assigning each reaction channel hazard rate a<sub>j</sub>(x) yields exact exponential jump times with rate a<sub>0</sub> = ∑ a<sub>j</sub>(x).

*True by definition.* Rank \#13215. MSC 92E20 (Classical flows, reactions, etc. in chemistry), 92C42. arXiv q-bio.MN, physics.chem-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a well-mixed system of molecular counts x, the propensity a<sub>j</sub>(x) of reaction channel j is its instantaneous hazard rate, so a<sub>j</sub>(x) dt is the probability that reaction j fires in \[t, t + dt).

**Problem.** In Gillespie's stochastic simulation algorithm, the waiting time τ to the next reaction is exponential with rate a<sub>0</sub>(x) = ∑ a<sub>j</sub>(x) and independently selects channel j with probability a<sub>j</sub>(x)/a<sub>0</sub>(x), sampling the chemical master equation exactly.

**How the definition helps.** Competing independent memoryless reaction channels have a minimum waiting time that is exponential with the summed hazard rate a<sub>0</sub>(x) (our own). By elementary properties of competing exponentials, the winning channel is independent of τ with probability a<sub>j</sub>/a<sub>0</sub>, avoiding time-step discretization errors (our own).

**Wikipedia:** [Gillespie algorithm](https://en.wikipedia.org/wiki/Gillespie_algorithm). It says: “a method for generating statistically exact sample trajectories of certain continuous-time Markov jump processes. It is especially associated with the simulation of coupled chemical reaction systems.”

**Sources:**

- Daniel T. Gillespie, Exact stochastic simulation of coupled chemical reactions (1977)

### Finite phase shifts test pulse-coupled synchrony

**Remember:** A firing shift map F(x) fixing 0 and 1 makes pulse-coupled synchrony stability the check \|F′(0)F′(1)\| &lt; 1.

*Makes the theorem clean to state or prove.* Rank \#12834. MSC 92B25 (Biological rhythms and synchronization), 92C20. arXiv q-bio.NC. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Two identical pulse-coupled oscillators advance uniformly in phase. When one reaches phase one, it fires, resets to zero and moves the other's phase from x to F(x) = x + g(x). The map F is increasing, fixes 0 and 1, and is differentiable on \[0, 1\], one-sided at the ends.

**Problem.** For two such oscillators that advance uniformly between pulses, simultaneous firing attracts nearby phases if \|F′(0)F′(1)\| &lt; 1. It repels nearby phases if this product has absolute value above one.

**How the definition helps.** Each firing sends the phase gap x to 1 − F(x) (our own). Two firings give the map x ↦ 1 − F(1 − F(x)), whose derivative at zero is F′(1)F′(0) by the chain rule (our own). A derivative of absolute value below one attracts nearby gaps, and above one repels them (our own). A first-order approximation in pulse strength can give the wrong stability prediction.

**Paper or page:** [Infinitesimal phase response functions can be misleading](https://arxiv.org/abs/2302.08392). It says: “Synchrony is g-attracting if \|(1 + ∂g/∂φ(0, ε))(1 + ∂g/∂φ(1, ε))\| &lt; 1,”

**Sources:**

- [Infinitesimal phase response functions can be misleading](https://arxiv.org/abs/2302.08392)

### KPP traveling-wave speed is fixed by its linear tail

**Remember:** Seeking fronts u(x − ct) of u<sub>t</sub> = Du<sub>xx</sub> + ru(1 − u) linearizes the leading tail to force minimal speed 2√(rD).

*True by definition.* Rank \#11641. MSC 92D25 (Population dynamics (general)), 92D15. arXiv q-bio.PE, math.AP. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A traveling-wave solution of the Fisher–KPP equation u<sub>t</sub> = D u<sub>xx</sub> + r u(1 − u) has the moving-frame form u(x, t) = U(x − ct) connecting the invaded state U(−∞) = 1 to the uninvaded state U(+∞) = 0.

**Problem.** Nonnegative monotone traveling fronts exist if and only if wave speed c ≥ 2√(rD), and compactly supported initial populations spread asymptotically at the minimal speed c\* = 2√(rD).

**How the definition helps.** Linearizing D U'' + c U' + r U(1 − U) = 0 around U = 0 gives characteristic roots (−c ± √(c² − 4rD))/(2D), which become oscillatory and force negative population densities whenever c &lt; 2√(rD) (our own). For c ≥ 2√(rD), phase-plane trapping establishes a monotone front, while comparison proves selection of c\* (our own).

**Wikipedia:** [KPP–Fisher equation](https://en.wikipedia.org/wiki/KPP%E2%80%93Fisher_equation). It says: “a kind of reaction–diffusion system that can be used to model population growth and wave propagation.”

**Sources:**

- R. A. Fisher, The wave of advance of advantageous genes (1937)
- A. Kolmogorov, I. Petrovsky and N. Piskunov, Étude de l'équation de la diffusion avec croissance de la quantité de matière et son application à un problème biologique (1937)
