### Buoyancy sign predicts oscillation

**Remember:** In a resting fluid of density ρ(z), the squared buoyancy frequency is N² = −gρ′(z)/ρ₀, with reference inertia density ρ₀ &gt; 0.

*True by definition.* MSC 86A10 (Meteorology and atmospheric physics), 86A05. arXiv physics.ao-ph. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a resting fluid with density ρ(z) at height z, the squared buoyancy frequency is N² = −gρ′(z)/ρ₀. Here g is gravitational acceleration and ρ₀ is a constant positive reference density for inertia. The quantity N² is the buoyant restoring acceleration per unit height on a parcel that is lifted while keeping its density (our own).

**Problem.** For small vertical parcel displacements in this model, N² &gt; 0 gives oscillations. If N² &lt; 0, the linear equation has an exponentially growing solution.

**How the definition helps.** A parcel lifted by x keeps its density, so it differs from its surroundings by −ρ′x and accelerates by x″ = −N²x (our own). This equation oscillates for N² &gt; 0 and has an exponentially growing solution for N² &lt; 0 (our own).

**Wikipedia:** [Brunt–Väisälä frequency](https://en.wikipedia.org/wiki/Brunt%E2%80%93V%C3%A4is%C3%A4l%C3%A4_frequency). It says: “the displacement z′ has oscillating solutions (and N gives our angular frequency).”

**Sources:** none listed.

### Geopotential height absorbs varying gravity

**Remember:** Geopotential height is the lifting work per unit mass against gravity from a reference level, divided by standard gravity.

*True by definition.* MSC 86A10 (Meteorology and atmospheric physics). arXiv physics.geo-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Geopotential height is the work per unit mass needed to lift air against gravity from a reference level, divided by a fixed standard gravity. Each step of it is the geometric step times local gravity over standard gravity (our own).

**Problem.** Suppose the vertical pressure force balances gravity at every height, a condition called hydrostatic balance. The derivative of pressure with respect to geopotential height then equals minus density times standard gravity, even when local gravity varies.

**How the definition helps.** Hydrostatic balance gives dp = −ρg dz, and each geopotential height step is (g/g₀) dz, so local gravity cancels and dp/dZ = −ρg₀ (our own). Recovering geometric height still requires the local gravity field (our own).

**Wikipedia:** [Geopotential height](https://en.wikipedia.org/wiki/Geopotential_height). It says: “the simplification obtained by assuming a constant value of gravitational acceleration is the sole reason for defining the geopotential altitude.”

**Sources:** none listed.

### Potential temperature survives adiabatic motion

**Remember:** Potential temperature is an air parcel’s temperature if brought reversibly without heat exchange to a fixed reference pressure.

*True by definition.* MSC 86A10 (Meteorology and atmospheric physics). arXiv physics.geo-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Potential temperature is the temperature an air parcel would have if brought to a fixed reference pressure reversibly, with no heat exchange.

**Problem.** A dry ideal-gas parcel keeps its potential temperature during reversible motion with no heat exchange.

**How the definition helps.** A dry ideal gas that moves reversibly without heat exchange keeps its entropy, and at the reference pressure each entropy gives one temperature (our own). So the temperature the parcel would reach there never changes, even though its actual temperature does (our own).

**Wikipedia:** [Potential temperature](https://en.wikipedia.org/wiki/Potential_temperature). It says: “Potential temperature is conserved for all dry adiabatic processes”

**Sources:** none listed.

### Authalic latitude preserves ellipsoid area

**Remember:** Authalic latitude is the same-hemisphere latitude on an equal-area sphere whose band from the equator matches the ellipsoid band’s area.

*True by definition.* MSC 86A30 (Geodesy, mapping problems). arXiv physics.geo-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Take an ellipsoid of revolution and a sphere of equal total area. On either surface, the band of a latitude is the part between the equator and that latitude. The authalic latitude of an ellipsoid point is the sphere latitude, in the same hemisphere, whose band has the same area as the point’s.

**Problem.** The map that sends each ellipsoid point to the sphere point with its authalic latitude and the same longitude preserves area. Composing it with a spherical equal-area projection gives an equal-area map of the ellipsoid.

**How the definition helps.** Matching band areas from the equator matches every latitude band by subtraction, and rotational symmetry splits each band by longitude in proportion (our own). So all latitude-longitude rectangles keep their area, and those rectangles determine area (our own).

**Wikipedia:** [Latitude](https://en.wikipedia.org/wiki/Latitude). It says: “gives an equal-area projection to a sphere.”

**Sources:**

- [J. P. Snyder, Map projections: A working manual (1987)](https://doi.org/10.3133/pp1395)

### Chord radius preserves mapped area

**Remember:** The spherical Lambert azimuthal equal-area map keeps each point’s bearing from the center and sets map radius to the straight chord length.

*True by definition.* MSC 86A30 (Geodesy, mapping problems). arXiv physics.geo-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The spherical Lambert azimuthal equal-area map keeps each point's bearing from the center. It puts the point at map radius equal to the straight chord length to the center, not the distance along the surface.

**Problem.** The spherical Lambert azimuthal map preserves area away from the point opposite its center.

**How the definition helps.** A cap of angular radius θ on a sphere of radius R has area 2πR²(1 − cos θ), which is π times the squared chord, the area of its map disk (our own). Bearings keep sector fractions, so polar rectangles keep their area, and those rectangles determine area (our own).

**Wikipedia:** [Lambert azimuthal equal-area projection](https://en.wikipedia.org/wiki/Lambert_azimuthal_equal-area_projection). It says: “It accurately represents area in all regions of the sphere, but it does not accurately represent angles.”

**Sources:**

- [J. P. Snyder, Map projections: A working manual (1987)](https://doi.org/10.3133/pp1395)

### Mercator straightens compass courses

**Remember:** The spherical Mercator map plots longitude horizontally and the integral of secant of latitude from the equator vertically.

*True by definition.* MSC 86A30 (Geodesy, mapping problems). arXiv physics.geo-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The spherical Mercator map uses longitude as its horizontal coordinate and the integral of the secant of latitude from the equator as its vertical coordinate.

**Problem.** A course that keeps a constant angle to geographic north maps to a straight line when longitude runs continuously across the map edges.

**How the definition helps.** The map stretches north–south distances by the secant of latitude, the same factor as east–west distances, so it preserves angles (our own). A course at a fixed angle to north therefore crosses the vertical meridian lines at that same fixed angle (our own). A curve that meets parallel straight lines at a fixed angle is itself straight (our own).

**Wikipedia:** [Mercator projection](https://en.wikipedia.org/wiki/Mercator_projection). It says: “representing rhumb lines as straight lines”

**Sources:**

- [J. P. Snyder, Map projections: A working manual (1987)](https://doi.org/10.3133/pp1395)

### The geoid follows local level

**Remember:** The geoid is the constant-potential surface of Earth’s effective gravity including rotation, chosen to fit mean sea level.

*True by definition.* MSC 86A30 (Geodesy, mapping problems). arXiv physics.geo-ph. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The geoid is the surface on which Earth's effective gravitational potential, including the effect of rotation, is constant, chosen to fit mean sea level.

**Problem.** In the reference gravity field, a plumb line meets the geoid at right angles wherever gravity is nonzero.

**How the definition helps.** The potential does not change along the surface, so its gradient, gravity, has no tangential part and is normal to the surface wherever it is nonzero (our own). A reference ellipsoid's normal need not point along real gravity (our own).

**Wikipedia:** [Geoid](https://en.wikipedia.org/wiki/Geoid). It says: “the geoid is, by definition, a surface upon which the force of gravity is perpendicular everywhere, apart from temporary tidal fluctuations.”

**Sources:** none listed.

### Depth integration removes Ekman viscosity

**Remember:** Ekman transport is the depth integral of horizontal ocean current minus the interior current balancing pressure and Earth's rotation.

*True by definition.* MSC 86A05 (Hydrology, hydrography, oceanography). arXiv physics.ao-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Ekman transport is the depth integral of the horizontal ocean current in excess of the interior current. The interior current is the one that balances horizontal pressure forces against the effect of Earth’s rotation.

**Problem.** Consider steady, horizontally uniform flow of constant density away from the equator, with zero stress at the layer base. The transport points perpendicular to nonzero surface wind stress, to its right in the Northern Hemisphere and left in the Southern Hemisphere.

**How the definition helps.** Integrating the momentum balance over depth replaces the unknown internal friction by the stresses at the top and bottom of the layer (our own). With zero stress at the base, the Coriolis parameter times the transport turned by a right angle equals surface stress over density (our own). So the transport is perpendicular to the stress, on a side set by the sign of the Coriolis parameter, the local rotation strength (our own). That sign is positive in the north and negative in the south, which gives right and left (our own).

**Wikipedia:** [Ekman transport](https://en.wikipedia.org/wiki/Ekman_transport). It says: “If all flow over the Ekman layer is integrated, the net transportation is at 90° to the right (left) of the surface wind”

**Sources:** none listed.

### Shallow-water potential vorticity follows parcels

**Remember:** Shallow-water potential vorticity is absolute vorticity, the vertical curl of horizontal velocity plus planetary rotation, divided by water depth.

*True by definition.* MSC 86A05 (Hydrology, hydrography, oceanography). arXiv physics.geo-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Shallow-water potential vorticity is absolute vorticity, the vertical curl of the horizontal velocity plus the planetary rotation term, divided by the water depth. Horizontal spreading lowers both by the same factor (our own).

**Problem.** In a smooth rotating shallow-water flow of positive depth, potential vorticity stays constant along each moving parcel. Assume no viscosity, external forcing or water sources.

**How the definition helps.** The momentum equation makes absolute vorticity change along a parcel at minus itself times the horizontal divergence, and water conservation gives the same law for depth (our own). The quotient rule then gives zero, even where vorticity vanishes (our own).

**Wikipedia:** [Potential vorticity](https://en.wikipedia.org/wiki/Potential_vorticity). It says: “The conserved quantity, in parentheses in equation (3), was later named the shallow water potential vorticity.”

**Sources:**

- [Carl-Gustaf Rossby, Relation between variations in the intensity of the zonal circulation of the atmosphere and the displacements of the semi-permanent centers of action (1939).](https://doi.org/10.1357/002224039806649023)

### Fixed rotation prevents geostrophic divergence

**Remember:** An f-plane is a flat local model with constant nonzero Coriolis parameter, and geostrophic wind balances rotation against pressure force.

*Rules out counterexamples.* MSC 86A10 (Meteorology and atmospheric physics). arXiv physics.geo-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An f-plane is a flat local model whose Coriolis parameter, the local strength of planetary rotation, is the same nonzero constant everywhere. The geostrophic wind is the horizontal wind that balances rotation against the pressure force.

**Problem.** Assume the geopotential, the effective gravitational potential per unit mass, has continuous second derivatives on a constant-pressure surface. On an f-plane, the geostrophic wind then has zero horizontal divergence.

**How the definition helps.** On an f-plane the geostrophic wind is a fixed multiple of the geopotential gradient turned through a right angle (our own). A gradient turned through a right angle has divergence zero by equality of mixed partial derivatives (our own). If rotation strength varied northward, an eastward geopotential gradient would give a northward wind whose speed varies northward, so the divergence would not vanish (our own).

**Wikipedia:** [F-plane](https://en.wikipedia.org/wiki/F-plane). It says: “the Coriolis parameter f, which measures the local effect of the planet's rotation, is a constant”

**Sources:** none listed.

### Layer thickness directs thermal wind

**Remember:** Geopotential is work per unit mass to lift air against gravity, and geopotential thickness between fixed pressure surfaces is upper minus lower geopotential.

*True by definition.* MSC 86A10 (Meteorology and atmospheric physics). arXiv physics.ao-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Geopotential is the work per unit mass needed to lift air against gravity. Geopotential thickness between two fixed pressure surfaces is the upper geopotential minus the lower one.

**Problem.** Assume gravity balances the vertical pressure force and Earth’s rotation balances the horizontal pressure force. Away from the equator, the upper wind minus the lower wind follows thickness contours wherever their gradient is nonzero.

**How the definition helps.** At each pressure level the balanced wind is the geopotential gradient turned through a right angle and divided by the Coriolis parameter (our own). The Coriolis parameter, the local strength of Earth’s rotation, is the same at both levels at one place. Subtracting gives the turned thickness gradient over that parameter, which is tangent to the thickness contours (our own).

**Wikipedia:** [Thermal wind](https://en.wikipedia.org/wiki/Thermal_wind). It says: “the thermal wind flows along thickness or temperature contours”

**Sources:** none listed.

### Fault-plane swaps preserve moment tensors

**Remember:** For slip on a flat fault in an isotropic elastic solid, the moment tensor is a(nsᵀ + snᵀ) with slip strength a, unit normal n, and unit slip s.

*True by definition.* MSC 86A15 (Seismology (including tsunami modeling), earthquakes), 74J15. arXiv physics.geo-ph. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The moment tensor of slip on a flat fault in an isotropic elastic solid is the symmetric matrix M = a(nsᵀ + snᵀ). Here n is the unit normal to the fault, s is the unit slip direction in the fault plane, and a is the slip strength.

**Problem.** Swapping the fault normal and the slip direction leaves the moment tensor unchanged. Thus the moment tensor alone cannot identify which of the two planes slipped.

**How the definition helps.** Swapping n and s exchanges the two terms nsᵀ and snᵀ, so their sum is unchanged (our own). The physical work lies in deriving the moment tensor from slip across an elastic fault (our own).

**Wikipedia:** [Focal mechanism](https://en.wikipedia.org/wiki/Focal_mechanism). It says: “It is impossible to determine solely from a focal mechanism which of the nodal planes is the fault plane.”

**Sources:** none listed.

### River order gaps survive pruning

**Remember:** Horton–Strahler order gives headwaters 1 and takes the max incoming order plus 1 on ties; Tokunaga T(i, j) for i &lt; j is expected order-i side branches per order-j branch.

*True by definition.* MSC 86A05 (Hydrology, hydrography, oceanography). arXiv physics.geo-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Horton–Strahler order of a binary river tree gives headwaters order one. A junction takes the larger incoming order, adding one if the two orders match. For i &lt; j, the Tokunaga coefficient T(i,j) is the expected number of order-i side branches entering order-j branches, per order-j branch.

**Problem.** Pruning removes headwaters and joins segments left with one input. If the Tokunaga coefficients do not depend on the tree's maximum order, pruning preserves them exactly when T(i,j) depends only on j − i.

**How the definition helps.** Pruning lowers every surviving order by one, so the pruned coefficient at (i,j) is the original coefficient at (i+1, j+1) (our own). Since the coefficients do not depend on maximum order, invariance means they are constant along each diagonal j − i (our own).

**Paper or page:** [Critical Tokunaga model for river networks](https://arxiv.org/abs/2106.02991v1). It says: “the Toeplitz property Tᵢ,ᵢ₊ₖ = Tₖ and Horton prune-invariance”

**Sources:**

- [Yevgeniy Kovchegov, Ilya Zaliapin and Efi Foufoula-Georgiou, Critical Tokunaga model for river networks (2021).](https://arxiv.org/abs/2106.02991v1)
- [Yevgeniy Kovchegov, Ilya Zaliapin and Efi Foufoula-Georgiou, Critical Tokunaga model for river networks (2022).](https://doi.org/10.1103/PhysRevE.105.014301)

### Steady water keeps discharge and head

**Remember:** In shallow water of depth h, velocity u, and bed height b, discharge is q = hu and energy per unit mass is E = u²/2 + g(h + b).

*Makes the theorem clean to state or prove.* MSC 86A05 (Hydrology, hydrography, oceanography), 65M08. arXiv physics.ao-ph. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** For shallow water of depth h and velocity u over a bed of height b, the equilibrium variables are q and E. The discharge q = hu is the water carried past a point per unit width. The energy per unit mass is E = u²/2 + g(h + b), where g is gravity.

**Problem.** In the paper's frictionless schemes for one-dimensional flow of positive depth, suppose q and E are constant across all cell and point data. Then every stored value has zero time derivative.

**How the definition helps.** The schemes reconstruct the flow from the equilibrium variables, so constant q and E give constant reconstructed data (our own). The discrete transport and bed-slope terms then cancel in both update equations (our own). For smooth steady flow, q and E stay constant even where depth and velocity vary (our own).

**Paper or page:** [A New Approach for Designing Well-Balanced Schemes for the Shallow Water Equations: A Combination of Conservative and Primitive Formulations](https://arxiv.org/abs/2304.07809). It says: “qⱼ = qⱼ₊½ ≡ q̂ = Const, Eⱼ = Eⱼ₊½ ≡ Ê = Const, ∀j”

**Sources:**

- [A New Approach for Designing Well-Balanced Schemes for the Shallow Water Equations: A Combination of Conservative and Primitive Formulations](https://arxiv.org/abs/2304.07809)

### Convexity removes hidden mass alternatives

**Remember:** A convex body D contains any segment between two of its points, here with piecewise smooth boundary in bounded Ω, connected exterior closure, and positive integrable contrast f.

*Makes the theorem clean to state or prove.* MSC 86A22 (Inverse problems in geophysics). arXiv physics.geo-ph. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A body D is convex if it contains the whole segment between any two of its points, so it has no hollows. Here D is unknown, has piecewise smooth boundary, and lies in a known bounded region Ω whose closure has connected exterior. Its density contrast f, the body's density minus the background density, is known, integrable and positive on Ω.

**Problem.** Enclose Ω in a convex domain with analytic boundary. Exact gravity measurements on any nonempty patch of that boundary determine D uniquely.

**How the definition helps.** Convexity rules out hollow bodies, which removes the basic ambiguity of exterior gravity (our own). By Newton’s shell theorem, a uniform ball and a concentric hollow shell of equal mass have the same exterior gravity (our own). The paper’s Theorem 0.1 proves uniqueness for the whole convex class.

**Paper or page:** [Learning on the correct class for domain inverse problems of gravimetry](https://arxiv.org/abs/2403.07393v1). It says: “D is convex, f ∈ L₁(Ω), and 0 &lt; f on Ω.”

**Sources:**

- [Yihang Chen and Wenbin Li, Learning on the correct class for domain inverse problems of gravimetry (2024).](https://arxiv.org/abs/2403.07393v1)
