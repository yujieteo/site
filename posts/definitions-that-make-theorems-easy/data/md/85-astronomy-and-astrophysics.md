### Redshift factors multiply

**Remember:** Defining the redshift factor 1 + z as received over emitted wavelength makes sequential shifts multiply cleanly.

*True by definition.* Rank \#2640. MSC 85A40 (Astrophysical cosmology). arXiv astro-ph.CO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The redshift factor 1 + z is the received wavelength divided by the emitted wavelength, a ratio used instead of the fractional change z.

**Problem.** Along one light path, the total redshift factor equals the product of the factors on consecutive parts, when the same observer measures at each shared endpoint.

**How the definition helps.** Ratios multiply because the wavelength at each shared endpoint appears once above and once below and cancels (our own). Predicting each ratio from motion or cosmic expansion needs a separate physical calculation.

**Wikipedia:** [Redshift](https://en.wikipedia.org/wiki/Redshift). It says: “corresponding to the fractional change in wavelength (positive for redshifts, negative for blueshifts), and by the wavelength ratio 1 + z”

**Sources:** none listed.

### Eccentric anomaly algebraizes Kepler's time law

**Remember:** Eccentric anomaly E on the auxiliary circle integrates Kepler's area law directly into M = E − e sin E.

*True by definition.* Rank \#3189. MSC 85A05 (Galactic and stellar dynamics), 70F15, 70M20. arXiv astro-ph.EP. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For an elliptic Kepler orbit of eccentricity e, the eccentric anomaly E is the central angle from periapsis to the point on the circumscribed auxiliary circle obtained by projecting the orbiting body perpendicular to the major axis. Mean anomaly M = 2π(t − t₀)/T grows linearly with time.

**Problem.** The swept area integral of Kepler's second law evaluates in closed elementary form to Kepler's equation M = E − e sin E, avoiding elliptic integrals for time as a function of orbital position.

**How the definition helps.** Vertical scaling from the auxiliary circle to the ellipse preserves area ratios, so the focal sector area is simply a circular sector minus a triangle, giving (E − e sin E)/2 of the total area (our own). Inverting the transcendental equation for E(M) moves all remaining work into a single 1D root-finding step (our own).

**Wikipedia:** [Eccentric anomaly](https://en.wikipedia.org/wiki/Eccentric_anomaly). It says: “It is the angle measured at the center of the ellipse between the periapsis and the point on the auxiliary circle projected from the orbiting body perpendicular to the apse line.”

**Sources:**

- J. Kepler, Astronomia nova (1609)
- C. D. Murray and S. F. Dermott, Solar System Dynamics (1999)

### Scale height reduces hydrostatics to exponential decay

**Remember:** Scale height H = k<sub>B</sub> T/(mg) turns isothermal hydrostatic balance into pure decay P(z) = P₀ exp(−z/H).

*True by definition.* Rank \#7596. MSC 85A20 (Planetary atmospheres), 86A10. arXiv astro-ph.EP, physics.ao-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For an atmosphere of mean molecular mass m, temperature T, and gravitational acceleration g, the pressure scale height is H = k<sub>B</sub> T/(mg), the altitude increase over which pressure drops by a factor of e.

**Problem.** In hydrostatic balance with constant gravity, temperature, and composition, ideal-gas atmospheric pressure falls strictly exponentially with height: P(z) = P₀ exp(−z/H).

**How the definition helps.** Combining hydrostatic balance dP/dz = −ρg with the ideal gas law ρ = mP/(k<sub>B</sub> T) gives dP/P = −dz/H (our own). Integrating immediately yields P(z) = P₀ exp(−z/H), with all thermodynamic and planetary constants collapsed into the single length H (our own).

**Wikipedia:** [Scale height](https://en.wikipedia.org/wiki/Scale_height). It says: “For planetary atmospheres, scale height is the increase in altitude for which the atmospheric pressure decreases by a factor of e.”

**Sources:**

- R. T. Pierrehumbert, Principles of Planetary Climate (2010)

### Distance modulus adds to magnitude

**Remember:** Magnitudes go as −2.5 log₁₀ F, so distance modulus 5 log₁₀(D/10 pc) turns inverse-square dimming into addition.

*True by definition.* Rank \#8903. MSC 85A04 (General questions in astronomy and astrophysics). arXiv astro-ph.SR, astro-ph.GA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Magnitude is −2.5 log₁₀ of flux plus a constant: apparent magnitude uses the observed flux, absolute magnitude the flux at 10 parsecs. Luminosity distance D is the distance for which inverse-square dilution of the luminosity L gives the observed flux F = L/(4πD²). The distance modulus is 5 log₁₀(D/(10 parsecs)).

**Problem.** Sum the light over all wavelengths and assume transparent propagation. Apparent magnitude equals absolute magnitude plus the distance modulus.

**How the definition helps.** The flux falls by the factor (D/(10 parsecs))² from 10 parsecs to D (our own). The logarithm in the magnitude turns this factor into the added term 5 log₁₀(D/(10 parsecs)) (our own).

**Wikipedia:** [Distance modulus](https://en.wikipedia.org/wiki/Distance_modulus). It says: “the observed brightness of a light source is related to its distance by the inverse square law”

**Sources:** none listed.

### Effective temperature straightens H–R radius lines

**Remember:** Defining T<sub>eff</sub> by L = 4πR²σT<sub>eff</sub>⁴ makes constant-radius stars trace slope-4 lines in log L vs log T<sub>eff</sub>.

*True by definition.* Rank \#12553. MSC 85A04 (General questions in astronomy and astrophysics), 85A15. arXiv astro-ph.SR. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The effective temperature T<sub>eff</sub> of a spherical star of radius R and bolometric luminosity L is the temperature of a black body of the same area radiating the same total power, so L = 4πR²σT<sub>eff</sub>⁴ with σ the Stefan–Boltzmann constant.

**Problem.** Regardless of non-blackbody absorption lines or atmospheric opacity details, stars of fixed radius R lie on exact straight lines of slope 4 in the logarithmic Hertzsprung–Russell diagram (log L versus log T<sub>eff</sub>).

**How the definition helps.** Taking logarithms of the defining identity L = 4πR²σT<sub>eff</sub>⁴ yields log L = 4 log T<sub>eff</sub> + 2 log R + log(4πσ), which is linear with universal slope 4 (our own). Inferring T<sub>eff</sub> and L from observed spectra and distances carries the atmospheric physics.

**Wikipedia:** [Effective temperature](https://en.wikipedia.org/wiki/Effective_temperature). It says: “The effective temperature (aka ET) of a body such as a star or planet is the temperature of a black body that would emit the same total energy as electromagnetic radiation.”

**Sources:**

- B. W. Carroll and D. A. Ostlie, An Introduction to Modern Astrophysics (2007)

### Parsec inverts small parallax angles

**Remember:** Defining 1 parsec as the distance where 1 AU subtends 1 arcsecond turns parallax distance into d = 1/p.

*True by definition.* Rank \#13285. MSC 85A04 (General questions in astronomy and astrophysics). arXiv astro-ph.SR, astro-ph.GA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A parsec is the distance at which a baseline of one astronomical unit subtends a parallax angle of one arcsecond (1/3600 of a degree). For any distant star, its annual trigonometric parallax p is the half-angle of its apparent yearly ellipse measured in arcseconds.

**Problem.** In the small-angle regime valid for every star outside the Solar System, the distance in parsecs equals the reciprocal of the parallax angle in arcseconds: d = 1/p.

**How the definition helps.** By trigonometry, d = (1 AU)/tan(p), and for tiny angles tan(p) ≈ p in radians (our own). Choosing 1 parsec = (1 AU)/(1 arcsecond in radians) sets the proportionality constant to exactly 1, leaving d = 1/p (our own). Measuring micro-arcsecond stellar shifts accurately is where the observational work lies.

**Wikipedia:** [Parsec](https://en.wikipedia.org/wiki/Parsec). It says: “The parsec unit is obtained by the use of parallax and trigonometry, and is defined as the distance at which 1 au subtends an angle of one arcsecond (1/3600 of a degree).”

**Sources:**

- F. W. Dyson, The Distribution in Space of the Stars in Carrington's Circumpolar Catalogue (1913)

### Bond albedo fixes planetary equilibrium temperature

**Remember:** Bond albedo A<sub>B</sub> sums reflected light over all wavelengths and angles, fixing T<sub>eq</sub> ∝ (1 − A<sub>B</sub>)<sup>(1/4)</sup>.

*True by definition.* Rank \#13301. MSC 85A20 (Planetary atmospheres), 85A04. arXiv astro-ph.EP. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Bond albedo A<sub>B</sub> of a planet is the fraction of total bolometric electromagnetic power incident from its star that is scattered back into space, integrated over all wavelengths and all outgoing phase angles.

**Problem.** For a rapidly rotating spherical planet of radius R at distance a from a star of luminosity L with no internal heat, radiative energy balance immediately fixes its effective equilibrium temperature to T<sub>eq</sub> = \[(1 − A<sub>B</sub>)L/(16πσa²)\]<sup>(1/4)</sup>, independent of planet radius R.

**How the definition helps.** By definition of A<sub>B</sub>, the absorbed power is (1 − A<sub>B</sub>)(πR²)(L/(4πa²)), while radiated power is 4πR²σT<sub>eq</sub>⁴ (our own). Equating them cancels R² and solves immediately for T<sub>eq</sub> (our own). Computing A<sub>B</sub> from surface and cloud scattering across all angles holds the physical complexity.

**Wikipedia:** [Bond albedo](https://en.wikipedia.org/wiki/Bond_albedo). It says: “Because the Bond albedo accounts for all of the light scattered from a body at all wavelengths and all phase angles, it is a necessary quantity for determining how much energy a body absorbs.”

**Sources:**

- G. P. Bond, On the Light of the Moon and of the Planet Jupiter (1861)

### Scalar virial moment links kinetic and binding energy

**Remember:** Scalar inertia moment I = ½ ∑ m<sub>k</sub> r<sub>k</sub>² obeys Ï = 2K + U, so bound stellar systems satisfy 2⟨K⟩ + ⟨U⟩ = 0.

*Makes the theorem clean to state or prove.* Rank \#2417. MSC 85A05 (Galactic and stellar dynamics), 85A15. arXiv astro-ph.GA, astro-ph.SR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a system of gravitating particles with masses m<sub>k</sub> and positions r<sub>k</sub>, the scalar moment of inertia is I = ½ ∑ m<sub>k</sub> \|r<sub>k</sub>\|² and the virial is ∑ F<sub>k</sub> · r<sub>k</sub>.

**Problem.** In any bound, steady self-gravitating system such as a star cluster, galaxy, or ideal-gas star, twice the time-averaged kinetic energy plus the gravitational potential energy equals zero: 2⟨K⟩ + ⟨U⟩ = 0, implying negative heat capacity.

**How the definition helps.** Differentiating I twice yields Ï = 2K + ∑ F<sub>k</sub> · r<sub>k</sub>; because Newtonian gravity is homogeneous of degree −1, Euler's theorem gives ∑ F<sub>k</sub> · r<sub>k</sub> = U (our own). Time-averaging Ï = 0 for a bounded system then gives 2⟨K⟩ + ⟨U⟩ = 0 immediately (our own).

**Wikipedia:** [Virial theorem](https://en.wikipedia.org/wiki/Virial_theorem). It says: “In mechanics, the virial theorem provides a general equation that relates the average over time of the total kinetic energy of a stable system of discrete particles, bound by a conservative force, with that of the total potential energy of the system.”

**Sources:**

- R. Clausius, On a mechanical theorem applicable to heat (1870)
- J. Binney and S. Tremaine, Galactic Dynamics (2008)

### Specific intensity stays invariant along vacuum rays

**Remember:** Specific intensity I\_ν is power per area, frequency, and solid angle, staying constant along vacuum rays.

*True by definition.* Rank \#3774. MSC 85A25 (Radiative transfer in astronomy and astrophysics). arXiv astro-ph.SR, astro-ph.HE. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Specific intensity (spectral radiance) I\_ν is the electromagnetic energy crossing a unit area perpendicular to the ray per unit time, per unit frequency, and per unit solid angle.

**Problem.** For radiation propagating freely through empty space without absorption, emission, or scattering, specific intensity I\_ν is strictly constant along every light ray, even though total flux falls as 1/r².

**How the definition helps.** Consider the beam linking two small areas dA₁ and dA₂ separated by distance r: the solid angles they subtend are dΩ₁ = dA₂/r² and dΩ₂ = dA₁/r², so the geometric étendue dA₁ dΩ₁ = dA₂ dΩ₂ is invariant (our own). Energy conservation therefore forces I\_ν(1) = I\_ν(2) directly (our own).

**Wikipedia:** [Spectral radiance](https://en.wikipedia.org/wiki/Spectral_radiance). It says: “In radiometry, spectral radiance or specific intensity is the radiance of a surface per unit frequency or wavelength, depending on whether the spectrum is taken as a function of frequency or of wavelength.”

**Sources:**

- S. Chandrasekhar, Radiative Transfer (1960)
- G. B. Rybicki and A. P. Lightman, Radiative Processes in Astrophysics (1979)

### Magnetic flux stays frozen into ideal plasma

**Remember:** Magnetic flux Φ<sub>B</sub> = ∫<sub>S</sub> B·dA through a comoving surface obeys dΦ<sub>B</sub>/dt = 0 in ideal MHD (Alfvén's theorem).

*True by definition.* Rank \#3934. MSC 85A30 (Hydrodynamic and hydromagnetic problems in astronomy and astrophysics). arXiv astro-ph.SR, astro-ph.HE. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The magnetic flux Φ<sub>B</sub>(t) = ∫<sub>S(t)</sub> B · dA is the surface integral of the magnetic field through a material surface S(t) carried along by a conducting fluid of velocity v.

**Problem.** In ideal magnetohydrodynamics (infinite conductivity, so E + v × B = 0), the magnetic flux Φ<sub>B</sub>(t) through every comoving fluid surface is strictly constant in time, forcing magnetic field lines to move frozen into the plasma without changing topology.

**How the definition helps.** Combining Faraday's law ∂B/∂t = −∇ × E with the ideal Ohm condition E = −v × B gives ∂B/∂t = ∇ × (v × B), which is the exact vanishing of the convective derivative of the 2-form B · dA, so dΦ<sub>B</sub>/dt = 0 by Stokes's theorem (our own).

**Wikipedia:** [Alfvén's theorem](https://en.wikipedia.org/wiki/Alfv%C3%A9n%27s_theorem). It says: “In ideal magnetohydrodynamics, Alfvén's theorem, or the frozen-in flux theorem, states that electrically conducting fluids and embedded magnetic fields are constrained to move together in the limit of large magnetic Reynolds numbers.”

**Sources:**

- H. Alfvén, On the existence of electromagnetic-hydrodynamic waves (1943)

### Comoving distances stay fixed

**Remember:** Comoving distance divides proper distance by the cosmic scale factor a(t), freezing Hubble-flow separations.

*True by definition.* Rank \#4079. MSC 85A40 (Astrophysical cosmology). arXiv astro-ph.CO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Comoving distance is proper distance on a constant cosmic time slice divided by the scale factor, the common factor by which expansion stretches every length.

**Problem.** Suppose space looks the same at every point and in every direction at each cosmic time. Two observers following the common expansion stay at constant comoving distance.

**How the definition helps.** When space looks the same everywhere and in every direction, the spatial metric is a fixed metric times the square of the scale factor (our own). So the proper distance between observers following the expansion is the scale factor times a constant, and dividing leaves the constant (our own).

**Wikipedia:** [Comoving and proper distances](https://en.wikipedia.org/wiki/Comoving_and_proper_distances). It says: “Comoving distance factors out the expansion of the universe, giving a distance that does not change in time except due to local factors”

**Sources:** none listed.

### Optical depths add along rays

**Remember:** Optical depth τ = −ln(transmission) turns multiplied beam losses across layers into simple addition along rays.

*True by definition.* Rank \#4498. MSC 85A25 (Radiative transfer in astronomy and astrophysics). arXiv astro-ph.SR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Optical depth is minus the natural logarithm of transmission, the fraction of a beam's intensity at one wavelength that survives a region, for positive transmission. The logarithm turns multiplied fractions into added depths (our own).

**Problem.** If successive regions only remove light from this beam, their optical depths add.

**How the definition helps.** When regions only remove light, the beam leaving one region is the input to the next, so transmissions multiply and their logarithms add (our own). With loss proportional to intensity, the optical depth is the integral of the local loss coefficient (our own).

**Wikipedia:** [Optical depth](https://en.wikipedia.org/wiki/Optical_depth). It says: “the transmitted flux decays exponentially with optical depth”

**Sources:** none listed.

### Jeans length splits acoustic waves from collapse

**Remember:** Jeans length λ<sub>J</sub> = c<sub>s</sub>√(π/(Gρ)) turns gravitational dispersion ω² = c<sub>s</sub>²k² − 4πGρ into collapse iff λ &gt; λ<sub>J</sub>.

*True by definition.* Rank \#5242. MSC 85A15 (Galactic and stellar structure), 85A30. arXiv astro-ph.GA, astro-ph.SR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a self-gravitating gas of sound speed c<sub>s</sub> and mean density ρ, the Jeans length is λ<sub>J</sub> = c<sub>s</sub> √(π/(Gρ)), the scale at which sound-crossing time matches gravitational free-fall time.

**Problem.** Linear density waves of wavelength λ in a uniform self-gravitating medium oscillate stably when λ &lt; λ<sub>J</sub> and grow exponentially toward gravitational collapse when λ &gt; λ<sub>J</sub>.

**How the definition helps.** Writing wave number k = 2π/λ turns the linearized Euler–Poisson dispersion relation ω² = c<sub>s</sub>²k² − 4πGρ into ω² = 4πGρ((λ<sub>J</sub>/λ)² − 1), whose sign flips immediately at λ = λ<sub>J</sub> (our own). Linearizing self-gravitating hydrodynamics supplies the dispersion relation.

**Wikipedia:** [Jeans instability](https://en.wikipedia.org/wiki/Jeans_instability). It says: “In general, the cloud is unstable if it is either very massive at a given temperature or very cool at a given mass; under these circumstances, the gas pressure gradient cannot overcome gravitational force, and the cloud will collapse.”

**Sources:**

- J. H. Jeans, The Stability of a Spherical Nebula (1902)

### Equation-of-state ratio fixes cosmic energy dilution

**Remember:** Equation-of-state w = P/ε gives exact cosmic dilution ε ∝ a<sup>(−3(1+w))</sup> and acceleration iff w &lt; −1/3.

*True by definition.* Rank \#5385. MSC 85A40 (Astrophysical cosmology), 83C56. arXiv astro-ph.CO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In cosmology, the equation-of-state parameter w = P/ε of a homogeneous perfect fluid is the dimensionless ratio of its pressure P to its energy density ε.

**Problem.** For any cosmic component with constant w, relativistic energy conservation gives exact scaling ε(a) ∝ a<sup>(−3(1+w))</sup> (so matter scales as a⁻³, radiation as a⁻⁴, vacuum energy as a⁰), and a single fluid drives accelerating expansion if and only if w &lt; −1/3.

**How the definition helps.** Substituting P = wε turns fluid conservation ε̇ + 3(ȧ/a)(ε + P) = 0 into dε/ε = −3(1 + w) da/a, which integrates directly to ε ∝ a<sup>(−3(1+w))</sup>, while the acceleration term −(ε + 3P) = −ε(1 + 3w) flips sign at w = −1/3 (our own).

**Wikipedia:** [Equation of state (cosmology)](https://en.wikipedia.org/wiki/Equation_of_state_%28cosmology%29). It says: “In cosmology, the equation of state of a perfect fluid is characterized by a dimensionless number w, equal to the ratio of its pressure p to its energy density ε”

**Sources:**

- S. Weinberg, Cosmology (2008)

### Source function turns radiative transfer into relaxation

**Remember:** Source function S\_ν = j\_ν/α\_ν with optical depth τ\_ν collapses radiative transfer to dI\_ν/dτ\_ν = −I\_ν + S\_ν.

*True by definition.* Rank \#5970. MSC 85A25 (Radiative transfer in astronomy and astrophysics). arXiv astro-ph.SR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In an absorbing and emitting medium with absorption coefficient α\_ν &gt; 0 and emission coefficient j\_ν, the source function is their ratio S\_ν = j\_ν/α\_ν.

**Problem.** Along any ray parametrized by optical depth dτ\_ν = α\_ν ds, the steady radiative transfer equation takes the universal first-order linear form dI\_ν/dτ\_ν = −I\_ν + S\_ν, giving I\_ν(τ) = I\_ν(0)e⁻τ + S\_ν(1 − e⁻τ) for constant S\_ν.

**How the definition helps.** Dividing dI\_ν/ds = −α\_ν I\_ν + j\_ν by α\_ν substitutes both dτ\_ν and S\_ν at once, leaving a constant-coefficient relaxation equation solved immediately by the integrating factor e<sup>τ</sup> (our own). Determining S\_ν when scattering couples directions carries the hard physics.

**Wikipedia:** [Source function](https://en.wikipedia.org/wiki/Source_function). It says: “The source function is a characteristic of a stellar atmosphere, and in the case of no scattering of photons, describes the ratio of the emission coefficient to the absorption coefficient.”

**Sources:**

- G. B. Rybicki and A. P. Lightman, Radiative Processes in Astrophysics (1979)

### Laplace–Runge–Lenz vector derives Kepler conics algebraically

**Remember:** Conserved Laplace–Runge–Lenz vector A = p × L − GMm²r̂ gives conic orbits r = p/(1 + e cos θ) by one dot product.

*True by definition.* Rank \#6127. MSC 85A05 (Galactic and stellar dynamics). arXiv astro-ph.EP, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a mass m orbiting a central mass M under inverse-square gravity, the Laplace–Runge–Lenz vector is A = p × L − GMm² r̂, where p is momentum, L = r × p is angular momentum, and r̂ = r/\|r\|.

**Problem.** Every bound or unbound trajectory in an inverse-square central force is a conic section r = (L²/(GMm²))/(1 + e cos θ) with focus at the origin and fixed periapsis direction, derived without solving any differential equation.

**How the definition helps.** Once dA/dt = 0 is checked from the inverse-square law, dotting A with r uses r · (p × L) = L² to give A r cos θ = L² − GMm² r, which rearranges immediately to the polar conic equation (our own). Verifying conservation of A concentrates the calculus into one vector derivative.

**Wikipedia:** [Laplace–Runge–Lenz vector](https://en.wikipedia.org/wiki/Laplace%E2%80%93Runge%E2%80%93Lenz_vector). It says: “For two bodies interacting by Newtonian gravity, the LRL vector is a constant of motion, meaning that it is the same no matter where it is calculated on the orbit; equivalently, the LRL vector is said to be conserved.”

**Sources:**

- P.-S. Laplace, Traité de mécanique céleste (1799)
- H. Goldstein, C. Poole, and J. Safko, Classical Mechanics (2002)

### Orbit constants give stellar equilibria

**Remember:** Orbit constants stay fixed along stellar trajectories, so any smooth function of them solves steady equilibria.

*True by definition.* Rank \#6253. MSC 85A05 (Galactic and stellar dynamics). arXiv astro-ph.GA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An orbit constant, such as energy, is a function of position and velocity that keeps the same value all along each star’s orbit. The distribution of stars is their density in position and velocity.

**Problem.** In a time-independent gravitational field, every distribution that is a smooth function of orbit constants solves the steady collisionless Boltzmann equation. This equation says the distribution stays constant along each star's orbit when encounters are negligible.

**How the definition helps.** Each orbit constant is unchanged along an orbit, so by the chain rule any function of them is too (our own). The work lies in finding the orbit constants, and if the stars make the field, their density must also reproduce it.

**Wikipedia:** [Jeans's theorem](https://en.wikipedia.org/wiki/Jeans%27s_theorem). It says: “any function of the integrals is a steady-state solution”

**Sources:** none listed.

### Potential temperature stays constant in adiabatic motion

**Remember:** Potential temperature θ = T(P₀/P)^(R/c<sub>p</sub>) stays conserved adiabatically, reducing dry stability to ∂θ/∂z &gt; 0.

*True by definition.* Rank \#6701. MSC 85A20 (Planetary atmospheres), 86A10, 92F05. arXiv astro-ph.EP, physics.geo-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The potential temperature θ = T(P₀/P)^(R/c<sub>p</sub>) of an ideal-gas parcel at pressure P and temperature T is the temperature it would reach if compressed or expanded adiabatically to a fixed reference pressure P₀.

**Problem.** A dry air parcel moving without heat exchange conserves θ strictly, so an atmosphere is stable against dry vertical convection if and only if ∂θ/∂z &gt; 0.

**How the definition helps.** Because T P^(−R/c<sub>p</sub>) is invariant along reversible adiabats (a monotonic function of specific entropy), a displaced parcel keeps its initial θ (our own). Comparing its density at the new height with surroundings reduces to comparing θ values directly, giving ∂θ/∂z &gt; 0 (our own).

**Wikipedia:** [Potential temperature](https://en.wikipedia.org/wiki/Potential_temperature). It says: “The potential temperature of a parcel of fluid at pressure P is the temperature that the parcel would attain if adiabatically brought to a standard reference pressure P0”

**Sources:**

- J. R. Holton and G. J. Hakim, An Introduction to Dynamic Meteorology (2012)

### Eddington ratios compare accelerations

**Remember:** Eddington luminosity 4πGMc/κ cancels 1/r² geometry so radiation push over gravity equals L/L<sub>Edd</sub> everywhere.

*True by definition.* Rank \#7914. MSC 85A25 (Radiative transfer in astronomy and astrophysics). arXiv astro-ph.SR, astro-ph.HE. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a spherical source of mass M, the Eddington luminosity 4πGMc/κ is the radiated power at which light's outward push on gas balances gravity. Here κ is the opacity, the effective area per unit mass that light pushes on, and both push and pull fall as 1/r².

**Problem.** Outside a spherical source, use Newtonian gravity and assume constant luminosity and opacity. The ratio of radiation acceleration to gravity equals the ratio of luminosity to Eddington luminosity.

**How the definition helps.** Radiation acceleration κL/(4πr²c) divided by gravity GM/r² equals L divided by 4πGMc/κ, since the r² cancels (our own). The physical work establishes these two acceleration laws for the gas.

**Wikipedia:** [Eddington luminosity](https://en.wikipedia.org/wiki/Eddington_luminosity). It says: “The limit is obtained by setting the outward radiation pressure equal to the inward gravitational force.”

**Sources:** none listed.

### Jacobi integral carves forbidden zones in three-body flow

**Remember:** Defining C<sub>J</sub> = 2Ω − v² in the corotating binary frame confines every three-body orbit strictly to 2Ω ≥ C<sub>J</sub>.

*True by definition.* Rank \#8070. MSC 85A05 (Galactic and stellar dynamics). arXiv astro-ph.EP, astro-ph.SR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In the circular restricted three-body problem viewed in the frame rotating with the two primaries, let Ω(x, y, z) be the combined gravitational plus centrifugal potential and v the corotating speed. The Jacobi integral is C<sub>J</sub> = 2Ω − v².

**Problem.** Although individual energy and angular momentum are not conserved, every test particle stays confined to the Hill region 2Ω(x, y, z) ≥ C<sub>J</sub>, immediately defining zero-velocity surfaces and binary Roche lobes.

**How the definition helps.** Coriolis acceleration is perpendicular to v and does no work, so v · dv/dt = v · ∇Ω makes C<sub>J</sub> = 2Ω − v² exact and constant along orbits (our own). Since v² ≥ 0, the allowed region 2Ω ≥ C<sub>J</sub> follows in one line (our own).

**Wikipedia:** [Jacobi integral](https://en.wikipedia.org/wiki/Jacobi_integral). It says: “In celestial mechanics, Jacobi's integral (also known as the Jacobi integral or Jacobi constant) is the only known conserved quantity for the circular restricted three-body problem.”

**Sources:**

- C. G. J. Jacobi, Sur le mouvement d'un point et sur un cas particulier du problème des trois corps (1836)

### Alfvén velocity casts magnetic waves as taut strings

**Remember:** Defining Alfvén speed v<sub>A</sub> = B/√(μ₀ρ) turns transverse MHD perturbations into dispersionless string waves ω = k·v<sub>A</sub>.

*True by definition.* Rank \#8495. MSC 85A30 (Hydrodynamic and hydromagnetic problems in astronomy and astrophysics). arXiv astro-ph.SR, astro-ph.HE. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In a conducting plasma of mass density ρ threaded by magnetic field B, the Alfvén velocity is v<sub>A</sub> = B/√(μ₀ρ), matching the wave speed √(tension/density) of a string with magnetic tension B²/μ₀.

**Problem.** Incompressible transverse perturbations of a uniform magnetized plasma obey the exact dispersionless wave equation ∂²u/∂t² = (v<sub>A</sub> · ∇)²u, propagating without distortion at speed \|v<sub>A</sub>\| along field lines.

**How the definition helps.** Eliminating the magnetic perturbation from linearized ideal MHD couples magnetic tension B²/μ₀ to plasma inertia ρ, collapsing the system into a 1D wave equation with characteristic speed v<sub>A</sub> (our own). Non-ideal resistivity or compressibility adds dispersion beyond this core balance.

**Wikipedia:** [Alfvén wave](https://en.wikipedia.org/wiki/Alfv%C3%A9n_wave). It says: “The characteristic speed of these waves—the Alfvén velocity—depends on the magnetic field strength and the plasma density, making these waves an important diagnostic tool for magnetized plasma environments.”

**Sources:**

- H. Alfvén, Existence of electromagnetic-hydrodynamic waves (1942)

### Stokes vectors make incoherent polarization additive

**Remember:** Stokes parameters (I, Q, U, V) encode polarization as intensities so incoherent beams simply add as vectors.

*True by definition.* Rank \#9631. MSC 85A25 (Radiative transfer in astronomy and astrophysics), 85A04. arXiv astro-ph.IM, astro-ph.SR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Stokes vector (I, Q, U, V) describes a radiation beam by four quadratic intensity combinations: total intensity I, linear polarization differences Q and U along bases 45° apart, and circular polarization difference V.

**Problem.** When independent incoherent electromagnetic beams overlap, the Stokes vector of the combined beam equals the sum of their individual Stokes vectors, and every linear optical medium acts by a 4 × 4 Mueller matrix.

**How the definition helps.** Cross-terms between electric fields of independent incoherent beams average to zero in quadratic intensity measurements, so intensities—and thus their linear combinations I, Q, U, V—simply add (our own). Computing Mueller matrices for magnetized plasmas or scattering atmospheres holds the physics.

**Wikipedia:** [Stokes parameters](https://en.wikipedia.org/wiki/Stokes_parameters). It says: “They were defined by George Gabriel Stokes in 1851, as a mathematically convenient alternative to the more common description of incoherent or partially polarized radiation in terms of its total intensity (I), (fractional) degree of polarization (p), and the shape parameters of the polarization ellipse.”

**Sources:**

- G. G. Stokes, On the composition and resolution of streams of polarized light from different sources (1852)
- S. Chandrasekhar, Radiative Transfer (1960)

### Density contrast isolates cosmic structure growth

**Remember:** Density contrast δ = (ρ − ρ̄)/ρ̄ divides out cosmic expansion so linear matter perturbations grow as δ ∝ a.

*True by definition.* Rank \#9764. MSC 85A40 (Astrophysical cosmology), 85A35. arXiv astro-ph.CO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The density contrast δ(x, t) = (ρ(x, t) − ρ̄(t))/ρ̄(t) is the dimensionless fractional excess of local matter density ρ over the cosmic mean density ρ̄(t).

**Problem.** Linearizing pressureless self-gravity in an expanding universe yields a homogeneous ODE for δ(t) alone, δ̈ + 2Hδ̇ − 4πGρ̄δ = 0, giving clean algebraic power-law growth δ ∝ a in a flat matter-dominated universe.

**How the definition helps.** Dividing local density by ρ̄(t) ∝ a⁻³ cancels the background Hubble dilution before perturbation, decoupling the temporal growth factor D(t) from comoving position x (our own). Nonlinear collapse once \|δ\| ≳ 1 requires N-body simulations or spherical collapse.

**Wikipedia:** [Density contrast](https://en.wikipedia.org/wiki/Density_contrast). It says: “Density contrast is a parameter used in galaxy formation to indicate where there are local enhancements in matter density.”

**Sources:**

- P. J. E. Peebles, The Large-Scale Structure of the Universe (1980)

### Enclosed mass fixes the domain of stellar structure

**Remember:** Enclosed mass m(r) puts any evolving star on the fixed interval \[0, M\] with mass continuity built in.

*True by definition.* Rank \#11758. MSC 85A15 (Galactic and stellar structure). arXiv astro-ph.SR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In a spherical star of total mass M, the Lagrangian mass coordinate m(r) = ∫₀ʳ 4πr′²ρ(r′) dr′ is the cumulative mass enclosed within radius r, replacing radius r as the independent variable.

**Problem.** Even as a star expands, contracts, or pulsates over orders of magnitude in radius R(t), the stellar structure equations remain a boundary-value problem on the fixed interval 0 ≤ m ≤ M with mass continuity automatically satisfied.

**How the definition helps.** By the chain rule dr/dm = 1/(4πr²ρ), mass continuity is built into the coordinate map and the moving outer boundary r = R(t) becomes the fixed endpoint m = M (our own). Solving the coupled pressure, energy, and transport ODEs across \[0, M\] carries the remaining physics.

**Wikipedia:** [Stellar structure](https://en.wikipedia.org/wiki/Stellar_structure). It says: “where m(r) is the cumulative mass inside the shell at r and G is the gravitational constant. The cumulative mass increases with radius according to the mass continuity equation”

**Sources:**

- R. Kippenhahn, A. Weigert, and A. Weiss, Stellar Structure and Evolution (2012)

### Bondi radius pins the transonic accretion rate

**Remember:** Bondi radius r<sub>B</sub> = 2GM/c<sub>s</sub>² matches escape and sound speeds, fixing the unique transonic spherical accretion rate.

*True by definition.* Rank \#12170. MSC 85A30 (Hydrodynamic and hydromagnetic problems in astronomy and astrophysics). arXiv astro-ph.HE, astro-ph.GA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For spherical gas accretion onto a mass M embedded in uniform gas of ambient sound speed c<sub>s</sub>, the Bondi radius is r<sub>B</sub> = 2GM/c<sub>s</sub>², the radius where gravitational escape speed equals c<sub>s</sub>.

**Problem.** Scaling radius by r<sub>B</sub> reduces steady adiabatic spherical inflow to a parameter-free critical equation whose unique smooth transonic solution fixes the maximal accretion rate Ṁ<sub>B</sub> = λ(γ) π r<sub>B</sub>² ρ<sub>∞</sub> c<sub>s</sub> ∝ ρ<sub>∞</sub> G²M²/c<sub>s</sub>³.

**How the definition helps.** Writing radial distance in units of r<sub>B</sub> and speed in units of c<sub>s</sub> strips M, G, and c<sub>s</sub> from the Bernoulli and continuity equations, leaving a single dimensionless eigenvalue λ(γ) determined at the sonic saddle point (our own).

**Wikipedia:** [Bondi accretion](https://en.wikipedia.org/wiki/Bondi_accretion). It says: “The Bondi radius comes from setting escape velocity equal to the sound speed and solving for radius. It represents the boundary between subsonic and supersonic infall.”

**Sources:**

- H. Bondi, On spherically symmetrical accretion (1952)

### Pressure coordinates make atmospheric continuity incompressible

**Remember:** Pressure coordinate P eliminates density from hydrostatic mass conservation, yielding ∇<sub>P</sub>·u + ∂ω/∂P = 0.

*True by definition.* Rank \#12668. MSC 85A20 (Planetary atmospheres). arXiv astro-ph.EP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In a hydrostatic planetary atmosphere, isobaric (pressure) coordinates replace geometric altitude z by pressure P as the vertical coordinate, with vertical velocity ω = dP/dt.

**Problem.** Even though planetary air is strongly compressible, mass conservation in hydrostatic pressure coordinates takes the exact divergence-free incompressible form ∇<sub>P</sub> · u + ∂ω/∂P = 0 with no density factor.

**How the definition helps.** Hydrostatic balance dP = −ρg dz means the mass of an atmospheric column element δx δy δz equals (1/g) δx δy \|δP\|, making mass proportional to coordinate volume in (x, y, P) space (our own). Conservation of mass then becomes zero 3D divergence immediately (our own).

**Wikipedia:** [Primitive equations](https://en.wikipedia.org/wiki/Primitive_equations). It says: “the continuity equation, connecting horizontal divergence/convergence to vertical motion under the hydrostatic approximation (dp=−ρdΦ)”

**Sources:**

- A. Eliassen, The quasi-static equations of motion with pressure as independent variable (1949)

### Lens Jacobians give signed magnification

**Remember:** Signed lens magnification is the image-to-source angular area ratio, giving 1/det(J) directly from the lens map.

*True by definition.* Rank \#12851. MSC 85A40 (Astrophysical cosmology). arXiv astro-ph.CO. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A thin lens treats deflection as happening in one plane. Its lens map sends each observed image direction to the direction the source would have without deflection. Signed magnification is the local ratio of image to source angular area, taken negative when the lens map reverses orientation.

**Problem.** Where the derivative of the lens map is invertible, signed magnification equals the reciprocal of its determinant in local angular area coordinates.

**How the definition helps.** Signed magnification is the signed area factor of the inverse lens map. The determinant of a derivative is its signed area factor, and the inverse derivative has reciprocal determinant (our own). Relating the absolute value to a flux ratio also needs conservation of surface brightness, the flux per unit solid angle.

**Wikipedia:** [Gravitational lensing formalism](https://en.wikipedia.org/wiki/Gravitational_lensing_formalism). It says: “The amplification is the inverse of the Jacobian”

**Sources:** none listed.

### Free-fall time depends solely on initial density

**Remember:** Free-fall time t<sub>ff</sub> = √(3π/(32Gρ)) cancels initial radius so every uniform-cloud shell hits center together.

*True by definition.* Rank \#12986. MSC 85A15 (Galactic and stellar structure). arXiv astro-ph.SR, astro-ph.GA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The free-fall time t<sub>ff</sub> = √(3π/(32Gρ₀)) is the collapse duration of a uniform, pressureless spherical mass of initial density ρ₀ under its own Newtonian gravity.

**Problem.** Every concentric shell of a uniform pressureless sphere reaches the center at the exact same instant t<sub>ff</sub>, completely independent of its initial radius r₀.

**How the definition helps.** A radial infall from r₀ is half of a degenerate Kepler ellipse of semimajor axis r₀/2 around enclosed mass M = (4/3)πr₀³ρ₀ (our own). In Kepler's third law t ∝ (r₀³/M)<sup>(1/2)</sup>, r₀³ cancels identically, leaving only density ρ₀ (our own).

**Wikipedia:** [Free-fall time](https://en.wikipedia.org/wiki/Free-fall_time). It says: “As a result, the free-fall time of a test particle at R can be expressed solely in terms of the total mass M interior to it.”

**Sources:**

- F. H. Shu, The Physics of Astrophysics, Vol. II: Gas Dynamics (1992)

### Brightness temperature makes radio transfer linear

**Remember:** Brightness temperature T<sub>b</sub> (I\_ν = 2k<sub>B</sub> T<sub>b</sub> ν²/c²) turns radio radiative transfer into linear temperature decay.

*True by definition.* Rank \#13345. MSC 85A25 (Radiative transfer in astronomy and astrophysics), 85A04. arXiv astro-ph.GA, astro-ph.SR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** At radio frequencies where hν ≪ k<sub>B</sub> T, the brightness temperature T<sub>b</sub> of specific intensity I\_ν is defined by the Rayleigh–Jeans relation I\_ν = 2k<sub>B</sub> T<sub>b</sub> ν²/c², the temperature a blackbody would need to match I\_ν.

**Problem.** Through an isothermal cloud of temperature T and optical depth τ in the Rayleigh–Jeans regime, observed brightness temperature obeys T<sub>b</sub>(τ) = T<sub>b</sub>(0)e⁻τ + T(1 − e⁻τ), giving T<sub>b</sub> ≈ T for thick clouds and T<sub>b</sub> ≈ τT for thin ones.

**How the definition helps.** Because I\_ν and the Rayleigh–Jeans source function B\_ν(T) = 2k<sub>B</sub> T ν²/c² share the exact linear factor 2k<sub>B</sub> ν²/c², dividing the transfer solution by it cancels all frequency constants immediately (our own). Outside the Rayleigh–Jeans limit, Planck's nonlinear exponential breaks this linearity.

**Wikipedia:** [Brightness temperature](https://en.wikipedia.org/wiki/Brightness_temperature). It says: “In particular, it is the temperature at which a black body would have to be in order to duplicate the observed intensity of a grey body object at a frequency ν.”

**Sources:**

- T. L. Wilson, K. Rohlfs, and S. Hüttemeister, Tools of Radio Astronomy (2013)

### Dispersion measure makes pulsar delay quadratic in wavelength

**Remember:** Dispersion measure DM = ∫ n<sub>e</sub> ds collapses interstellar plasma pulse delay into a single term ∝ DM/ν².

*True by definition.* Rank \#13435. MSC 85A30 (Hydrodynamic and hydromagnetic problems in astronomy and astrophysics), 85A04. arXiv astro-ph.HE, astro-ph.GA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The dispersion measure DM = ∫₀ᴰ n<sub>e</sub>(s) ds is the integrated column density of free electrons along the line of sight from a radio pulsar or fast radio burst to the observer.

**Problem.** For radio frequencies ν far above the interstellar plasma frequency, pulse arrival time lags at frequency ν relative to infinite frequency by an amount strictly proportional to DM · ν⁻², letting two frequencies weigh the entire electron column.

**How the definition helps.** In cold ionized plasma, group velocity expands as v<sub>g</sub> ≈ c(1 − ν<sub>p</sub>²/(2ν²)) where ν<sub>p</sub>² ∝ n<sub>e</sub> (our own). Integrating ds/v<sub>g</sub> − ds/c along the path pulls out ν⁻² and leaves exact proportionality to ∫ n<sub>e</sub> ds = DM (our own).

**Wikipedia:** [Pulsar](https://en.wikipedia.org/wiki/Pulsar). It says: “The resulting delay in the arrival of pulses at a range of frequencies is directly measurable as the dispersion measure of the pulse. The dispersion measure is the total column density of free electrons between the observer and the pulsar”

**Sources:**

- D. R. Lorimer and M. Kramer, Handbook of Pulsar Astronomy (2004)

### Oort constants linearize local galactic shear and vorticity

**Remember:** Oort constants A, B split V/R and dV/dR so local galactic shear is 2A, vorticity −2B, and κ² = −4B(A − B).

*True by definition.* Rank \#13460. MSC 85A05 (Galactic and stellar dynamics). arXiv astro-ph.GA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** At galactocentric radius R₀ in an axisymmetric disk with circular speed V(R), the Oort constants are A = ½(V₀/R₀ − dV/dR) and B = −½(V₀/R₀ + dV/dR), evaluated at R₀.

**Problem.** For nearby stars at distance d ≪ R₀ and galactic longitude ℓ, line-of-sight velocity follows v<sub>r</sub> = A d sin(2ℓ) and proper motion follows μ = A cos(2ℓ) + B, while the epicyclic frequency obeys κ² = −4B(A − B).

**How the definition helps.** Writing V/R = A − B and dV/dR = −(A + B) replaces derivatives of the unknown rotation curve by two locally measurable scalars (our own). Expanding nearby circular velocities to first order in d/R₀ then yields the exact double-angle sinusoids directly (our own).

**Wikipedia:** [Oort constants](https://en.wikipedia.org/wiki/Oort_constants). It says: “The Oort constants (discovered by Jan Oort) A and B are empirically derived parameters that characterize the local rotational properties of our galaxy, the Milky Way”

**Sources:**

- J. H. Oort, Observational evidence confirming Lindblad's hypothesis of a rotation of the galactic system (1927)

### Schechter function integrates galaxy light via gamma

**Remember:** Defining galaxy abundance Φ(L) ∝ (L/L\*)<sup>α</sup> exp(−L/L\*) makes total luminosity density exact: Φ\* L\* Γ(α + 2).

*Makes the theorem clean to state or prove.* Rank \#13470. MSC 85A35 (Statistical astronomy), 85A40. arXiv astro-ph.GA, astro-ph.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Schechter luminosity function models galaxy number density per unit luminosity as Φ(L) dL = Φ\* (L/L\*)<sup>α</sup> exp(−L/L\*) d(L/L\*), combining a faint-end power law of slope α with an exponential cutoff above knee luminosity L\*.

**Problem.** Total galaxy luminosity density ∫₀<sup>∞</sup> L Φ(L) dL evaluates in closed form to Φ\* L\* Γ(α + 2), converging if and only if α &gt; −2, while counts above any threshold L<sub>min</sub> reduce directly to the incomplete gamma function.

**How the definition helps.** Substituting x = L/L\* converts every luminosity moment ∫ L<sup>k</sup> Φ(L) dL directly into Euler's gamma integral ∫ x<sup>(α+k)</sup> e<sup>(−x)</sup> dx = Γ(α + k + 1) (our own). Fitting Φ\*, L\*, and α to flux-limited galaxy surveys carries the observational work.

**Wikipedia:** [Luminosity function (astronomy)](https://en.wikipedia.org/wiki/Luminosity_function_%28astronomy%29). It says: “The luminosity function has units of a number density n per unit luminosity and is given by a power law with an exponential cut-off at high luminosity”

**Sources:**

- P. Schechter, An analytic expression for the luminosity function for galaxies (1976)

### Equivalent width is invariant to spectrograph blur

**Remember:** Equivalent width W\_λ = ∫(1 − F\_λ/F<sub>c</sub>) dλ measures removed line area, invariant under spectrograph blur.

*True by definition.* Rank \#13530. MSC 85A25 (Radiative transfer in astronomy and astrophysics), 85A04. arXiv astro-ph.SR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The equivalent width W\_λ of a spectral absorption line is the width of a rectangle reaching zero flux with the same area as the fractional dip below the continuum: W\_λ = ∫(1 − F\_λ/F<sub>c</sub>) dλ.

**Problem.** Convolving a spectrum with any normalized instrumental point-spread function leaves the equivalent width W\_λ strictly unchanged, and for optically thin lines W\_λ is directly proportional to absorber column density.

**How the definition helps.** Convolution with a kernel of unit integral preserves the integral of any function, so the missing flux area divided by local continuum height F<sub>c</sub> is unchanged by instrumental broadening (our own). Separating saturation and damping wings along the curve of growth holds the detailed atomic work.

**Wikipedia:** [Equivalent width](https://en.wikipedia.org/wiki/Equivalent_width). It says: “The equivalent width of a spectral absorption line is the width of the rectangle which has the same area as that between the intensity profile of the absorption line as a function of wavelength, and the continuum level, with the height of the rectangle being the magnitude of the continuum emission.”

**Sources:**

- D. F. Gray, The Observation and Analysis of Stellar Photospheres (2005)

### Flat spectra have zero AB color

**Remember:** AB magnitude scales every filter's mean frequency flux by one constant F₀, so flat spectra have zero AB color.

*True by definition.* Rank \#13537. MSC 85A04 (General questions in astronomy and astrophysics). arXiv astro-ph.SR, astro-ph.GA. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The AB magnitude in a filter is −2.5 log₁₀(F/F₀). Here F &gt; 0 is the flux density per unit frequency, averaged with the normalized filter response as weight. The reference F₀, about 3631 janskys, is the same for every filter (our own), and an AB color is the difference of two AB magnitudes.

**Problem.** A source with positive constant flux density per unit frequency has zero AB color between any two properly calibrated filters.

**How the definition helps.** A normalized average of a constant is that constant, so a flat source has the same F, and so the same AB magnitude, in every filter (our own). Their difference is zero. A reference star with a varying spectrum would instead give a different zero point in each filter.

**Wikipedia:** [AB magnitude](https://en.wikipedia.org/wiki/AB_magnitude). It says: “The bandpass AB magnitude is defined so that the zero point corresponds to a bandpass-averaged spectral flux density”

**Sources:**

- [J. B. Oke and J. E. Gunn (1983), Secondary standard stars for absolute spectrophotometry](https://doi.org/10.1086/160817)

### Relativistic degeneracy fixes a density-free mass limit

**Remember:** Ultra-relativistic electrons form an n = 3 polytrope P = Kρ<sup>(4/3)</sup>, cancelling central density to fix M<sub>Ch</sub>.

*Makes the theorem clean to state or prove.* Rank \#3108. MSC 85A15 (Galactic and stellar structure). arXiv astro-ph.SR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An ultra-relativistic degenerate electron gas obeys the polytropic equation of state P = Kρ<sup>(4/3)</sup> (index n = 3), where K depends only on fundamental constants ħ, c, and mean molecular weight per electron μ<sub>e</sub>.

**Problem.** Every Newtonian white dwarf supported by ultra-relativistic electron degeneracy pressure has the exact same mass M<sub>Ch</sub> ≈ 1.44 M\_☉ regardless of central density, setting an absolute upper mass limit for stable white dwarfs.

**How the definition helps.** For a general index-n polytrope, total mass scales with central density d as M ∝ d<sup>((3−n)/(2n))</sup> (our own). At the relativistic index n = 3, the exponent (3 − n)/(2n) vanishes identically, eliminating d and leaving M<sub>Ch</sub> fixed solely by K, G, and the Lane–Emden constant (our own).

**Wikipedia:** [Chandrasekhar limit](https://en.wikipedia.org/wiki/Chandrasekhar_limit). It says: “The Chandrasekhar limit is the mass above which electron degeneracy pressure in the star's core is insufficient to balance the star's own gravitational self-attraction.”

**Sources:**

- S. Chandrasekhar, The Maximum Mass of Ideal White Dwarfs (1931)

### Critical density normalizes flatness

**Remember:** Dividing energy density by critical density 3H²/(8πG) defines Ω so spatial flatness reduces to Ω = 1 at any epoch.

*True by definition.* Rank \#4822. MSC 85A40 (Astrophysical cosmology). arXiv astro-ph.CO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** With light speed one, the critical density is 3H²/(8πG), where the Hubble rate H is the relative growth rate of the scale factor. The density parameter Ω is total energy density, vacuum energy included, divided by critical density.

**Problem.** In a universe with uniform, direction-independent expansion governed by the Friedmann equations, assume H is nonzero. Spatial curvature vanishes exactly when Ω equals one.

**How the definition helps.** Dividing the first Friedmann equation by H² gives Ω = 1 + k/(a²H²), so Ω = 1 exactly when the curvature k is zero (our own). In ordinary density units the value giving flat space changes with the Hubble rate (our own).

**nLab:** [FRW model](https://ncatlab.org/nlab/show/FRW+model). It says: “Ω ≔ Ω<sub>R</sub> + Ω<sub>M</sub> + Ω\_Λ = 1 + k/(a²H²)”

**Sources:**

- [Alexander Friedmann, Über die Krümmung des Raumes (1922).](https://doi.org/10.1007/BF01332580)

### Matter power spectrum diagonalizes cosmic clustering

**Remember:** Matter power P(k) Fourier-transforms correlation ξ(r), decoupling linear Gaussian cosmic modes by scale k.

*True by definition.* Rank \#4981. MSC 85A35 (Statistical astronomy), 85A40. arXiv astro-ph.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a statistically homogeneous and isotropic cosmic density contrast field δ(x), the two-point correlation function is ξ(r) = ⟨δ(x)δ(x + r)⟩, and the matter power spectrum P(k) is its 3D Fourier transform, satisfying ⟨δ<sub>k</sub> δ\*<sub>k′</sub>⟩ = (2π)³ δ<sub>D</sub>(k − k′) P(k).

**Problem.** In linear cosmological perturbation theory for a Gaussian density field, distinct Fourier modes k evolve independently without mixing, and P(k) alone completely determines all n-point clustering statistics.

**How the definition helps.** Translation invariance makes the real-space covariance a convolution kernel ξ(\|x − y\|), which the Fourier transform diagonalizes into pointwise multiplication by P(k) (our own). Nonlinear mode coupling on small scales breaks independence and creates higher-order polyspectra.

**Wikipedia:** [Matter power spectrum](https://en.wikipedia.org/wiki/Matter_power_spectrum). It says: “It is the Fourier transform of the matter correlation function. On large scales, gravity competes with cosmic expansion, and structures grow according to linear theory. In this regime, the density contrast field is Gaussian, Fourier modes evolve independently, and the power spectrum is sufficient to completely describe the density field.”

**Sources:**

- P. J. E. Peebles, The Large-Scale Structure of the Universe (1980)

### Conformal time gives constant grid speed

**Remember:** Conformal time dη = dt/a scales out expansion so radial light crosses the flat comoving grid at constant speed c.

*True by definition.* Rank \#5717. MSC 85A40 (Astrophysical cosmology). arXiv astro-ph.CO. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Conformal time η divides each tick of cosmic time t by the current scale factor a, so dη = dt/a. Comoving coordinates x divide the expansion out of the spatial grid.

**Problem.** In a flat expanding universe that looks the same everywhere and in every direction, radial light crosses the comoving grid at constant speed c in conformal time. So the comoving particle horizon, the greatest distance light could have covered since the Big Bang, is c times the elapsed conformal time when finite.

**How the definition helps.** In these coordinates the flat metric is a²(−c²dη² + dx²), so clocks and rulers carry the same factor (our own). Light has ds = 0, which gives \|dx/dη\| = c (our own). Integrating gives the horizon distance (our own). The work lies in integrating the expansion history to find the elapsed conformal time (our own).

**Wikipedia:** [Particle horizon](https://en.wikipedia.org/wiki/Particle_horizon). It says: “the particle horizon is equal to the conformal time η that has passed since the Big Bang, times the speed of light c.”

**Sources:** none listed.

### Sky power depends on degree

**Remember:** Angular power C\_ℓ averages E\[\|a<sub>ℓm</sub>\|²\] over m, diagonalizing isotropic sky covariance by harmonic degree ℓ.

*Makes the theorem clean to state or prove.* Rank \#7327. MSC 85A35 (Statistical astronomy), 85A40. arXiv astro-ph.CO. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Expand a square-integrable random sky in orthonormal spherical harmonics, with coefficient aℓₘ for degree ℓ and order m. The angular power spectrum Cℓ is the average of 𝔼\[\|aℓₘ\|²\] over the 2ℓ + 1 orders m from −ℓ through ℓ (our own).

**Problem.** For a rotationally invariant random sky with zero mean and finite variance, harmonic coefficients are uncorrelated across distinct modes. Their variance depends only on the degree ℓ and equals Cℓ.

**How the definition helps.** Rotations mix modes only within each degree, and by Schur's lemma a rotation-invariant covariance is a scalar on each degree with no terms between degrees (our own). That scalar is Cℓ.

**Paper or page:** [Geometric Methods for Spherical Data, with Applications to Cosmology](https://arxiv.org/abs/2303.15278v1). It says: “there exists a family of orthogonal random coefficients”

**Sources:** none listed.

### Sound horizon freezes a comoving cosmic ruler

**Remember:** Sound horizon r<sub>s</sub> = ∫ c<sub>s</sub> dη in conformal time fixes one comoving standard ruler across CMB and galaxies.

*True by definition.* Rank \#7489. MSC 85A40 (Astrophysical cosmology). arXiv astro-ph.CO. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The baryon acoustic sound horizon r<sub>s</sub> = ∫₀<sup>η\_\*</sup> c<sub>s</sub>(η) dη is the maximum comoving distance sound waves travel in the coupled photon–baryon plasma from the Big Bang until recombination at conformal time η\_\*.

**Problem.** Once atoms combine and photons decouple, acoustic pressure collapses and freezes an excess clustering ring at fixed comoving radius r<sub>s</sub>, giving a geometric standard ruler that measures both H(z) and angular diameter distance D<sub>A</sub>(z).

**How the definition helps.** Working in conformal time and comoving distance puts sound propagation on a static grid with ds = c<sub>s</sub> dη, so r<sub>s</sub> stays invariant under all subsequent Hubble expansion (our own). Computing c<sub>s</sub>(η) from early baryon-to-photon density determines the ruler's length.

**Wikipedia:** [Baryon acoustic oscillations](https://en.wikipedia.org/wiki/Baryon_acoustic_oscillations). It says: “The length of this standard ruler is given by the maximum distance the acoustic waves could travel in the primordial plasma before the plasma cooled to the point where it became neutral atoms (the epoch of recombination), which stopped the expansion of the plasma density waves, "freezing" them into place.”

**Sources:**

- P. J. E. Peebles and J. T. Yu, Primeval adiabatic perturbation in an expanding universe (1970)
- D. J. Eisenstein and W. Hu, Baryonic features in the matter transfer function (1998)

### Sedov–Taylor variable fixes supernova blast scaling

**Remember:** Similarity variable ξ = r(ρ₀/(Et²))<sup>(1/5)</sup> collapses blast-wave PDEs and gives R(t) ∝ (E/ρ₀)<sup>(1/5)</sup> t<sup>(2/5)</sup>.

*True by definition.* Rank \#8819. MSC 85A30 (Hydrodynamic and hydromagnetic problems in astronomy and astrophysics). arXiv astro-ph.HE, astro-ph.GA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a strong spherical explosion of energy E expanding into cold ambient gas of uniform density ρ₀, the Sedov–Taylor similarity variable is the unique dimensionless combination ξ = r(ρ₀/(E t²))<sup>(1/5)</sup>.

**Problem.** Because the shock front must lie at a constant value ξ = ξ₀, the blast-wave radius obeys the exact scaling law R(t) = ξ₀(E/ρ₀)<sup>(1/5)</sup> t<sup>(2/5)</sup> before solving a single differential equation, and the hydrodynamic PDEs reduce to ODEs in ξ.

**How the definition helps.** Neglecting ambient pressure leaves only E and ρ₀ as dimensional parameters, so Buckingham's π-theorem fixes the shock position to constant ξ₀ immediately (our own). Computing the dimensionless prefactor ξ₀(γ) requires integrating the reduced self-similar ODEs.

**Wikipedia:** [Taylor–von Neumann–Sedov blast wave](https://en.wikipedia.org/wiki/Taylor%E2%80%93von_Neumann%E2%80%93Sedov_blast_wave). It says: “The only parameters available at our disposal are the energy E and the undisturbed gas density ρ0. The properties behind the shock wave such as p1,ρ1 are derivable from those in front of the shock wave. The only non-dimensional combination available from r,t,ρ0 and E is”

**Sources:**

- L. I. Sedov, Propagation of strong shock waves (1946)
- G. I. Taylor, The formation of a blast wave by a very intense explosion (1950)

### Complex visibility Fourier-transforms the radio sky

**Remember:** Complex visibility correlates fields across baseline (u, v), equaling the 2D Fourier transform of sky brightness.

*True by definition.* Rank \#10336. MSC 85A04 (General questions in astronomy and astrophysics), 85A35. arXiv astro-ph.IM, astro-ph.GA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** In interferometry, the complex visibility V(u, v) is the time-averaged spatial cross-correlation of electric fields received by two antennas separated by baseline vector (u, v) in wavelengths.

**Problem.** By the van Cittert–Zernike theorem, for a distant, spatially incoherent astronomical source in a small field of view, V(u, v) equals the exact 2D Fourier transform of the sky specific intensity distribution I(l, m).

**How the definition helps.** Spatial incoherence kills cross-correlations between distinct sky directions, collapsing the double integral over source points into a single integral of I(l, m) against the geometric phase factor exp(−2πi(ul + vm)) (our own). Deconvolving sparse (u, v) baseline sampling holds the imaging challenge.

**Wikipedia:** [Van Cittert–Zernike theorem](https://en.wikipedia.org/wiki/Van_Cittert%E2%80%93Zernike_theorem). It says: “under certain conditions the Fourier transform of the intensity distribution function of a distant, incoherent source is equal to its complex visibility.”

**Sources:**

- P. H. van Cittert, Die wahrscheinliche Schwingungsverteilung in einer von einer Lichtquelle direkt oder mittels einer Linse beleuchteten Ebene (1934)
- A. R. Thompson, J. M. Moran, and G. W. Swenson, Interferometry and Synthesis in Radio Astronomy (2017)

### Toomre’s ratio detects disk instability

**Remember:** Toomre's Q = c<sub>s</sub> κ/(πGΣ) collapses disk dispersion stability across all radial wavelengths to the test Q ≥ 1.

*Makes the theorem clean to state or prove.* Rank \#10429. MSC 85A05 (Galactic and stellar dynamics). arXiv astro-ph.GA. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a thin rotating gas disk, Toomre's ratio Q = cₛκ/(πGΣ) weighs the stabilizing effects of pressure and rotation against self-gravity. Here cₛ is sound speed, κ is the frequency of small radial oscillations about a circular orbit, and Σ is mass per unit area.

**Problem.** Consider small local disturbances that are the same at every angle around the disk. For positive κ, cₛ, and Σ, no radial wavelength grows exponentially exactly when Q ≥ 1.

**How the definition helps.** Waves with radial wave number k have squared frequency κ² − 2πGΣ\|k\| + cₛ²k² (our own). Its minimum over k is κ²(1 − 1/Q²), which is nonnegative exactly when Q ≥ 1 (our own). Deriving the wave equation from gas dynamics is the physical work.

**Wikipedia:** [Toomre's stability criterion](https://en.wikipedia.org/wiki/Toomre%27s_stability_criterion). It says: “The stability criterion can then simply be stated as, Q ≥ 1 for a disk to be stable against collapse.”

**Sources:** none listed.

### Interior mass matches exterior mass

**Remember:** Writing a spherical star's radial metric as dr²/(1 − 2m(r)/r) forces surface continuity to match m(R) = M.

*True by definition.* Rank \#10559. MSC 85A15 (Galactic and stellar structure). arXiv astro-ph.SR, gr-qc. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Take a static spherical star with G = c = 1 and areal radius r, so that spheres have area 4πr². Its enclosed mass m(r) is defined by writing the radial metric term as (dr)²/(1 − 2m(r)/r). This is the same form as the exterior Schwarzschild term (dr)²/(1 − 2M/r), where M is the mass felt outside.

**Problem.** Match the stellar surface at radius R smoothly to the spherical vacuum solution without a surface layer. The mass inferred from the exterior gravitational field equals m(R).

**How the definition helps.** At the surface R, continuity of the metric equates 1/(1 − 2m(R)/R) with 1/(1 − 2M/R), so M = m(R) (our own). Computing the interior geometry and establishing the match still require the field equations.

**Wikipedia:** [Tolman–Oppenheimer–Volkoff equation](https://en.wikipedia.org/wiki/Tolman%E2%80%93Oppenheimer%E2%80%93Volkoff_equation). It says: “continuity of the metric and the definition of m(r) require that”

**Sources:**

- [J. R. Oppenheimer and G. M. Volkoff (1939), On Massive Neutron Cores](https://doi.org/10.1103/PhysRev.55.374)

### Shakura–Sunyaev alpha closes thin accretion disks

**Remember:** Turbulent viscosity ν = α c<sub>s</sub> H closes thin-disk equations without microphysics, fixing T(r) ∝ (Ṁ/r³)<sup>(1/4)</sup>.

*Makes the theorem clean to state or prove.* Rank \#10962. MSC 85A30 (Hydrodynamic and hydromagnetic problems in astronomy and astrophysics). arXiv astro-ph.HE, astro-ph.SR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a geometrically thin accretion disk with local sound speed c<sub>s</sub> and vertical scale height H, the Shakura–Sunyaev alpha prescription models turbulent kinematic viscosity as ν = α c<sub>s</sub> H with dimensionless parameter 0 &lt; α ≤ 1.

**Problem.** With ν = α c<sub>s</sub> H, the coupled radial mass, angular-momentum, and energy balance equations of a steady thin disk solve algebraically at every radius r, predicting an effective temperature profile T<sub>eff</sub>(r) ∝ (GMṀ/r³)<sup>(1/4)</sup> independent of α.

**How the definition helps.** Subsonic eddies no larger than disk thickness H bound turbulent viscosity by c<sub>s</sub> H, turning unknown MHD turbulence into one dimensionless number α (our own). Steady viscous dissipation then depends only on gravitational potential release, cancelling α from T<sub>eff</sub>(r) (our own).

**Wikipedia:** [Accretion disk](https://en.wikipedia.org/wiki/Accretion_disk). It says: “Assuming subsonic turbulence and the disk height as an upper limit for the size of the eddies, the disk viscosity can be estimated as ν=αcsH where cs is the sound speed, H is the scale height of the disk”

**Sources:**

- N. I. Shakura and R. A. Sunyaev, Black holes in binary systems. Observational appearance (1973)

### Magnetic helicity bounds field energy from below

**Remember:** Magnetic helicity H<sub>M</sub> = ∫ A·B dV measures field linkage, stays conserved in ideal MHD, and bounds energy.

*True by definition.* Rank \#11055. MSC 85A30 (Hydrodynamic and hydromagnetic problems in astronomy and astrophysics), 78A25. arXiv astro-ph.SR, astro-ph.HE. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a closed magnetic volume V where B · n = 0 on the boundary, magnetic helicity is H<sub>M</sub> = ∫<sub>V</sub> A · B dV, where B = ∇ × A is the curl of the vector potential A.

**Problem.** Magnetic helicity is gauge-invariant, strictly conserved in ideal MHD (and decays far slower than energy at small resistivity), imposes a topological lower bound on magnetic energy, and drives an inverse cascade to large scales.

**How the definition helps.** Replacing A by A + ∇χ adds ∫ ∇ · (χB) dV = 0 by divergence-freeness and B · n = 0, proving gauge invariance (our own). In ideal MHD, ∂(A · B)/∂t is a pure divergence, conserving H<sub>M</sub>, while Cauchy–Schwarz bounds energy from below by \|H<sub>M</sub>\| divided by domain scale (our own).

**Wikipedia:** [Magnetic helicity](https://en.wikipedia.org/wiki/Magnetic_helicity). It says: “In plasma physics, magnetic helicity is a measure of the linkage, twist, and writhe of a magnetic field. Magnetic helicity is a useful concept in the analysis of systems with extremely low resistivity, such as astrophysical systems.”

**Sources:**

- L. Woltjer, A theorem on force-free magnetic fields (1958)
- H. K. Moffatt, The degree of knottedness of tangled vortex lines (1969)

### Distance duality gives brightness dimming

**Remember:** Luminosity and angular distances D<sub>L</sub>, D<sub>A</sub> turn Etherington reciprocity directly into (1 + z)⁻⁴ surface dimming.

*True by definition.* Rank \#11393. MSC 85A40 (Astrophysical cosmology). arXiv astro-ph.CO. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Luminosity distance Dₗ explains observed flux by inverse-square dilution of emitted power. Angular diameter distance Dₐ explains observed angular size: it is the square root of projected source area divided by observed solid angle.

**Problem.** Suppose photons follow light rays of the spacetime metric and their number is conserved. Then observed surface brightness summed over all frequencies equals emitted surface brightness divided by (1 + z)⁴, where 1 + z is received over emitted wavelength.

**How the definition helps.** For a small source patch, the two definitions make observed flux per solid angle equal emitted brightness times (Dₐ/Dₗ)² (our own). Etherington reciprocity with photon conservation gives Dₗ = (1 + z)²Dₐ, hence the factor (1 + z)⁻⁴ (our own).

**Wikipedia:** [Etherington's reciprocity theorem](https://en.wikipedia.org/wiki/Etherington%27s_reciprocity_theorem). It says: “The Etherington distance-duality equation is the relationship between the luminosity distance of standard candles and the angular diameter distance.”

**Sources:**

- [I. M. H. Etherington (1933), On the definition of distance in general relativity](https://doi.org/10.1080/14786443309462220)

### Redshift preserves blackbody spectra

**Remember:** Thermal photon occupation 1/(exp(hν/(kT)) − 1) depends only on ν/T, so uniform redshift preserves a blackbody.

*True by definition.* Rank \#11478. MSC 85A40 (Astrophysical cosmology), 85A25. arXiv astro-ph.CO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The occupation number of thermal radiation is the mean number of photons in a state of frequency ν. At temperature T it is 1/(exp(hν/(kT)) − 1), with h and k Planck’s and Boltzmann’s constants. It depends on ν and T only through ν/T.

**Problem.** Suppose thermal radiation travels freely through a uniformly expanding universe. If expansion divides every photon frequency by 1 + z, the radiation remains thermal with temperature divided by 1 + z.

**How the definition helps.** Free propagation keeps each photon's occupation number while dividing its frequency by 1 + z (our own). So the occupation at ν is the old value at (1 + z)ν, which is thermal with temperature T/(1 + z) (our own). Proving occupation conservation and the common frequency shift is the physical work.

**Wikipedia:** [Cosmic microwave background](https://en.wikipedia.org/wiki/Cosmic_microwave_background). It says: “expansion of the universe would cool blackbody radiation while maintaining a thermal spectrum.”

**Sources:** none listed.

### Fermat surface makes lens images stationary points

**Remember:** Lens arrival-time surface τ(θ) = ½\|θ − β\|² − ψ(θ) makes images stationary points and forces odd image counts.

*True by definition.* Rank \#11578. MSC 85A40 (Astrophysical cosmology). arXiv astro-ph.CO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a thin gravitational lens with 2D deflection potential ψ(θ) and unlensed source position β, the dimensionless Fermat arrival-time surface is τ(θ) = ½\|θ − β\|² − ψ(θ).

**Problem.** Images form precisely at stationary points ∇τ(θ) = 0, their inverse magnification matrix is the Hessian ∂²τ/∂θ<sub>i</sub>∂θ<sub>j</sub>, and every smooth bounded lens with nondegenerate images produces an odd number of images.

**How the definition helps.** Because τ(θ) grows quadratically as ½\|θ\|² at large angles, Morse theory on the plane gives (\# minima) − (\# saddles) + (\# maxima) = 1, forcing total images = 1 + 2(\# saddles), always odd (our own). Computing ψ(θ) from projected mass holds the lens physics.

**Wikipedia:** [Gravitational lensing formalism](https://en.wikipedia.org/wiki/Gravitational_lensing_formalism). It says: “There is an alternative way of deriving the lens equation, starting from the photon arrival time (Fermat surface)”

**Sources:**

- R. Blandford and R. Narayan, Fermat's principle, caustics, and the classification of gravitational lens images (1986)

### Eddington closure solves plane-parallel atmospheres

**Remember:** Linear intensity in μ = cos θ sets K\_ν = J\_ν/3, closing radiative moments to give T⁴(τ) = ¾T<sub>eff</sub>⁴(τ + ⅔).

*Makes the theorem clean to state or prove.* Rank \#11950. MSC 85A25 (Radiative transfer in astronomy and astrophysics). arXiv astro-ph.SR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Eddington approximation assumes specific intensity in a plane-parallel atmosphere is linear in μ = cos θ, which forces the second angular moment K\_ν = ½ ∫ I\_ν μ² dμ to equal one-third of the mean intensity J\_ν = ½ ∫ I\_ν dμ.

**Problem.** With the closure K = J/3, the infinite moment hierarchy of a gray atmosphere in radiative equilibrium closes at two ODEs, yielding exact linear limb darkening I(μ)/I(1) = (2 + 3μ)/5 and temperature profile T⁴(τ) = ¾T<sub>eff</sub>⁴(τ + ⅔).

**How the definition helps.** Constant flux H gives dK/dτ = H, so K = Hτ + c; replacing K by J/3 gives J(τ) immediately, and the boundary estimate J(0) = 2H fixes c = 2H/3 (our own). Exact non-gray or anisotropic scattering requires iterative variable Eddington factors.

**Wikipedia:** [Radiative transfer](https://en.wikipedia.org/wiki/Radiative_transfer). It says: “Thus the Eddington approximation is equivalent to setting Kν=1/3 Jν. Higher order versions of the Eddington approximation also exist, and consist of more complicated linear relations of the intensity moments. This extra equation can be used as a closure relation for the truncated system of moments.”

**Sources:**

- A. S. Eddington, The Internal Constitution of the Stars (1926)

### Relativistic Doppler factor boosts jet brightness as δ³

**Remember:** Doppler factor δ = \[γ(1 − β cos θ)\]⁻¹ turns Lorentz invariance of I\_ν/ν³ directly into jet boosting I\_ν = δ³I′.

*True by definition.* Rank \#12437. MSC 85A30 (Hydrodynamic and hydromagnetic problems in astronomy and astrophysics), 85A25. arXiv astro-ph.HE. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For an astrophysical jet moving at speed βc with Lorentz factor γ = (1 − β²)⁻¹/² at angle θ to the line of sight, the relativistic Doppler factor is δ = \[γ(1 − β cos θ)\]⁻¹, the ratio of observed to emitted photon frequency ν/ν′.

**Problem.** Because phase-space photon density I\_ν/ν³ is Lorentz invariant, specific intensity transforms immediately as I\_ν = δ³ I′<sub>ν′</sub> and bolometric intensity as I = δ⁴ I′, making approaching blazar jets appear orders of magnitude brighter than receding ones.

**How the definition helps.** Grouping time dilation and aberration into the single ratio ν/ν′ = δ turns invariance of I\_ν/ν³ into I\_ν = (ν/ν′)³ I′<sub>ν′</sub> = δ³ I′<sub>ν′</sub> in one line, and integrating over dν = δ dν′ adds one more power of δ (our own).

**Wikipedia:** [Relativistic beaming](https://en.wikipedia.org/wiki/Relativistic_beaming). It says: “The observed luminosity therefore depends on the speed of the jet and the angle to the line of sight through the Doppler factor, D, and also on the properties inside the jet”

**Sources:**

- M. C. Begelman, R. D. Blandford, and M. J. Rees, Theory of extragalactic radio sources (1984)

### Peak height collapses halo counts to a Gaussian tail

**Remember:** Peak height ν = δ<sub>c</sub>/σ(M) collapses cosmic halo mass fractions to the universal Gaussian tail erfc(ν/√2).

*Makes the theorem clean to state or prove.* Rank \#12501. MSC 85A35 (Statistical astronomy), 85A40. arXiv astro-ph.CO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Smooth the linear cosmic density contrast δ on mass scale M to obtain variance σ²(M), and let δ<sub>c</sub> ≈ 1.686 be the linear threshold for spherical collapse. The dimensionless peak height is ν = δ<sub>c</sub>/σ(M).

**Problem.** In the Press–Schechter formalism, the fraction of cosmic mass bound in collapsed halos above mass M depends on redshift, cosmology, and power spectrum solely through ν, equaling erfc(ν/√2).

**How the definition helps.** Dividing the threshold δ<sub>c</sub> by the scale-dependent standard deviation σ(M) standardizes every Gaussian density field to unit variance, turning the collapsed fraction into a single universal error-function tail (our own). Accounting for cloud-in-cloud double counting explains the factor of two.

**Wikipedia:** [Press–Schechter formalism](https://en.wikipedia.org/wiki/Press%E2%80%93Schechter_formalism). It says: “Press and Schechter observed that the fraction of mass in collapsed objects more massive than some mass M is related to the fraction of volume samples in which the smoothed initial density fluctuations are above some density threshold.”

**Sources:**

- W. H. Press and P. Schechter, Formation of galaxies and clusters of galaxies by self-similar gravitational condensation (1974)

### Rosseland averaging preserves diffusive flux

**Remember:** Rosseland mean opacity takes the Planck-slope harmonic average of κ\_ν so a single number matches diffusive flux.

*True by definition.* Rank \#12772. MSC 85A25 (Radiative transfer in astronomy and astrophysics). arXiv astro-ph.SR, astro-ph.HE. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** At temperature T &gt; 0, let κν &gt; 0 be the opacity at frequency ν and w = ∂Bν(T)/∂T, with Bν the Planck spectrum. The Rosseland mean opacity is the reciprocal of the average of 1/κν over frequencies with weight w. For finite integrals, it is ∫w dν divided by ∫(w/κν) dν over positive frequencies.

**Problem.** Suppose photons travel only short distances between interactions and radiation is nearly in thermal equilibrium with nearby matter. In the diffusion approximation, the Rosseland mean gives the same total energy flux as the frequency-dependent law.

**How the definition helps.** In the diffusion approximation, frequency ν carries flux proportional to (w/κν) times the temperature gradient, so the total flux depends only on ∫(w/κν) dν (our own). The Rosseland mean is defined to give that same integral. The underlying transport equation supplies this diffusion law.

**Wikipedia:** [Opacity](https://en.wikipedia.org/wiki/Opacity). It says: “The Rosseland opacity is derived in the diffusion approximation to the radiative transport equation.”

**Sources:** none listed.

### Lomb–Scargle phase shift orthogonalizes uneven samples

**Remember:** A frequency shift τ orthogonalizes cos and sin on uneven times, giving white noise an exact exponential null.

*Makes the theorem clean to state or prove.* Rank \#13073. MSC 85A35 (Statistical astronomy), 85A04. arXiv astro-ph.IM, astro-ph.EP. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For unevenly spaced observation times t<sub>j</sub> and trial frequency ω, the Lomb–Scargle periodogram fits a sinusoid shifted by τ defined via tan(2ωτ) = (∑ sin 2ωt<sub>j</sub>)/(∑ cos 2ωt<sub>j</sub>), which forces ∑ cos(ω(t<sub>j</sub> − τ)) sin(ω(t<sub>j</sub> − τ)) = 0.

**Problem.** With this phase shift τ, least-squares sinusoid power decomposes into two orthogonal squares, stays strictly invariant to time translation, and follows an exact exponential distribution exp(−z) under white Gaussian noise.

**How the definition helps.** Orthogonalizing the cosine and sine columns diagonalizes the 2 × 2 least-squares normal matrix, turning the normalized power at each frequency into half the sum of two independent standard normal squares—a χ²₂ (exponential) variable (our own).

**Wikipedia:** [Least-squares spectral analysis](https://en.wikipedia.org/wiki/Least-squares_spectral_analysis). It says: “When the basis functions in A are orthogonal (that is, not correlated, meaning the columns have zero pair-wise dot products), the matrix ATA is diagonal”

**Sources:**

- N. R. Lomb, Least-squares frequency analysis of unequally spaced data (1976)
- J. D. Scargle, Studies in astronomical time series analysis. II. Statistical aspects of spectral analysis of unevenly spaced data (1982)

### Reduced shear hides a mass sheet

**Remember:** Reduced shear γ/(1 − κ) is the shape-observable lens ratio, invariant under scaling κ and adding a mass sheet.

*True by definition.* Rank \#13413. MSC 85A40 (Astrophysical cosmology). arXiv astro-ph.CO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a gravitational lens, convergence κ measures local focusing and shear γ measures directional stretching of images. Reduced shear γ/(1 − κ), for κ ≠ 1, is the part of the distortion that image shapes reveal (our own).

**Problem.** For one thin lens and sources at a fixed distance, multiply the lens mass distribution by λ &gt; 0 and add a uniform sheet of convergence 1 − λ. This preserves reduced shear, so image shapes alone cannot distinguish the two models.

**How the definition helps.** Scaling the mass by λ multiplies γ by λ, and the uniform sheet adds no shear (our own). The new convergence is λκ + 1 − λ, so 1 − κ also gains the factor λ, which cancels in the ratio (our own). An independent magnification measurement can break the ambiguity.

**Wikipedia:** [Gravitational lensing formalism](https://en.wikipedia.org/wiki/Gravitational_lensing_formalism). It says: “this degeneracy can be broken if an independent measurement of the magnification is available”

**Sources:**

- [E. E. Falco, M. V. Gorenstein and I. I. Shapiro, On model-dependent bounds on H(0) from gravitational images: Application of Q0957 + 561A,B (1985).](https://doi.org/10.1086/184422)

### Lamb and buoyancy frequencies trap stellar waves

**Remember:** Lamb frequency S\_ℓ = √(ℓ(ℓ+1)) c<sub>s</sub>/r and buoyancy N split stellar oscillations into p- and g-mode cavities.

*True by definition.* Rank \#13513. MSC 85A15 (Galactic and stellar structure). arXiv astro-ph.SR. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a non-radial stellar oscillation of spherical harmonic degree ℓ at radius r with sound speed c<sub>s</sub>, the Lamb acoustic frequency is S\_ℓ = √(ℓ(ℓ + 1)) c<sub>s</sub>/r, paired with the Brunt–Väisälä buoyancy frequency N.

**Problem.** In the local asymptotic dispersion relation k<sub>r</sub>² = (ω² − N²)(ω² − S\_ℓ²)/(ω² c<sub>s</sub>²), waves propagate radially only where ω exceeds both S\_ℓ and N (acoustic p-modes) or lies below both (gravity g-modes), turning around at the boundaries.

**How the definition helps.** Factoring the radial wave equation in terms of S\_ℓ² and N² puts the propagation sign directly into the product (ω² − N²)(ω² − S\_ℓ²) (our own). Regions with k<sub>r</sub>² &gt; 0 immediately read off the trapped p-mode and g-mode cavities from a propagation diagram (our own).

**Wikipedia:** [Asteroseismology](https://en.wikipedia.org/wiki/Asteroseismology). It says: “By linearly perturbing the equations defining the mechanical equilibrium of a star (i.e. mass conservation and hydrostatic equilibrium) and assuming that the perturbations are adiabatic, one can derive a system of four differential equations whose solutions give the frequency and structure of a star's modes of oscillation.”

**Sources:**

- C. Aerts, J. Christensen-Dalsgaard, and D. W. Kurtz, Asteroseismology (2010)

### Curvature perturbation freezes outside the horizon

**Remember:** Gauge-invariant curvature ζ freezes outside the horizon, linking inflation to CMB across unknown reheating.

*True by definition.* Rank \#9643. MSC 85A40 (Astrophysical cosmology). arXiv astro-ph.CO, gr-qc. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** The comoving curvature perturbation ζ is the gauge-invariant spatial curvature perturbation on slices of uniform total energy density (or comoving fluid orthogonality), whose spectrum 𝒫\_ζ(k) ∝ k^(n<sub>s</sub> − 1) is scale-invariant at n<sub>s</sub> = 1.

**Problem.** For adiabatic perturbations on wavelengths far larger than the Hubble horizon (k ≪ aH), ζ is strictly conserved in time regardless of equation-of-state changes, linking primordial inflationary fluctuations directly to late-time CMB anisotropies.

**How the definition helps.** On super-horizon scales, spatial gradients drop out of energy conservation, making ζ equivalent to a local perturbation in logarithmic expansion δN = δ ln a that behaves like a separate unperturbed FLRW universe (our own). Non-adiabatic pressure perturbations are the only source of ζ̇.

**Wikipedia:** [Primordial fluctuations](https://en.wikipedia.org/wiki/Primordial_fluctuations). It says: “with ns=1 corresponding to scale invariant fluctuations (not scale invariant in δ but in the comoving curvature perturbation ζ for which the power 𝒫ζ(k)∝k<sup>(ns−1)</sup> is indeed invariant with k when ns=1).”

**Sources:**

- J. M. Bardeen, P. J. Steinhardt, and M. S. Turner, Spontaneous creation of almost scale-free density perturbations in an inflationary universe (1983)

### Bardeen potentials remove metric gauge modes

**Remember:** Gauge-invariant Bardeen potentials Φ, Ψ kill metric coordinate modes and restore Poisson's law in cosmology.

*True by definition.* Rank \#12169. MSC 85A40 (Astrophysical cosmology). arXiv astro-ph.CO, gr-qc. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** In linearized cosmological perturbation theory around a flat FLRW metric, the Bardeen potentials Φ and Ψ are the unique linear combinations of scalar metric perturbations and their conformal-time derivatives that remain invariant under infinitesimal coordinate transformations.

**Problem.** Every fictitious gauge mode vanishes identically from the Einstein equations written in Φ and Ψ, which reduce to a relativistic Poisson equation ∇²Φ = 4πGa²ρ̄Δ and force Φ = Ψ whenever anisotropic stress vanishes.

**How the definition helps.** Coordinate shifts mix lapse, shift, and spatial metric scalars in fixed combinations that cancel identically inside Φ and Ψ, coinciding with the metric potentials directly in Newtonian gauge (our own). Computing anisotropic stress from neutrinos or photons supplies Φ − Ψ.

**Wikipedia:** [Post-Newtonian expansion](https://en.wikipedia.org/wiki/Post-Newtonian_expansion). It says: “Taking B=E=0 (i.e. setting Φ≡−C and Ψ≡A), the Newtonian gauge is ... Note that in the absence of anisotropic stress, Φ=Ψ.”

**Sources:**

- J. M. Bardeen, Gauge-invariant cosmological perturbations (1980)

### Chandrasekhar's H-function solves semi-infinite scattering

**Remember:** Layer-addition invariance defines H(μ) so semi-infinite diffuse reflection factors as H(μ)H(μ₀)/(μ + μ₀).

*True by definition.* Rank \#13300. MSC 85A25 (Radiative transfer in astronomy and astrophysics). arXiv astro-ph.SR, math-ph. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a semi-infinite plane-parallel scattering atmosphere with even characteristic function Ψ(μ), Chandrasekhar's H-function H(μ) on \[0, 1\] is the bounded solution of the nonlinear integral equation H(μ) = 1 + μ H(μ) ∫₀¹ Ψ(μ′) H(μ′)/(μ + μ′) dμ′.

**Problem.** The exact emergent intensity diffusely reflected at cosine angle μ from an incident beam at cosine μ₀ factors completely into (ω₀/4) μ₀ H(μ)H(μ₀)/(μ + μ₀), reducing a two-variable transport boundary problem to one 1D function.

**How the definition helps.** Adding an infinitesimal scattering layer to the top of a semi-infinite atmosphere cannot alter its reflection law (Ambartsumian–Chandrasekhar invariance) (our own). That symmetry eliminates optical depth τ completely and forces the reflection kernel to factor via H(μ) (our own).

**Wikipedia:** [Chandrasekhar's H-function](https://en.wikipedia.org/wiki/Chandrasekhar%27s_H-function). It says: “The Chandrasekhar's H-function H(μ) defined in the interval 0≤μ≤1, satisfies the following nonlinear integral equation”

**Sources:**

- S. Chandrasekhar, Radiative Transfer (1960)

### Force-free fields minimize energy at fixed helicity

**Remember:** Force-free fields J × B = 0 (∇ × B = αB) identify linear Beltrami states as energy minima at fixed helicity.

*True by definition.* Rank \#13496. MSC 85A30 (Hydrodynamic and hydromagnetic problems in astronomy and astrophysics). arXiv astro-ph.SR, astro-ph.HE. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A magnetic field B in a low-beta astrophysical plasma is force-free if the Lorentz force vanishes identically, J × B = 0, equivalently ∇ × B = α(x) B for some scalar function α.

**Problem.** By Woltjer's theorem, among all magnetic fields in a closed domain sharing a fixed magnetic helicity H<sub>M</sub> = ∫ A · B dV, the global minimum of magnetic energy ∫ \|B\|²/2 dV is achieved by a linear force-free field with spatially constant α.

**How the definition helps.** Introducing a constant Lagrange multiplier α for the helicity constraint H<sub>M</sub> sets the first variation δ∫(\|B\|²/2 − α A · B/2) dV = 0 directly to ∇ × B = αB (our own). Computing α and nonlinear equilibria in open coronal loops holds the remaining PDE work.

**Wikipedia:** [Force-free magnetic field](https://en.wikipedia.org/wiki/Force-free_magnetic_field). It says: “In plasma physics, a force-free magnetic field is a magnetic field in which the Lorentz force is equal to zero and the magnetic pressure greatly exceeds the plasma pressure such that non-magnetic forces can be neglected.”

**Sources:**

- L. Woltjer, A theorem on force-free magnetic fields (1958)
- J. B. Taylor, Relaxation of toroidal plasma and generation of reverse magnetic fields (1974)
