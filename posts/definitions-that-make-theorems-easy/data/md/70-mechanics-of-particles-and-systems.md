### Mechanical work turns Newton's second law into kinetic energy change

**Remember:** Defining work as ∫ F · dr turns F = m dv/dt directly into the work–energy identity W = Δ(½mv²).

*True by definition.* Rank \#2010. MSC 70A05 (Axiomatics, foundations). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The mechanical work done by a force F acting on a particle along a path is the line integral W = ∫ F · dr of the force dotted with infinitesimal displacement.

**Problem.** Along any trajectory of a particle of constant mass, the total work done by the net force equals the change in its kinetic energy ½m\|v\|².

**How the definition helps.** Substituting F = m dv/dt and dr = v dt turns F · dr into m v · dv = d(½m\|v\|²), so the fundamental theorem of calculus gives W = ΔK in one line (our own). Any force perpendicular to velocity drops out automatically without solving for the path (our own).

**Wikipedia:** [Work (physics)](https://en.wikipedia.org/wiki/Work_%28physics%29). It says: “In science, work is the energy transferred to or from an object via the application of force along a displacement. Both force and displacement are vectors. The work done is given by the dot product of the two vectors, where the result is a scalar.”

**Sources:**

- L. D. Landau and E. M. Lifshitz, Mechanics (1976)

### Torque as r × F equates moments directly to angular momentum rate

**Remember:** Defining torque as τ = r × F matches d(r × p)/dt because v × p vanishes, giving τ = dL/dt directly.

*True by definition.* Rank \#4549. MSC 70A05 (Axiomatics, foundations), 70E15. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The torque (or moment of force) of a force F applied at position r relative to a fixed origin is the cross product τ = r × F.

**Problem.** The time rate of change of a particle's angular momentum L = r × p about a fixed origin equals the net torque τ acting on it.

**How the definition helps.** Differentiating r × p gives v × (mv) + r × dp/dt, where v × v = 0 identically and dp/dt = F, leaving τ = dL/dt immediately (our own). Radial forces parallel to r produce zero torque by definition (our own).

**Wikipedia:** [Torque](https://en.wikipedia.org/wiki/Torque). It says: “In classical mechanics, torque is the rotational correspondent of linear force. It is also referred to as the moment of force, or simply the moment. Just as a linear force is a push or a pull applied to a body, a torque can be thought of as a twist applied to an object with respect to a chosen axis.”

**Sources:**

- D. Kleppner and R. Kolenkow, An Introduction to Mechanics (2014)

### Spherically symmetric central forces guarantee planar conservative orbits

**Remember:** Requiring F(r) = f(\|r\|) r̂ kills torque so L stays fixed and guarantees a radial potential V(\|r\|).

*Rules out counterexamples.* Rank \#6269. MSC 70A05 (Axiomatics, foundations), 70F05. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A central force always points along the line joining a particle to a fixed center, F(r) = F(r) r̂; it is spherically symmetric when its signed magnitude depends only on the radial distance \|r\|.

**Problem.** Under any spherically symmetric central force, angular momentum is conserved, every trajectory stays in a fixed plane, and the force is conservative with a radial potential.

**How the definition helps.** Because F is parallel to r, torque r × F vanishes, fixing L = r × p and confining r to the plane perpendicular to L (our own). Requiring magnitude to depend only on \|r\| excludes non-conservative radial fields whose curl is nonzero, making V(r) = −∫ f(r) dr exact (our own).

**Wikipedia:** [Central force](https://en.wikipedia.org/wiki/Central_force). It says: “In classical mechanics, a central force on an object is a force that is directed towards or away from a point called center of force. However, a central force is conservative if and only if it is spherically symmetric or rotationally invariant.”

**Sources:**

- H. Goldstein, C. Poole, and J. Safko, Classical Mechanics (2002)

### Galilean invariance makes uniform drift invisible to mechanics

**Remember:** Boosts x′ = x − vt with t′ = t leave acceleration invariant, so Newton's laws match in all inertial frames.

*True by definition.* Rank \#7147. MSC 70A05 (Axiomatics, foundations). arXiv physics.class-ph, math-ph. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Galilean transformation shifts coordinates to a frame moving at constant velocity v by x′ = x − vt while keeping time t′ = t unchanged. Galilean invariance requires the laws of motion to keep the exact same form under every such boost.

**Problem.** No mechanical experiment performed inside an isolated system moving at constant velocity can detect that uniform velocity, and internal forces depend only on relative positions and velocities.

**How the definition helps.** Differentiating x′ = x − vt twice cancels the constant velocity v, so acceleration a′ = a is identical in both frames (our own). When interaction forces depend only on relative separations and velocities, Newton's equation F = ma is unchanged under every boost (our own).

**Wikipedia:** [Galilean invariance](https://en.wikipedia.org/wiki/Galilean_invariance). It says: “Galilean invariance or Galilean relativity states that the laws of motion are the same in all inertial frames of reference.”

**Sources:**

- Galileo Galilei, Dialogue Concerning the Two Chief World Systems (1632)
- V. I. Arnold, Mathematical Methods of Classical Mechanics (1978)

### Isolated systems guarantee total momentum conservation

**Remember:** Defining an isolated system by zero external interactions makes paired internal forces cancel, fixing total p.

*True by definition.* Rank \#7858. MSC 70A05 (Axiomatics, foundations), 70F10. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** An isolated mechanical system is a collection of particles subject to no external forces or torques, interacting solely through pairwise internal forces obeying Newton's third law.

**Problem.** The total linear momentum of an isolated system remains constant in time regardless of how complicated its internal collisions or forces are.

**How the definition helps.** Summing dp<sub>i</sub>/dt = ∑<sub>j≠i</sub> F<sub>ij</sub> over all particles pairs every internal force F<sub>ij</sub> with F<sub>ji</sub> = −F<sub>ij</sub>, so the total derivative vanishes identically (our own). All complexity of internal dynamics cancels out at once (our own).

**Wikipedia:** [Isolated system](https://en.wikipedia.org/wiki/Isolated_system). It says: “In physical science, an isolated system is either of the following: a physical system so far removed from other systems that it does not interact with them. An isolated system obeys the conservation law that its total energy–mass stays constant.”

**Sources:**

- Isaac Newton, Philosophiae Naturalis Principia Mathematica (1687)

### Fictitious forces restore Newton's second law in accelerating frames

**Remember:** Moving frame-acceleration terms onto the force side lets F = ma work unchanged inside rotating frames.

*True by definition.* Rank \#9713. MSC 70A05 (Axiomatics, foundations), 70B10. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A fictitious (or inertial) force is an apparent force −m a<sub>frame</sub> (including centrifugal, Coriolis, and Euler terms) added to real interaction forces when writing equations of motion in a non-inertial reference frame.

**Problem.** In any accelerating or rotating reference frame, a particle's relative acceleration satisfies m a<sub>rel</sub> = F<sub>real</sub> + F<sub>fictitious</sub>, preserving the formal structure of Newton's second law.

**How the definition helps.** Splitting inertial acceleration into relative acceleration plus frame-motion terms and moving the latter to the force side makes the equation hold algebraically (our own). The physical content is identifying the frame's angular velocity and origin acceleration relative to an inertial frame (our own).

**Wikipedia:** [Fictitious force](https://en.wikipedia.org/wiki/Fictitious_force). It says: “A fictitious force, also known as an inertial force or pseudo-force, is a force that appears to act on an object when its motion is described or experienced from a non-inertial frame of reference. These forces are necessary for describing motion correctly within an accelerating frame, ensuring that Newton's second law of motion remains applicable.”

**Sources:**

- H. Goldstein, C. Poole, and J. Safko, Classical Mechanics (2002)

### Impulse bypasses unknown collision force profiles

**Remember:** Defining impulse J = ∫ F dt makes momentum change Δp = J depend only on the integral, not the force profile.

*True by definition.* Rank \#13093. MSC 70A05 (Axiomatics, foundations), 70F35. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The impulse J of a force F(t) acting over a time interval \[t₁, t₂\] is its time integral J = ∫ F(t) dt.

**Problem.** The change in a body's linear momentum over any impact equals the total impulse, even when the peak force and duration are unknown.

**How the definition helps.** Integrating Newton's second law dp/dt = F(t) over \[t₁, t₂\] gives p(t₂) − p(t₁) = ∫ F(t) dt = J by the fundamental theorem of calculus (our own). In the instantaneous-impact limit, finite J produces a step jump in velocity without modeling contact deformation (our own).

**Wikipedia:** [Impulse (physics)](https://en.wikipedia.org/wiki/Impulse_%28physics%29). It says: “In classical mechanics, impulse (symbolized by J or Imp) is the change in momentum of an object. It is most often used to describe forces which act over short time periods, specifically in the case of impacts and collisions”

**Sources:**

- Isaac Newton, Philosophiae Naturalis Principia Mathematica (1687)

### Lange's inertial frames make Newton's first law partly a definition

**Remember:** Define an inertial frame by three non-coplanar free straight paths; every other free path tests Newton's law.

*True by definition. Confidence: medium.* Rank \#13466. MSC 70A05 (Axiomatics, foundations), 01A55. arXiv physics.class-ph, physics.hist-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In Lange’s sense, a frame is inertial if three free particles, thrown from one point in three non-coplanar directions, all move in straight lines.

**Problem.** In a Lange inertial frame, three free bodies thrown in non-coplanar directions move in straight lines by definition. The physical content of Newton's first law is that such frames exist and that every other free body then also moves in a straight line.

**How the definition helps.** The three reference paths are straight because that is the definition of the frame. That such frames exist, and that every other free body then moves straight, are empirical claims (our own reading).

**Wikipedia:** [Inertial frame of reference](https://en.wikipedia.org/wiki/Inertial_frame_of_reference). It says: “A reference frame in which a mass point thrown from the same point in three different (non co-planar) directions follows rectilinear paths each time it is thrown, is called an inertial frame.”

**Sources:** none listed.

### Angular velocity vectors reduce rigid-body velocity fields to ω × r

**Remember:** Mapping the skew matrix ṘRᵀ to one vector ω reduces every rigid-body point velocity to v<sub>0</sub> + ω × r.

*True by definition.* Rank \#2638. MSC 70B10 (Kinematics of a rigid body). arXiv physics.class-ph, math-ph. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a rigid body with rotation matrix R(t) ∈ SO(3), the angular velocity vector ω ∈ ℝ³ is the unique vector corresponding to the skew-symmetric matrix Ω = ṘRᵀ via Ω v = ω × v for all v ∈ ℝ³.

**Problem.** Every point of a rigid body at relative position r from a reference point O moves with velocity v = v<sub>O</sub> + ω × r, and the transport formula (dA/dt)<sub>space</sub> = (dA/dt)<sub>body</sub> + ω × A holds for every vector A.

**How the definition helps.** Differentiating R Rᵀ = I forces Ω = ṘRᵀ to be skew-symmetric, and in ℝ³ every skew-symmetric matrix acts as a cross product with a unique axial vector ω (our own). Differentiating x(t) = x<sub>O</sub>(t) + R(t)X then yields v = v<sub>O</sub> + ω × r in one step (our own).

**Wikipedia:** [Angular velocity](https://en.wikipedia.org/wiki/Angular_velocity). It says: “In kinematics, angular velocity (symbol ω or ω→, the lowercase Greek letter omega), also known as the angular frequency vector, is a three-dimensional Euclidean vector that uniquely identifies the plane, direction and angular speed of rotation of a particle rotating in a circle at constant speed in three dimensions.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics (1978)

### Polar moving bases split planar acceleration into radial and areal terms

**Remember:** Differentiating the rotating unit basis (e<sub>r</sub>, e\_θ) puts transverse acceleration into (1/r)d(r²θ̇)/dt directly.

*Makes the theorem clean to state or prove.* Rank \#9748. MSC 70B05 (Kinematics of a particle). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In plane polar coordinates (r, θ), the local orthonormal moving basis consists of the outward radial unit vector e<sub>r</sub> = (cos θ, sin θ) and the transverse unit vector e\_θ = (−sin θ, cos θ), satisfying ė<sub>r</sub> = θ̇ e\_θ and ė\_θ = −θ̇ e<sub>r</sub>.

**Problem.** A particle's planar acceleration equals (r̈ − rθ̇²) e<sub>r</sub> + (1/r)(d/dt)(r²θ̇) e\_θ, so any purely radial force immediately conserves r²θ̇.

**How the definition helps.** Differentiating r = r e<sub>r</sub> twice using ė<sub>r</sub> = θ̇ e\_θ and ė\_θ = −θ̇ e<sub>r</sub> collects the transverse component into rθ̈ + 2ṙθ̇ = (1/r)(d/dt)(r²θ̇) automatically (our own). Setting the transverse force to zero makes Kepler's area law immediate (our own).

**Wikipedia:** [Polar coordinate system](https://en.wikipedia.org/wiki/Polar_coordinate_system). It says: “Planar physical systems with bodies moving around a central point, or phenomena originating from a central point, are often simpler and more intuitive to model using polar coordinates.”

**Sources:**

- D. Kleppner and R. Kolenkow, An Introduction to Mechanics (2014)

### Frenet–Serret frames split acceleration into speed and turning

**Remember:** Using the moving tangent–normal basis T, N splits acceleration into tangential v̇ and centripetal v²κ.

*Makes the theorem clean to state or prove.* Rank \#11787. MSC 70B05 (Kinematics of a particle). arXiv physics.class-ph, math.DG. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Along a smooth path of nonzero speed v, the unit tangent T points along velocity and the principal normal N is the unit direction of dT/ds, where s is arc length and κ = \|dT/ds\| is curvature.

**Problem.** A particle's acceleration always lies in the osculating plane spanned by T and N, equal to v̇ T + v²κ N.

**How the definition helps.** Writing velocity as vT and differentiating with respect to time gives v̇ T + v(dT/ds)(ds/dt) = v̇ T + v²κ N directly by the product and chain rules (our own). The binormal component vanishes automatically because T′ points purely along N (our own).

**Wikipedia:** [Frenet–Serret formulas](https://en.wikipedia.org/wiki/Frenet%E2%80%93Serret_formulas). It says: “T is the unit vector tangent to the curve, pointing in the direction of motion. N is the normal unit vector, the derivative of T with respect to the arclength parameter of the curve, divided by its length.”

**Sources:**

- J. F. Frenet, Sur les courbes à double courbure (1847)
- J. A. Serret, Sur quelques formules relatives à la théorie des courbes à double courbure (1851)

### Virtual displacements eliminate ideal constraint forces from statics

**Remember:** Testing equilibrium along constraint-compatible virtual shifts kills workless reactions, leaving δW<sub>applied</sub> = 0.

*True by definition.* Rank \#1323. MSC 70C20 (Statics), 70H30, 49S05. arXiv physics.class-ph, math-ph. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** A virtual displacement δr is an infinitesimal change of configuration at frozen time compatible with all constraints. The virtual work δW is the dot product of forces with δr.

**Problem.** A mechanical system with ideal (workless) constraints is in static equilibrium if and only if the virtual work of applied forces vanishes for every virtual displacement.

**How the definition helps.** By definition, ideal constraint reactions do zero virtual work on every compatible δr, so they drop out completely without solving for reactions (our own). In independent generalized coordinates, δW = ∑ Q<sub>k</sub> δq<sub>k</sub> = 0 forces every generalized force Q<sub>k</sub> to vanish (our own).

**Wikipedia:** [Virtual work](https://en.wikipedia.org/wiki/Virtual_work). It says: “The principle of virtual work states that the virtual work of the applied forces is zero for all virtual movements of the system from static equilibrium.”

**Sources:**

- Joseph-Louis Lagrange, Mécanique Analytique (1788)
- Cornelius Lanczos, The Variational Principles of Mechanics (1949)

### Static equilibrium makes the torque reference point completely arbitrary

**Remember:** When ∑F = 0, shifting the moment point by a adds −a × ∑F = 0, so choosing a pivot kills unknown reactions.

*True by definition.* Rank \#3169. MSC 70C20 (Statics). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A rigid body is in static equilibrium when its velocity is zero and both the net force ∑ F<sub>i</sub> = 0 and the net torque ∑ r<sub>i</sub> × F<sub>i</sub> = 0 about some origin vanish.

**Problem.** If a rigid body is in static equilibrium, the net torque vanishes about every point in space, allowing moments to be taken about any support point to eliminate unknown reaction forces.

**How the definition helps.** Shifting the origin by a vector a changes total torque by ∑ (r<sub>i</sub> − a) × F<sub>i</sub> = ∑ r<sub>i</sub> × F<sub>i</sub> − a × (∑ F<sub>i</sub>), and the shift term vanishes identically whenever ∑ F<sub>i</sub> = 0 (our own). Picking a point where unknown reactions intersect removes them from the equation at once (our own).

**Wikipedia:** [Mechanical equilibrium](https://en.wikipedia.org/wiki/Mechanical_equilibrium). It says: “In classical mechanics, a particle is in mechanical equilibrium if the net force on that particle is zero. In a rotational mechanical equilibrium the angular momentum of the object is conserved and the net torque is zero. If a particle in equilibrium has zero velocity, that particle is in static equilibrium.”

**Sources:**

- J. L. Meriam and L. G. Kraige, Engineering Mechanics: Statics (2012)

### Force couples define pure moments independent of the reference point

**Remember:** Equal opposite forces F and −F yield zero net force and moment (r<sub>1</sub> − r<sub>2</sub>) × F, which is free of origin choice.

*True by definition.* Rank \#8713. MSC 70C20 (Statics). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A force couple consists of two parallel forces F and −F of equal magnitude and opposite direction acting along distinct lines of action separated by a displacement vector d = r<sub>1</sub> − r<sub>2</sub>.

**Problem.** A couple produces zero net translational force and the exact same moment M = d × F about every point in space, so couples add as free vectors anywhere on a rigid body.

**How the definition helps.** Computing the torque about any point P gives (r<sub>1</sub> − P) × F + (r<sub>2</sub> − P) × (−F) = (r<sub>1</sub> − r<sub>2</sub>) × F, where P cancels out completely (our own). Because a couple acts purely on rotation, it can be shifted anywhere on a rigid body without changing static equivalence (our own).

**Wikipedia:** [Couple (mechanics)](https://en.wikipedia.org/wiki/Couple_%28mechanics%29). It says: “In physics, a couple is a pair of forces that are equal in magnitude but opposite in direction. A couple induces a torque without inducing a net external force, and hence, a couple has no effect on the acceleration of the center of mass of the body (or system of bodies) on which it is acting on.”

**Sources:**

- L. Poinsot, Éléments de statique (1803)

### Centroids collapse uniform distributed loads into one resultant force

**Remember:** Weighting position by load intensity locates the centroid where one point force reproduces both total load and moment.

*True by definition.* Rank \#10513. MSC 70C20 (Statics). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The centroid of a geometric region or uniform body is the mean position x̄ = (∫ x dV)/V of all its points, coinciding with the center of gravity in a uniform gravitational field.

**Problem.** For static equilibrium of a rigid body under uniform gravity or distributed pressure, the entire distributed load is statically equivalent to the total force applied at the centroid.

**How the definition helps.** The total moment ∫ r × (ρ g dV) pulls the constant vector ρ g outside the integral, leaving (∫ r dV) × ρ g = x̄ × W directly (our own). Thus force and torque balance never need the full mass distribution once W and x̄ are known (our own).

**Wikipedia:** [Centroid](https://en.wikipedia.org/wiki/Centroid). It says: “In mathematics and physics, the centroid, also known as a geometric center or center of figure, of a plane figure or solid figure is the mean position of all the points in the figure. In geometry, one often assumes uniform mass density, in which case the barycenter or center of mass coincides with the centroid.”

**Sources:**

- Archimedes, On the Equilibrium of Planes (c. 250 BC)

### Free-body cuts expose internal structural forces as external reactions

**Remember:** Isolating a subsystem and replacing each cut by explicit reaction forces turns internal tensions into solvable loads.

*Makes the theorem clean to state or prove.* Rank \#11337. MSC 70C20 (Statics). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A free-body diagram isolates a chosen body or cut subsection of a structure and replaces every contact, support, and severed internal member by explicit external force and moment vectors.

**Problem.** Applying equilibrium to free-body cuts systematically determines internal member tensions, shear forces, and bending moments that cancel out in global equilibrium of the whole structure.

**How the definition helps.** Internal action-reaction pairs cancel when summing over the entire assembly, hiding them from global balance; cutting across selected members turns one half of each pair into an external force on the isolated piece (our own). Method-of-joints and method-of-sections both rely directly on this isolation (our own).

**Wikipedia:** [Free body diagram](https://en.wikipedia.org/wiki/Free_body_diagram). It says: “In physics and engineering, a free body diagram (FBD; also called a force diagram) is a graphical illustration used to visualize the applied forces, moments, and resulting reactions on a free body in a given condition.”

**Sources:**

- R. C. Hibbeler, Engineering Mechanics: Statics (2015)

### The angle of repose turns static friction inequalities into slope geometry

**Remember:** Setting tan φ = μ<sub>s</sub> turns Coulomb's inequality \|F<sub>t</sub>\| ≤ μ<sub>s</sub> N into a geometric cone bounding stable slopes.

*True by definition.* Rank \#12531. MSC 70C20 (Statics), 70F40. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The angle of repose (or friction angle) φ = arctan μ<sub>s</sub> is the steepest inclination angle relative to the horizontal at which a block or granular slope stays at rest under static friction coefficient μ<sub>s</sub> without sliding.

**Problem.** A block on an incline remains in static equilibrium regardless of its mass if and only if the slope angle θ satisfies θ ≤ φ, equivalently when the resultant contact force lies inside the friction cone.

**How the definition helps.** Balancing gravity along and normal to the plane gives F<sub>t</sub> = mg sin θ and N = mg cos θ, so \|F<sub>t</sub>\| ≤ μ<sub>s</sub> N cancels mg and becomes tan θ ≤ μ<sub>s</sub> = tan φ immediately (our own). Mass drops out, reducing incipient slip to a purely geometric angle test (our own).

**Wikipedia:** [Angle of repose](https://en.wikipedia.org/wiki/Angle_of_repose). It says: “The angle of repose, or critical angle of repose, of a granular material is the steepest angle of descent or dip relative to the horizontal plane on which the material can be piled without slumping. At this angle, the material on the slope face is on the verge of sliding.”

**Sources:**

- C.-A. de Coulomb, Théorie des machines simples (1785)

### Zero contact velocity makes pure rolling friction workless

**Remember:** Requiring zero velocity at the contact point locks v<sub>cm</sub> = ω × r and makes static friction do zero instantaneous work.

*True by definition.* Rank \#5379. MSC 70E18 (Motion of a rigid body in contact with a solid surface). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Pure rolling (rolling without slipping) is motion of a rigid body on a stationary surface such that the material point of the body instantaneously touching the surface has zero velocity: v<sub>C</sub> = v<sub>cm</sub> + ω × r<sub>C</sub> = 0.

**Problem.** In pure rolling, static friction acts to enforce rotation yet performs zero mechanical work, so total mechanical energy is conserved even on rough inclines.

**How the definition helps.** Instantaneous power delivered by the contact friction force is F<sub>f</sub> · v<sub>C</sub>, which vanishes identically because v<sub>C</sub> = 0 at every instant (our own). In 1D rolling down a slope, the kinematic lock v = Rω reduces acceleration directly via energy conservation (our own).

**Wikipedia:** [Rolling](https://en.wikipedia.org/wiki/Rolling). It says: “Rolling where there is no sliding is referred to as pure rolling. for a frame of reference in which the rolling plane is at rest, the instantaneous velocity of all the points of contact (for instance, a generating line segment of a cylinder) of the rolling object is zero.”

**Sources:**

- D. Kleppner and R. Kolenkow, An Introduction to Mechanics (2014)

### Radius of gyration replaces distributed inertia by one equivalent length

**Remember:** Defining k = √(I/m) summarizes any mass shape in one length, giving compound pendulum length l<sub>eff</sub> = d + k²/d.

*True by definition.* Rank \#12101. MSC 70E15 (Free motion of a rigid body). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The radius of gyration k of a rigid body of mass m and moment of inertia I about an axis is the radial distance k = √(I/m) at which concentrating the entire mass produces the same moment of inertia.

**Problem.** Any compound physical pendulum pivoted at distance d from its center of mass has the exact period of a simple pendulum of length l<sub>eff</sub> = d + k<sub>cm</sub>²/d, symmetric under swapping pivot and oscillation center.

**How the definition helps.** By the parallel-axis theorem, I<sub>O</sub> = m(k<sub>cm</sub>² + d²), so the small-angle frequency ω² = mgd/I<sub>O</sub> cancels mass m completely and becomes g/(d + k<sub>cm</sub>²/d) (our own). The product d(l<sub>eff</sub> − d) = k<sub>cm</sub>² immediately proves Huygens' reversibility of Kater's pendulum (our own).

**Wikipedia:** [Radius of gyration](https://en.wikipedia.org/wiki/Radius_of_gyration). It says: “The radius of gyration or gyradius of a body about the axis of rotation is defined as the radial distance to a point which would have a moment of inertia the same as the body's actual distribution of mass, if the total mass of the body were concentrated there.”

**Sources:**

- C. Huygens, Horologium Oscillatorium (1673)

### Mass centers follow net external force

**Remember:** Weighting positions by mass defines the center of mass so paired internal forces cancel, leaving Ma = F<sub>ext</sub>.

*True by definition.* Rank \#1352. MSC 70F10 (n-body problems). arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The center of mass is the average of the particle positions, each weighted by its mass.

**Problem.** Consider particles of constant positive mass whose internal forces cancel in pairs. The external forces sum to total mass times the acceleration of the center of mass.

**How the definition helps.** Differentiating the weighted average twice gives total mass times the center’s acceleration as the sum of each mass times its acceleration (our own). By Newton’s second law, that sum is the total force (our own). Internal forces cancel in pairs, so only external forces remain (our own). An unweighted average gives no such identity when the masses differ (our own).

**Wikipedia:** [Center of mass](https://en.wikipedia.org/wiki/Center_of_mass). It says: “where the weighted relative position of the distributed mass sums to zero.”

**Sources:** none listed.

### Angular momentum as r × p gives Kepler's area law

**Remember:** Defining L = r × p makes central torque vanish and areal speed equal \|L\|/(2m), giving equal areas in equal times.

*True by definition. Confidence: medium.* Rank \#3882. MSC 70F15 (Celestial mechanics), 70F05. arXiv physics.class-ph, math-ph. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The angular momentum of a particle of fixed mass m about a center is L = r × p. Here r is its position from the center and p is its mass times its velocity.

**Problem.** A particle under a central force, one directed along the line to a fixed center, sweeps out equal areas in equal times.

**How the definition helps.** The areal speed equals \|L\|/(2m), since a small swept triangle is half the parallelogram spanned by r and its change. A central force is parallel to r, so its torque is zero and L is constant. No inverse-square law is needed.

**Wikipedia:** [Kepler's laws of planetary motion](https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion). It says: “Since the final expression is proportional to the total angular momentum (r × p), Kepler's equal area law will hold for any system that conserves angular momentum.”

**Paper or page:** [Kepler's Laws of Planetary Motion/Second Law](https://proofwiki.org/wiki/Kepler's_Laws_of_Planetary_Motion/Second_Law). It says: “The line joining the sun and a planet sweeps out equal areas in equal times.”

**Sources:** none listed.

### Capstan friction integration gives exponential tension gain independent of radius

**Remember:** Balancing an arc dθ of rope sets dT = μ T dθ, canceling drum radius R to yield T<sub>load</sub> = T<sub>hold</sub> e<sup>μφ</sup>.

*True by definition.* Rank \#11372. MSC 70F40 (Problems involving a system of particles with friction), 70C20. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a flexible rope wrapped through total angle φ around a cylindrical bollard with friction coefficient μ, incipient slip occurs when local normal force dN = T dθ balances tangential friction dT = μ dN on every infinitesimal arc dθ.

**Problem.** The maximum holding ratio of a capstan or belt drive grows exponentially with wrap angle as T<sub>load</sub> / T<sub>hold</sub> = e<sup>μφ</sup>, completely independent of cylinder radius.

**How the definition helps.** Normal equilibrium on an infinitesimal arc dθ gives dN = 2T sin(dθ/2) = T dθ, so the cylinder radius never enters the balance (our own). Substituting dN into Coulomb's threshold dT = μ dN yields dT/T = μ dθ, integrating to e<sup>μφ</sup> in one step (our own).

**Wikipedia:** [Capstan equation](https://en.wikipedia.org/wiki/Capstan_equation). It says: “The capstan equation or belt friction equation, also known as the Euler–Eytelwein formula describes the tension required to cause slippage of a flexible line (such as a rope, wire rope, or a belt) that is wound around a cylinder and tensioned on its opposite side.”

**Sources:**

- L. Euler, Remarques sur l'effet du frottement dans l'équilibre (1762)

### Path-independent work guarantees potential energy exists

**Remember:** Defining a conservative force by path-independent work makes work from a base point a potential Φ with F = −∇Φ.

*True by definition.* Rank \#1375. MSC 70H33 (Symmetries and conservation laws, reverse symmetries, invariant manifolds and their bifurcations, reduction for problems in Hamiltonian and Lagrangian mechanics), 70G45. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** A force field is conservative if the work it does on a particle moving between two points does not depend on the path.

**Problem.** A continuous conservative force F on an open connected region has a potential energy Φ satisfying F = −∇Φ. A particle subject only to this time-independent force conserves mechanical energy.

**How the definition helps.** Path independence makes the work from a fixed base point to x a function of x alone. Minus that work function is a potential Φ, and differentiating along short coordinate segments gives F = −∇Φ (our own). The work–energy theorem then keeps kinetic plus potential energy constant (our own).

**Wikipedia:** [Conservative force](https://en.wikipedia.org/wiki/Conservative_force). It says: “In physics, a conservative force is a force with the property that the total work done by the force in moving a particle between two points is independent of the path taken.”

**Sources:** none listed.

### Quality factor Q unifies energy decay rate and resonance sharpness

**Remember:** Defining Q as stored energy over energy lost per radian fixes both resonant peak gain Q and fractional bandwidth 1/Q.

*True by definition.* Rank \#7889. MSC 70J30 (Free motions in linear vibration theory), 70J35. arXiv physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The quality factor Q of a lightly damped harmonic resonator is the dimensionless ratio of energy stored in the oscillator to energy dissipated per radian of oscillation, equaling Q = 1/(2ζ) for damping ratio ζ.

**Problem.** For any high-Q linear resonator, the single dimensionless number Q simultaneously determines its ring-down cycle count (∼ Q/π), its resonant amplitude amplification (≈ Q), and its half-power bandwidth ratio (Δω/ω<sub>0</sub> = 1/Q).

**How the definition helps.** Because the Lorentzian power-response curve \|H(ω)\|² = 1/((ω<sub>0</sub>² − ω²)² + (ω<sub>0</sub> ω / Q)²) depends on damping solely through Q, setting \|H\|² to half its peak immediately yields Δω/ω<sub>0</sub> = 1/Q (our own). Time-domain decay and frequency-domain selectivity are therefore inverse faces of one parameter (our own).

**Wikipedia:** [Q factor](https://en.wikipedia.org/wiki/Q_factor). It says: “In physics and engineering, the quality factor or Q factor is a dimensionless parameter that describes how underdamped an oscillator or resonator is. The more general definition is the ratio of the initial energy stored in the resonator to the energy lost in one radian of the cycle of oscillation.”

**Sources:**

- A. P. French, Vibrations and Waves (1971)

### The damping ratio gives one threshold for oscillations

**Remember:** Rescaling drag by critical damping defines ζ = c/(2√(km)), so free oscillations occur if and only if ζ &lt; 1.

*Makes the theorem clean to state or prove.* Rank \#10547. MSC 70J30 (Free motions in linear vibration theory). arXiv math-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A mass–spring system has mass m &gt; 0, stiffness k &gt; 0 and displacement q from equilibrium. Drag exerts the force −cq̇ with c ≥ 0. The damping ratio is ζ = c/(2√(km)), the drag coefficient c as a fraction of the critical value 2√(km).

**Problem.** Every nonzero free motion crosses equilibrium repeatedly when ζ&lt;1. When ζ≥1, each nonzero free motion crosses equilibrium at most once.

**How the definition helps.** In time units of √(m/k), the motion obeys q̈ + 2ζq̇ + q = 0 (our own). The roots of s² + 2ζs + 1 are complex exactly when ζ &lt; 1 (our own). Complex roots give sines and cosines times e<sup>(−ζt)</sup>, which cross zero repeatedly. Real roots, with a factor t for a repeated root, give a sum of two exponentials that vanishes at most once (our own).

**Wikipedia:** [Damping](https://en.wikipedia.org/wiki/Damping). It says: “The damping ratio expresses the level of damping in a system relative to critical damping”

**Sources:** none listed.

### Hohmann bitangent ellipses minimize two-burn coplanar orbital transfers

**Remember:** A transfer ellipse tangent to both circular orbits aligns impulses with velocity, minimizing two-burn transfer Δv.

*Makes the theorem clean to state or prove.* Rank \#7927. MSC 70M20 (Orbital mechanics), 49N90, 49N25. arXiv physics.space-ph, astro-ph.EP. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Hohmann transfer orbit is a half-elliptic trajectory whose periapsis and apoapsis are tangent to two coaxial coplanar circular orbits of radii r₁ and r₂.

**Problem.** Among all two-impulse coplanar transfers between circles with r₂/r₁ ≤ 11.94, the Hohmann ellipse achieves the globally minimum total velocity increment Δv.

**How the definition helps.** Tangency at both endpoints makes each burn purely collinear with orbital velocity, extracting the maximum semi-major axis change per unit Δv without wasting radial impulse (our own). Vis-viva algebra then gives both burn magnitudes and transfer time π√((r₁+r₂)³/(8μ)) in closed form (our own).

**Wikipedia:** [Hohmann transfer orbit](https://en.wikipedia.org/wiki/Hohmann_transfer_orbit). It says: “The maneuver is accomplished by placing the craft into an elliptical transfer orbit that is tangential to both the initial and target orbits.”

**Sources:**

- W. Hohmann, Die Erreichbarkeit der Himmelskörper (1925)

### Specific orbital energy links speed directly to semi-major axis

**Remember:** Specific orbital energy ε = v²/2 − μ/r = −μ/(2a) gives vis-viva speed v² = μ(2/r − 1/a) at every radius.

*Makes the theorem clean to state or prove.* Rank \#11806. MSC 70M20 (Orbital mechanics), 70F05. arXiv astro-ph.EP, physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a gravitational two-body orbit with parameter μ = G(m₁ + m₂), the specific orbital energy ε = v²/2 − μ/r is total mechanical energy divided by reduced mass.

**Problem.** Along any Kepler conic with semi-major axis a, speed and radius obey the vis-viva equation v² = μ(2/r − 1/a), independent of eccentricity.

**How the definition helps.** Evaluating the conserved ε and angular momentum at periapsis and apoapsis eliminates eccentricity and gives ε = −μ/(2a) (our own). Equating v²/2 − μ/r to −μ/(2a) yields the vis-viva formula immediately, turning Hohmann transfer Δv calculations into algebra (our own).

**Wikipedia:** [Specific orbital energy](https://en.wikipedia.org/wiki/Specific_orbital_energy), [Vis-viva equation](https://en.wikipedia.org/wiki/Vis-viva_equation). It says: “In the gravitational two-body problem, the specific orbital energy ε (or specific vis-viva energy) of two orbiting bodies is the constant quotient of their mechanical energy (the sum of their mutual potential energy, ε<sub>p</sub>, and their kinetic energy, ε<sub>k</sub>) to their reduced mass.”

**Sources:**

- Roger R. Bate, Donald D. Mueller, and Jerry E. White, Fundamentals of Astrodynamics (1971)

### Delta-v budgets turn multi-burn spacecraft missions into scalar addition

**Remember:** Cumulative impulse per unit mass Δv = ∫\|T/m\| dt makes multi-burn mission requirements strictly additive.

*Makes the theorem clean to state or prove.* Rank \#9784. MSC 70P05 (Variable mass, rockets), 70M20. arXiv physics.space-ph, physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The delta-v of a propulsive maneuver is the scalar time integral ∫ \|T(t)\|/m(t) dt of thrust acceleration, measuring total impulse per unit instantaneous spacecraft mass.

**Problem.** Because individual maneuvers combine additively into a single mission delta-v budget Δv<sub>tot</sub> = ∑ Δv<sub>i</sub>, total propellant mass ratio follows immediately from one rocket-equation exponential exp(Δv<sub>tot</sub>/v<sub>e</sub>).

**How the definition helps.** Even though propellant mass shrinks nonlinearly across burns, integrating thrust acceleration normalizes out instantaneous mass so separate burns add linearly (our own). Mission designers can therefore sum orbital transfers independently of spacecraft weight before sizing fuel tanks (our own).

**Wikipedia:** [Delta-v](https://en.wikipedia.org/wiki/Delta-v). It says: “as used in spacecraft flight dynamics, is a measure of the impulse per unit of spacecraft mass that is needed to perform a maneuver such as launching from or landing on a planet or moon, or an in-space orbital maneuver.”

**Sources:**

- J. R. Wertz, D. F. Everett, and J. J. Puschell, Space Mission Engineering (2011)

### Specific impulse normalizes thrust to exhaust speed independent of engine size

**Remember:** Dividing thrust by propellant weight flow gives I<sub>sp</sub> = v<sub>e</sub>/g₀ in seconds, ranking engines independent of scale.

*True by definition.* Rank \#10586. MSC 70P05 (Variable mass, rockets). arXiv physics.space-ph, physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Specific impulse I<sub>sp</sub> = F/(ṁ g₀) = v<sub>e</sub>/g₀ is the impulse delivered per unit sea-level weight of expended propellant, measured universally in seconds.

**Problem.** Specific impulse provides a scale-free, unit-system-independent efficiency figure that plugs directly into the rocket equation as Δv = g₀ I<sub>sp</sub> ln(m₀/m<sub>f</sub>).

**How the definition helps.** Dividing out both mass flow rate ṁ and standard gravity g₀ removes engine size and SI-versus-imperial unit ambiguity simultaneously (our own). Propellant chemistry and nozzle performance thus collapse into one scalar number directly proportional to achievable Δv (our own).

**Wikipedia:** [Specific impulse](https://en.wikipedia.org/wiki/Specific_impulse). It says: “It is defined as the ratio of change in momentum (impulse) to the propulsive mass expended, usually fuel. It is equivalent to thrust per mass flow rate.”

**Sources:**

- G. P. Sutton and O. Biblarz, Rocket Propulsion Elements (2017)

### Payload and structural mass fractions optimize multistage rocket staging

**Remember:** Separating structural ratio ε from payload fraction λ proves shedding empty stages beats the single-stage Δv cap.

*Makes the theorem clean to state or prove.* Rank \#11403. MSC 70P05 (Variable mass, rockets). arXiv physics.space-ph, physics.class-ph. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For each rocket stage, the payload fraction λ is payload mass over total initial mass, while the structural ratio ε is dry stage mass over dry plus propellant mass.

**Problem.** A single stage faces a hard ceiling Δv &lt; v<sub>e</sub> ln(1/ε), whereas optimizing N jettisoned stages via Lagrange multipliers raises achievable Δv arbitrarily and equalizes stage Δv for identical engines and structural ratios.

**How the definition helps.** Factoring the overall payload fraction as a product ∏ λ<sub>k</sub> of per-stage ratios turns staging optimization into a separable convex constraint on ∑ Δv<sub>k</sub> (our own). Dropping dead tank mass between stages avoids accelerating empty structure exponentially (our own).

**Wikipedia:** [Payload fraction](https://en.wikipedia.org/wiki/Payload_fraction), [Multistage rocket](https://en.wikipedia.org/wiki/Multistage_rocket). It says: “The payload fraction is the quotient of the payload mass and the total vehicle mass at the start of its journey. It is a function of specific impulse, propellant mass fraction and the structural coefficient.”

**Sources:**

- H. D. Curtis, Orbital Mechanics for Engineering Students (2014)

### Thrust-to-weight ratios govern liftoff clearance and ascent gravity losses

**Remember:** Dimensionless T/W &gt; 1 sets the liftoff threshold and quantifies ascent gravity loss ∫ g sin γ dt.

*Makes the theorem clean to state or prove.* Rank \#12316. MSC 70P05 (Variable mass, rockets). arXiv physics.space-ph, physics.class-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The thrust-to-weight ratio T/(mg) compares engine thrust to local vehicle weight, while gravity loss Δv<sub>grav</sub> = ∫ g sin γ dt measures the velocity increment spent merely fighting gravity along flight-path angle γ.

**Problem.** Vertical liftoff requires initial T/W &gt; 1, and increasing T/W shortens burn time in a gravity well, reducing ascent gravity loss monotonically toward zero in the impulsive limit.

**How the definition helps.** Integrating the tangential equation of motion splits ideal Tsiolkovsky Δv cleanly into achieved speed plus explicit gravity and drag loss integrals (our own). Normalizing thrust by weight isolates why high-thrust boosters minimize vertical-climb losses while low-thrust ion engines work only in orbit (our own).

**Wikipedia:** [Thrust-to-weight ratio](https://en.wikipedia.org/wiki/Thrust-to-weight_ratio), [Gravity loss](https://en.wikipedia.org/wiki/Gravity_loss). It says: “Gravity losses depend on the time over which thrust is applied as well the direction the thrust is applied in. Gravity losses as a proportion of delta-v are minimised if maximum thrust is applied for a short time”

**Sources:**

- G. P. Sutton and O. Biblarz, Rocket Propulsion Elements (2017)

### Mass ratio makes ideal rocket delta-v path-independent

**Remember:** Using mass ratio m₀/m<sub>f</sub> and exhaust speed v<sub>e</sub> gives Δv = v<sub>e</sub> ln(m₀/m<sub>f</sub>), independent of thrust timing.

*Makes the theorem clean to state or prove.* Rank \#12855. MSC 70P05 (Variable mass, rockets). arXiv physics.class-ph, physics.space-ph. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a rocket expelling propellant at constant relative exhaust speed v<sub>e</sub>, the mass ratio is m₀/m<sub>f</sub>, initial wet mass divided by final dry mass.

**Problem.** In force-free space, the total speed gain Δv equals v<sub>e</sub> ln(m₀/m<sub>f</sub>), regardless of how thrust varies over time.

**How the definition helps.** Momentum conservation gives m dv = −v<sub>e</sub> dm, which separates time out completely as dv = −v<sub>e</sub> dm/m (our own). Integrating from m₀ to m<sub>f</sub> yields v<sub>e</sub> ln(m₀/m<sub>f</sub>), depending only on the ratio m₀/m<sub>f</sub> and not on the burn rate dm/dt (our own).

**Wikipedia:** [Tsiolkovsky rocket equation](https://en.wikipedia.org/wiki/Tsiolkovsky_rocket_equation). It says: “The maximum change of velocity of the vehicle, Δv (with no external forces acting) is: Δv = v<sub>e</sub> ln(m₀/m<sub>f</sub>)”

**Sources:**

- Konstantin Tsiolkovsky, Exploration of Outer Space by Means of Rocket Devices (1903)

### D'Alembert inertial forces turn constrained dynamics into static virtual work

**Remember:** Treating −m<sub>i</sub> a<sub>i</sub> as an inertial force puts ∑(F<sub>i</sub> − m<sub>i</sub> a<sub>i</sub>)·δr<sub>i</sub> = 0 in static form, erasing ideal reactions.

*Makes the theorem clean to state or prove.* Rank \#1521. MSC 70A05 (Axiomatics, foundations), 70H30, 49S05. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** D'Alembert's principle introduces the reversed effective (inertial) force −m<sub>i</sub> a<sub>i</sub> on each particle and states that the total virtual work of applied plus inertial forces vanishes for every reversible virtual displacement compatible with the constraints: ∑ (F<sub>i</sub> − m<sub>i</sub> a<sub>i</sub>) · δr<sub>i</sub> = 0.

**Problem.** A constrained mechanical system with workless ideal constraints obeys equations of motion depending only on applied forces and kinematics, completely free of unknown constraint reactions.

**How the definition helps.** Writing Newton's law as (F<sub>i</sub> + R<sub>i</sub> − m<sub>i</sub> a<sub>i</sub>) = 0 and dotting with admissible virtual displacements δr<sub>i</sub> eliminates the constraint reactions R<sub>i</sub> whenever ∑ R<sub>i</sub> · δr<sub>i</sub> = 0 (our own). Expanding δr<sub>i</sub> in independent generalized coordinates immediately yields Lagrange's equations (our own).

**Wikipedia:** [D'Alembert's principle](https://en.wikipedia.org/wiki/D%27Alembert%27s_principle). It says: “D'Alembert's principle generalizes the principle of virtual work from static to dynamical systems by introducing forces of inertia which, when added to the applied forces in a system, result in dynamic equilibrium.”

**Sources:**

- J. le Rond d'Alembert, Traité de dynamique (1743)
- C. Lanczos, The Variational Principles of Mechanics (1949)

### The inhomogeneous Galilean group packages all ten classical symmetries

**Remember:** Collecting boosts, rotations, and spacetime translations into one 10D Lie group unifies all ten classical invariants.

*Makes the theorem clean to state or prove.* Rank \#10768. MSC 70A05 (Axiomatics, foundations), 70G65. arXiv math-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The inhomogeneous Galilean group is the 10-dimensional Lie group generated by time translations, spatial translations, spatial rotations, and constant-velocity Galilean boosts acting on Newtonian spacetime ℝ × ℝ³.

**Problem.** An isolated Newtonian mechanical system invariant under the inhomogeneous Galilean group automatically possesses ten first integrals: energy, linear momentum, angular momentum, and uniform center-of-mass motion.

**How the definition helps.** Packaging all four spacetime symmetry types into a single Lie group lets Noether's theorem or momentum maps generate all ten conserved quantities uniformly from its Lie algebra generators (our own). Unlike Lorentz transformations, boosts commute with each other and preserve absolute time intervals (our own).

**Wikipedia:** [Galilean transformation](https://en.wikipedia.org/wiki/Galilean_transformation). It says: “These transformations together with spatial rotations and translations in space and time form the inhomogeneous Galilean group (assumed throughout below). The Galilean group is the group of motions of Galilean relativity acting on the four dimensions of space and time, forming the Galilean geometry.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics (1978)

### Unit quaternions compose 3D rotations without gimbal lock

**Remember:** Lifting SO(3) to unit quaternions q = cos(θ/2) + u sin(θ/2) removes gimbal lock and composes rotations by product.

*Makes the theorem clean to state or prove.* Rank \#4760. MSC 70B10 (Kinematics of a rigid body), 70B15. arXiv physics.class-ph, cs.RO. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A unit quaternion (versor) q = cos(θ/2) + u sin(θ/2) encodes rotation by angle θ about unit axis u, acting on a vector v by conjugation qvq⁻¹.

**Problem.** Unit quaternions give a smooth, singularity-free global parameterization of all 3D orientations whose multiplication directly composes rotations.

**How the definition helps.** Because the 3-sphere S³ double-covers SO(3) via q ↦ (v ↦ qvq⁻¹), no coordinate chart singularity like Euler-angle gimbal lock can occur (our own). Associativity of quaternion multiplication makes (q₂q₁)v(q₂q₁)⁻¹ = q₂(q₁vq₁⁻¹)q₂⁻¹, so composition is a single product (our own).

**Wikipedia:** [Quaternions and spatial rotation](https://en.wikipedia.org/wiki/Quaternions_and_spatial_rotation). It says: “A spatial rotation in the amount of θ radians about a fixed unit axis (X,Y,Z) that denotes the Euler axis is given by the quaternion (C, XS, YS, ZS), where C = cos(θ/2) and S = sin(θ/2).”

**Sources:**

- William Rowan Hamilton, Lectures on Quaternions (1853)
- J. B. Kuipers, Quaternions and Rotation Sequences (1999)

### Axis-angle generators close the SO(3) exponential into Rodrigues' formula

**Remember:** Since a unit axis matrix K satisfies K³ = −K, the infinite series exp(θK) collapses to I + sin θ K + (1 − cos θ)K².

*True by definition.* Rank \#5586. MSC 70B10 (Kinematics of a rigid body), 22E70, 51J15. arXiv physics.class-ph, math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given a unit rotation axis k ∈ ℝ³ and angle θ, let K be the skew-symmetric cross-product matrix Kv = k × v; the finite rotation matrix is defined as the matrix exponential R = exp(θK).

**Problem.** Every 3D rotation about axis k by angle θ has the exact closed-form matrix R = I + (sin θ)K + (1 − cos θ)K², rotating any vector v without infinite series or Euler-angle singularities.

**How the definition helps.** Applying the BAC-CAB identity shows K³ = −K, so every odd power of K reduces to ±K and every even power to ±K² (our own). Grouping the Taylor series of exp(θK) then yields sin θ and 1 − cos θ immediately (our own).

**Wikipedia:** [Rodrigues' rotation formula](https://en.wikipedia.org/wiki/Rodrigues%27_rotation_formula). It says: “In the theory of three-dimensional rotation, Rodrigues' rotation formula, named after Olinde Rodrigues, is an efficient algorithm for rotating a vector in space, given an axis and angle of rotation. In terms of Lie theory, this Rodrigues' formula provides an algorithm to compute the exponential map from the Lie algebra so(3) to its Lie group SO(3).”

**Sources:**

- R. M. Murray, Z. Li, and S. S. Sastry, A Mathematical Introduction to Robotic Manipulation (1994)

### The manipulator Jacobian links joint rates to twists and torques to wrenches

**Remember:** Differentiating forward kinematics gives twist V = J(q)q̇, and virtual work duality yields joint torque τ = Jᵀ F.

*Makes the theorem clean to state or prove.* Rank \#6484. MSC 70B15 (Kinematics of mechanisms and robots), 70E60. arXiv cs.RO. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The manipulator Jacobian J(q) is the linear map sending joint velocity vectors q̇ to the end-effector's spatial linear and angular velocity twist V = J(q)q̇.

**Problem.** Kinematic singularities occur precisely where J(q) loses rank, and static end-effector wrenches F map directly to required joint torques via the transpose identity τ = J(q)ᵀ F.

**How the definition helps.** Because virtual displacements satisfy δx = J(q) δq, equating joint virtual work τ · δq to end-effector virtual work F · δx for all δq forces τ = Jᵀ F in one line (our own). Thus one matrix governs both differential motion and static force transmission (our own).

**Wikipedia:** [Robot kinematics](https://en.wikipedia.org/wiki/Robot_kinematics). It says: “The time derivative of the kinematics equations yields the Jacobian of the robot, which relates the joint rates to the linear and angular velocity of the end-effector. The principle of virtual work shows that the Jacobian also provides a relationship between joint torques and the resultant force and torque applied by the end-effector.”

**Sources:**

- M. W. Spong, S. Hutchinson, and M. Vidyasagar, Robot Modeling and Control (2006)

### Euler angles decouple spin, precession, and nutation on SO(3)

**Remember:** Factoring SO(3) into three axis rotations (φ, θ, ψ) makes spin and precession cyclic angles for symmetric tops.

*Makes the theorem clean to state or prove.* Rank \#8139. MSC 70B10 (Kinematics of a rigid body), 70E17. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Euler angles (φ, θ, ψ) parameterize every 3D rotation matrix R ∈ SO(3) as a product R<sub>z</sub>(φ) R<sub>x</sub>(θ) R<sub>z</sub>(ψ) of three successive rotations about the vertical axis, the line of nodes, and the body symmetry axis.

**Problem.** For any axially symmetric rigid body in a vertical field, the Lagrangian depends on θ and the three angular rates but is independent of both φ and ψ, yielding two immediate conservation laws.

**How the definition helps.** Aligning the first rotation with gravity's vertical axis and the third with the body's symmetry axis makes both symmetries act by pure shifts of φ and ψ (our own). The price is coordinate gimbal lock at sin θ = 0, where φ and ψ axes coincide (our own).

**Wikipedia:** [Euler angles](https://en.wikipedia.org/wiki/Euler_angles). It says: “The Euler angles are three angles introduced by Leonhard Euler to describe the orientation of a rigid body with respect to a fixed coordinate system.”

**Sources:**

- H. Goldstein, C. Poole, and J. Safko, Classical Mechanics (2002)

### Screw axes reduce every 3D rigid motion to one twist

**Remember:** Splitting a rigid motion into rotation about a screw axis plus parallel shift proves Chasles's theorem.

*Makes the theorem clean to state or prove.* Rank \#8906. MSC 70B10 (Kinematics of a rigid body), 53Z30, 20H15. arXiv physics.class-ph, math.DG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A screw displacement rotates space by an angle θ about a line called the screw axis and translates parallel to that same line.

**Problem.** Every orientation-preserving rigid displacement in 3D is a screw displacement (Chasles's theorem), and every instantaneous rigid velocity field is a screw twist.

**How the definition helps.** Splitting any translation into components parallel and perpendicular to the rotation axis lets a unique shift of the rotation line absorb the perpendicular translation into pure rotation (our own). Only the parallel slide along that chosen axis remains (our own).

**Wikipedia:** [Chasles' theorem (kinematics)](https://en.wikipedia.org/wiki/Chasles%27_theorem_%28kinematics%29). It says: “The screw displacement representation of the isometry decomposes the translation into two components, one parallel to the axis of rotation associated with the isometry and the other component perpendicular to that axis. The Chasles theorem states that the axis of rotation can be selected to provide the second component of the original translation as a result of the rotation.”

**Sources:**

- Michel Chasles, Note sur les propriétés générales du système de deux corps semblables entr'eux (1830)
- R. S. Ball, A Treatise on the Theory of Screws (1900)

### Grübler–Kutzbach mobility counts linkage freedoms from joint topology

**Remember:** Subtracting joint constraint counts from rigid-link freedoms gives mechanism mobility without solving loop equations.

*True by definition.* Rank \#8941. MSC 70B15 (Kinematics of mechanisms and robots). arXiv cs.RO, physics.class-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a linkage of N rigid bodies (one fixed ground) joined by j joints with individual freedoms f<sub>i</sub> in ambient rigid dimension d (3 planar, 6 spatial), the Grübler–Kutzbach mobility is M = d(N − 1 − j) + ∑ f<sub>i</sub>.

**Problem.** Generic linkages have exactly M independent configuration degrees of freedom, and any movable linkage with M ≤ 0 is immediately identified as overconstrained due to special geometric dependencies.

**How the definition helps.** Each moving link brings d freedoms and each joint removes d − f<sub>i</sub> independent coordinates when constraints are generic, making the dimension count purely additive (our own). Violations occur precisely when special symmetries make loop constraints rank-deficient (our own).

**Wikipedia:** [Chebychev–Grübler–Kutzbach criterion](https://en.wikipedia.org/wiki/Chebychev%E2%80%93Gr%C3%BCbler%E2%80%93Kutzbach_criterion). It says: “The Kutzbach criterion is also called the mobility formula, because it computes the number of parameters that define the configuration of a linkage from the number of links and joints and the degree of freedom at each joint.”

**Sources:**

- K. H. Hunt, Kinematic Geometry of Mechanisms (1978)

### Denavit–Hartenberg frames compress each robot link into four parameters

**Remember:** Aligning link axes along joints and common normals cuts every 6-DOF transform to four DH parameters.

*Makes the theorem clean to state or prove.* Rank \#9978. MSC 70B15 (Kinematics of mechanisms and robots). arXiv cs.RO. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Denavit–Hartenberg (DH) convention attaches each link's z-axis along its joint axis and its x-axis along the common normal to the previous joint axis, reducing the rigid transform between adjacent links to four parameters (a, α, d, θ).

**Problem.** The forward kinematics of any serial manipulator with n joints reduces to a standardized product of n four-parameter 4×4 homogeneous matrices.

**How the definition helps.** Requiring x<sub>i</sub> to intersect z<sub>i−1</sub> perpendicularly kills two of the six SE(3) parameters on every link automatically (our own). The remaining four parameters separate constant link geometry from the single active joint variable (our own).

**Wikipedia:** [Denavit–Hartenberg parameters](https://en.wikipedia.org/wiki/Denavit%E2%80%93Hartenberg_parameters). It says: “In mechatronics engineering, the Denavit–Hartenberg parameters (also called DH parameters) are the four parameters associated with the DH convention for attaching reference frames to the links of a spatial kinematic chain, or robot manipulator.”

**Sources:**

- J. Denavit and R. S. Hartenberg, A Kinematic Notation for Lower-Pair Mechanisms Based on Matrices (1955)

### Instant centers reduce planar rigid motion to pure rotation

**Remember:** Locating the unique point of zero velocity turns any planar rigid velocity field into pure rotation around it.

*True by definition.* Rank \#10800. MSC 70B10 (Kinematics of a rigid body). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a rigid body moving in a plane with nonzero angular velocity ω, the instantaneous center of rotation (IC) is the unique point in the plane whose instantaneous velocity is zero.

**Problem.** At any instant with ω ≠ 0, the velocity of every point P on the body is purely perpendicular to the segment IC→P with speed \|ω\| times its distance from IC, and the body's motion is the rolling without slip of its moving centrode on its fixed centrode.

**How the definition helps.** Setting v<sub>0</sub> + ω × r<sub>IC</sub> = 0 has a unique planar solution r<sub>IC</sub> = (ω × v<sub>0</sub>)/\|ω\|² whenever ω ≠ 0 (our own). Shifting the reference origin to IC kills the translational term, leaving v<sub>P</sub> = ω × (r<sub>P</sub> − r<sub>IC</sub>) (our own).

**Wikipedia:** [Instant centre of rotation](https://en.wikipedia.org/wiki/Instant_centre_of_rotation). It says: “The instant center of rotation (also known as instantaneous velocity center, instantaneous center, or pole of planar displacement) of a body undergoing planar movement is a point that has zero velocity at a particular instant of time. At this instant, the velocity vectors of the other points in the body generate a circular displacement field around this center of rotation which is identical to what is generated by a pure rotation.”

**Sources:**

- J. M. McCarthy and G. S. Soh, Geometric Design of Linkages (2010)

### Unit dual quaternions unify 3D rotations and translations algebraically

**Remember:** Adjoining ε with ε² = 0 to quaternions lets one unit dual quaternion compose both 3D rotation and translation.

*Makes the theorem clean to state or prove.* Rank \#11533. MSC 70B10 (Kinematics of a rigid body), 70B15, 51J15. arXiv cs.RO, math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A dual quaternion has the form q = q<sub>r</sub> + ε q<sub>d</sub> where q<sub>r</sub>, q<sub>d</sub> are quaternions and the dual unit satisfies ε² = 0; it is a unit dual quaternion when \|q<sub>r</sub>\| = 1 and q<sub>r</sub> · q<sub>d</sub> = 0.

**Problem.** Every rigid displacement in SE(3) is represented up to sign by a unit dual quaternion whose multiplication directly composes spatial rotations and translations without matrix drift.

**How the definition helps.** Encoding translation t as q<sub>d</sub> = ½ t q<sub>r</sub> makes the dual-quaternion product (q<sub>r</sub> + ε q<sub>d</sub>)(p<sub>r</sub> + ε p<sub>d</sub>) use ε² = 0 to produce the exact semidirect-product rule of SE(3) (our own). Imposing two algebraic constraints cuts 8 real parameters cleanly down to the 6 rigid degrees of freedom (our own).

**Wikipedia:** [Dual quaternion](https://en.wikipedia.org/wiki/Dual_quaternion). It says: “A dual quaternion can be represented in the form A + εB, where A and B are ordinary quaternions and ε is the dual unit, which satisfies ε2 = 0 and commutes with every element of the algebra. In mechanics, the dual quaternions are applied as a number system to represent rigid transformations in three dimensions.”

**Sources:**

- J. M. Selig, Geometric Fundamentals of Robotics (2005)

### Minimum total potential energy singles out stable static equilibria

**Remember:** Packaging strain and load work into total potential Π makes equilibria critical points and stability minima.

*True by definition.* Rank \#4102. MSC 70C20 (Statics), 70H30. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The total potential energy Π(q) of a conservative static system is the sum of its internal potential energy and the potential of applied external loads; the minimum total potential energy principle characterizes stable equilibria as local minima of Π.

**Problem.** A conservative mechanical structure is in static equilibrium if and only if δΠ = 0, and a strict local minimum (positive-definite Hessian ∇²Π) guarantees static stability against small perturbations.

**How the definition helps.** Because virtual work of conservative forces is δW = −δΠ, the principle of virtual work δW = 0 becomes stationarity δΠ = 0 automatically (our own). Near a strict minimum, any displacement raises Π, so energy conservation traps small motions nearby (our own).

**Wikipedia:** [Minimum total potential energy principle](https://en.wikipedia.org/wiki/Minimum_total_potential_energy_principle). It says: “The minimum total potential energy principle is a fundamental concept used in physics and engineering. It dictates that at low temperatures a structure or body shall deform or displace to a position that (locally) minimizes the total potential energy”

**Sources:**

- C. Lanczos, The Variational Principles of Mechanics (1949)

### Static determinacy ensures equilibrium alone fixes all truss forces

**Remember:** Defining static determinacy by an invertible equilibrium matrix guarantees bar forces depend only on loads, not elasticity.

*Rules out counterexamples.* Rank \#8171. MSC 70C20 (Statics). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A pin-jointed framework or structure is statically determinate when its linear force-and-moment equilibrium equations form a square, nonsingular system for all internal member forces and support reactions; otherwise it is statically indeterminate (or a mechanism).

**Problem.** In a statically determinate structure, all internal forces and reactions are uniquely determined by statics alone, completely independent of material stiffness, cross-sections, or thermal expansion.

**How the definition helps.** Nonsingularity of the equilibrium matrix A in A t = f guarantees a unique tension vector t = A⁻¹ f for every load f without invoking stress-strain compatibility (our own). Extra redundant bars create nontrivial self-stress vectors in ker(A), requiring elasticity to resolve (our own).

**Wikipedia:** [Statically indeterminate](https://en.wikipedia.org/wiki/Statically_indeterminate). It says: “Statically indeterminate is a condition when the equilibrium equations – force and moment equilibrium conditions – are insufficient for determining the internal forces and reactions on that structure. The term, and its opposite, statically determinate, are used in statics, structural mechanics, and mechanical engineering.”

**Sources:**

- J. C. Maxwell, On the Calculation of the Equilibrium and Stiffness of Frames (1864)

### Pure tangential cable tension fixes hanging equilibrium as a catenary

**Remember:** Requiring an inextensible chain to carry purely tangential tension fixes T<sub>x</sub> constant and forces y(x) = a cosh(x/a).

*True by definition.* Rank \#10003. MSC 70C20 (Statics), 49S05. arXiv physics.class-ph, math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** An idealized flexible, inextensible uniform chain carries zero bending moment, so its internal tension vector T is everywhere tangent to the curve y(x); its equilibrium shape under uniform gravity is the catenary.

**Problem.** Every uniform hanging cable supported only at its ends assumes the hyperbolic cosine profile y(x) = a cosh((x − x<sub>0</sub>)/a) + c, which uniquely minimizes gravitational potential energy for fixed arc length.

**How the definition helps.** Horizontal balance makes T<sub>x</sub> = T cos ψ = H constant, while vertical balance sets d(H y')/dx = λ g √(1 + y'²), an ODE immediately integrated by y' = sinh((x − x<sub>0</sub>)/a) (our own). Equivalently, Euler–Lagrange minimization of ∫ y √(1 + y'²) dx with fixed length yields the same equation (our own).

**Wikipedia:** [Catenary](https://en.wikipedia.org/wiki/Catenary). It says: “In physics and geometry, a catenary is the curve that an idealized hanging chain or cable assumes under its own weight when supported only at its ends in a uniform gravitational field. Mathematically, the catenary curve is the graph of the hyperbolic cosine function. A hanging chain will assume a shape of least potential energy which is a catenary.”

**Sources:**

- C. Truesdell, The Rational Mechanics of Flexible or Elastic Bodies (1960)

### Cremona reciprocal diagrams turn truss equilibrium into closed polygons

**Remember:** Drawing the dual force graph whose edges match bar directions makes every joint's ∑F = 0 a closed polygon.

*Makes the theorem clean to state or prove.* Rank \#12203. MSC 70C20 (Statics), 52C25. arXiv physics.class-ph, math.CO. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A Cremona (Maxwell–Cremona) diagram for a planar truss is a reciprocal geometric figure in which each truss bar corresponds to a parallel (or perpendicular) edge whose length equals that bar's axial force, and each truss joint corresponds to a closed polygon.

**Problem.** A planar truss carries a valid static equilibrium force assignment if and only if its dual Cremona force diagram closes around every joint face.

**How the definition helps.** Planar graph duality swaps vertices (joints) with faces (force polygons) and keeps shared bars as shared edges traversed in opposite directions, encoding Newton's third law automatically (our own). Thus vector closure ∑F = 0 at every joint becomes pure planar polygon closure (our own).

**Wikipedia:** [Cremona diagram](https://en.wikipedia.org/wiki/Cremona_diagram). It says: “The Cremona diagram, also known as the Cremona-Maxwell method, is a graphical method used in statics of trusses to determine the forces in members (graphic statics). For a joint to be at rest the sum of the forces on a joint must also be equal to zero.”

**Sources:**

- L. Cremona, Le figure reciproche nella statica grafica (1872)

### Wrenches collapse any static force system to one central axis

**Remember:** Pairing force and torque into wrench W = (F, τ) adds loads linearly and reduces them to Poinsot's central axis.

*Makes the theorem clean to state or prove.* Rank \#12783. MSC 70C20 (Statics), 70B10. arXiv physics.class-ph, cs.RO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A wrench on a rigid body is the six-vector W = (F, τ) pairing net force F with net torque τ about a reference origin; a single force at point P gives W = (F, P × F).

**Problem.** Any system of forces on a rigid body reduces to a single force along a unique central axis plus a torque parallel to it (Poinsot's theorem), and constraint wrenches vanish against allowed twists.

**How the definition helps.** Linearity lets all forces and couples add as one resultant wrench W = (F, τ) (our own). Shifting the origin by r changes τ to τ − r × F, so choosing r = (F × τ)/\|F\|² eliminates the perpendicular torque, leaving only the parallel pitch couple along the central axis (our own).

**Wikipedia:** [Screw theory](https://en.wikipedia.org/wiki/Screw_theory). It says: “The wrench W = (F, P × F) is a screw. The resultant force and moment obtained from all the forces F<sub>i</sub>, i = 1, ..., n, acting on a rigid body is simply the sum of the individual wrenches W<sub>i</sub>”

**Sources:**

- Louis Poinsot, Éléments de statique (1803)
- R. S. Ball, A Treatise on the Theory of Screws (1900)

### Inertia operators reveal principal axes

**Remember:** Defining inertia as the symmetric map I(ω) = L lets the spectral theorem produce orthogonal principal axes.

*True by definition.* Rank \#2164. MSC 70E15 (Free motion of a rigid body), 70B10. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For rotation about a fixed point, the inertia operator I is the symmetric linear map that sends angular velocity to angular momentum about that point. A principal axis is a line through the point along an eigenvector of I.

**Problem.** A three-dimensional rigid body has an orthonormal basis of principal axes. Angular momentum is parallel to angular velocity for rotation about each one.

**How the definition helps.** Since I is symmetric, the spectral theorem gives an orthonormal basis of eigenvectors, the principal axes (our own). On an eigenvector, the angular momentum Iω is a multiple of ω (our own). I is symmetric because each mass contributes a symmetric matrix (our own).

**nLab:** [moment of inertia](https://ncatlab.org/nlab/show/moment+of+inertia). It says: “This linear function is additionally symmetric with respect to the induced inner product”

**Sources:** none listed.

### Body-fixed principal axes freeze the inertia tensor into constants

**Remember:** Writing dL/dt = τ in the body's principal frame freezes I into three constants, yielding Euler's equations.

*Makes the theorem clean to state or prove.* Rank \#4795. MSC 70E15 (Free motion of a rigid body), 70E17. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the body-fixed frame aligned with a rigid body's principal axes, the inertia tensor is a constant diagonal matrix I = diag(I₁, I₂, I₃) and the lab time derivative of a vector v is v̇ + ω × v.

**Problem.** Torque-driven rigid-body rotation obeys three coupled first-order quadratic equations I₁ω̇₁ + (I₃ − I₂)ω₂ω₃ = τ₁ (and cyclic permutations) with constant coefficients.

**How the definition helps.** In an inertial frame I(t) changes continuously with orientation, obscuring the ODE (our own). Switching to the body-fixed principal frame freezes I into three constants and puts all frame rotation into the single cross product ω × (Iω) (our own).

**Wikipedia:** [Euler's equations (rigid body dynamics)](https://en.wikipedia.org/wiki/Euler%27s_equations_%28rigid_body_dynamics%29). It says: “One may instead change to a coordinate frame fixed in the rotating body, in which the moment of inertia tensor is constant.”

**Sources:**

- Leonhard Euler, Du mouvement de rotation des corps solides autour d'un axe variable (1758)
- Herbert Goldstein, Classical Mechanics (1950)

### Axial symmetry makes the Lagrange heavy top integrable by quadratures

**Remember:** Setting I<sub>1</sub> = I<sub>2</sub> with center of mass on the symmetry axis yields two cyclic Euler angles, reducing the heavy top to 1D.

*True by definition.* Rank \#4837. MSC 70E17 (Motion of a rigid body with a fixed point), 70E40. arXiv math-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Lagrange top is a heavy rigid body with a fixed point whose principal moments satisfy I<sub>1</sub> = I<sub>2</sub> and whose center of mass lies on the third principal axis.

**Problem.** Unlike a generic asymmetric heavy top, the Lagrange top has three commuting integrals (energy, vertical angular momentum, and body-axis spin) and integrates completely by elliptic quadratures.

**How the definition helps.** Rotational symmetry around both the space vertical and the body axis leaves the Lagrangian independent of both precession angle φ and spin angle ψ (our own). Fixing the two resulting constant conjugate momenta collapses the 3-DOF dynamics to a single 1D ODE in cos θ (our own).

**Wikipedia:** [Lagrange, Euler, and Kovalevskaya tops](https://en.wikipedia.org/wiki/Lagrange%2C_Euler%2C_and_Kovalevskaya_tops). It says: “The Lagrange top is a symmetric top, in which two moments of inertia are the same and the center of gravity lies on the symmetry axis. In addition to the energy, each of these tops involves two additional constants of motion that give rise to the integrability.”

**Sources:**

- M. Audin, Spinning Tops: A Course on Integrable Systems (1996)

### Euler's two laws decouple rigid-body translation from centroidal rotation

**Remember:** Referencing angular momentum to the center of mass splits rigid dynamics cleanly into F = ma<sub>cm</sub> and τ<sub>cm</sub> = dL<sub>cm</sub>/dt.

*Makes the theorem clean to state or prove.* Rank \#5626. MSC 70E15 (Free motion of a rigid body). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Euler's laws of motion govern a rigid body by two independent vector equations: net external force equals rate of change of linear momentum (F = dp/dt), and net external torque about the center of mass equals rate of change of centroidal angular momentum (τ<sub>cm</sub> = dL<sub>cm</sub>/dt).

**Problem.** Even when a rigid body's center of mass accelerates arbitrarily, rotational dynamics about the center of mass satisfies τ<sub>cm</sub> = dL<sub>cm</sub>/dt with zero translational coupling term.

**How the definition helps.** About an arbitrary accelerating point O, dL<sub>O</sub>/dt acquires an extra −m r<sub>O→cm</sub> × a<sub>O</sub> term; setting O = cm makes r<sub>O→cm</sub> = 0 identically so translation and rotation decouple (our own). Internal rigidity forces drop out of both laws by Newton's third law (our own).

**Wikipedia:** [Euler's laws of motion](https://en.wikipedia.org/wiki/Euler%27s_laws_of_motion). It says: “In classical mechanics, Euler's laws of motion are equations of motion which extend Newton's laws of motion for point particle to rigid body motion. They were formulated by Leonhard Euler about 50 years after Isaac Newton formulated his laws.”

**Sources:**

- L. Euler, Formulae generales pro translatione quacunque corporum rigidorum (1775)

### Fast-spin gyroscopic momentum reduces steady precession to τ = Ω × L

**Remember:** When rotor spin dominates angular momentum L ≈ I<sub>s</sub> ω<sub>s</sub> e<sub>3</sub>, τ = dL/dt = Ω × L gives precession rate Ω = Mgr/(I<sub>s</sub> ω<sub>s</sub>).

*Makes the theorem clean to state or prove.* Rank \#6528. MSC 70E05 (Motion of the gyroscope). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A fast gyroscope is an axially symmetric spinning rotor whose spin angular momentum I<sub>s</sub> ω<sub>s</sub> along its symmetry axis greatly exceeds any transverse angular momentum, so L ≈ I<sub>s</sub> ω<sub>s</sub> e<sub>3</sub>.

**Problem.** Under a perpendicular gravitational torque τ = r × mg, a fast gyroscope does not topple downward but precesses steadily horizontally at angular rate Ω = mgr/(I<sub>s</sub> ω<sub>s</sub>).

**How the definition helps.** Because L stays nearly fixed in magnitude and aligned with the spin axis, its time derivative is pure rotation dL/dt = Ω × L (our own). Equating Ω × L to the horizontal torque r × mg solves for Ω in one cross product without integrating Euler's equations (our own).

**Wikipedia:** [Gyroscope](https://en.wikipedia.org/wiki/Gyroscope). It says: “It is a spinning wheel or disc in which the axis of rotation (spin axis) is free to assume any orientation by itself. When rotating, the orientation of this axis is unaffected by tilting or rotation of the mounting, due to the conservation of angular momentum.”

**Sources:**

- H. Goldstein, C. Poole, and J. Safko, Classical Mechanics (2002)

### Six-vector Newton–Euler equations unify rigid translation and rotation

**Remember:** Stacking force and torque into one 6D spatial wrench turns coupled rigid-body dynamics into one 6×6 matrix equation.

*Makes the theorem clean to state or prove.* Rank \#6571. MSC 70E55 (Dynamics of multibody systems), 70E15. arXiv cs.RO, physics.class-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Newton–Euler equations combine Euler's translational and rotational laws for a rigid body into a single 6-component spatial matrix equation relating the spatial wrench (F, τ) to the 6×6 spatial inertia matrix and spatial acceleration (a, α).

**Problem.** In multibody chains and robotics, expressing each link by one 6-component Newton–Euler equation enables recursive outward-kinematics and inward-wrench algorithms that compute inverse dynamics in O(n) time.

**How the definition helps.** Writing both linear and angular balance uniformly in 6D screw/spatial algebra eliminates separate bookkeeping for translation and rotation at every joint (our own). Propagating joint twists forward and constraint wrenches backward avoids assembling an O(n³) global mass matrix (our own).

**Wikipedia:** [Newton–Euler equations](https://en.wikipedia.org/wiki/Newton%E2%80%93Euler_equations). It says: “Traditionally the Newton–Euler equations is the grouping together of Euler's two laws of motion for a rigid body into a single equation with 6 components, using column vectors and matrices.”

**Sources:**

- R. Featherstone, Rigid Body Dynamics Algorithms (2008)

### Rigidity constraints collapse a continuum to six configuration parameters

**Remember:** Freezing all pairwise distances collapses infinitely many material points onto the 6D Lie group SE(3).

*True by definition.* Rank \#8973. MSC 70E15 (Free motion of a rigid body), 70B10. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A rigid body is a continuum whose material points maintain constant pairwise Euclidean distances at all times, so every configuration is specified by a translation x ∈ ℝ³ and rotation R ∈ SO(3) of a body-fixed frame.

**Problem.** The dynamics of an arbitrarily shaped solid with infinitely many material particles reduces completely to a finite-dimensional mechanical system on the 6-dimensional configuration manifold SE(3) = ℝ³ ⋊ SO(3).

**How the definition helps.** Fixing all inter-particle distances forces every deformation map to be an orientation-preserving Euclidean isometry (our own). Consequently, total kinetic energy depends only on total mass m, center of mass, and the six independent entries of the inertia tensor (our own).

**Wikipedia:** [Rigid body dynamics](https://en.wikipedia.org/wiki/Rigid_body_dynamics). It says: “The assumption that the bodies are rigid (i.e. they do not deform under the action of applied forces) simplifies analysis, by reducing the parameters that describe the configuration of the system to the translation and rotation of body-fixed frames.”

**Sources:**

- J. E. Marsden and T. S. Ratiu, Introduction to Mechanics and Symmetry (1999)

### Spin stabilization uses angular momentum stiffness to resist tumbling

**Remember:** Giving a projectile or satellite high axial spin L<sub>3</sub> makes small transverse impulses tilt the axis only by ΔL/L<sub>3</sub>.

*Makes the theorem clean to state or prove.* Rank \#9012. MSC 70E50 (Stability problems in rigid body dynamics), 70E05. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Spin stabilization maintains the attitude of an axially symmetric rigid body by imparting a high spin angular momentum L<sub>3</sub> = I<sub>3</sub> ω<sub>3</sub> along its longitudinal axis so that external disturbing impulses produce only small conical nutation.

**Problem.** For a spinning body with large axial angular momentum L<sub>3</sub>, a transverse impulse ΔL deflects the angular momentum axis only by the small angle ΔL/L<sub>3</sub>, while in the presence of internal energy dissipation only major-axis spin (I<sub>3</sub> &gt; I<sub>1</sub>) stays asymptotically stable.

**How the definition helps.** Conservation of angular momentum fixes L in space, so large axial spin dominates any transverse disturbance vectorially (our own). When internal damping lowers kinetic energy T = L²/(2I) at fixed \|L\|, T reaches its minimum solely at maximum moment of inertia, explaining why prolate spinners tumble into flat spin (our own).

**Wikipedia:** [Spin stabilization](https://en.wikipedia.org/wiki/Spin_stabilization). It says: “In aerospace engineering, spin stabilization is a method of stabilizing a satellite or launch vehicle by means of spin, i.e. rotation along the longitudinal axis. The concept originates from conservation of angular momentum as applied to ballistics”

**Sources:**

- P. C. Hughes, Spacecraft Attitude Dynamics (1986)

### Inverse dynamics computes actuator torques algebraically from motion

**Remember:** Treating trajectory (q, q̇, q̈) as known turns nonlinear robot ODEs into direct algebraic evaluation of joint torques τ.

*True by definition.* Rank \#9051. MSC 70E60 (Robot dynamics and control of rigid bodies), 70E55. arXiv cs.RO. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Inverse rigid-body dynamics evaluates the required joint forces and torques τ = M(q)q̈ + C(q, q̇)q̇ + g(q) directly from a prescribed motion trajectory (q(t), q̇(t), q̈(t)) and known link inertial parameters.

**Problem.** Whereas forward robot dynamics requires integrating coupled nonlinear differential equations, inverse dynamics solves for actuator torques purely algebraically without matrix inversion.

**How the definition helps.** In Lagrange's manipulator equations, the unknown torques τ appear linearly and already isolated on one side once q, q̇, and q̈ are specified (our own). This algebraic inversion underpins both real-time feedforward robot control and biomechanical joint-load estimation (our own).

**Wikipedia:** [Inverse dynamics](https://en.wikipedia.org/wiki/Inverse_dynamics). It says: “Inverse rigid-body dynamics is a method for computing forces and/or moments of force (torques) based on the kinematics (motion) of a body and the body's inertial properties (mass and moment of inertia).”

**Sources:**

- M. W. Spong, S. Hutchinson, and M. Vidyasagar, Robot Modeling and Control (2006)

### Gravity-gradient torques align minimum inertia along the local vertical

**Remember:** Expanding 1/r² gravity across a finite body adds a tidal potential ∝ n̂·I n̂, minimized when minimum inertia points radially.

*Makes the theorem clean to state or prove.* Rank \#10038. MSC 70E20 (Perturbation methods for rigid body dynamics), 70E50. arXiv physics.class-ph, astro-ph.EP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The gravity-gradient torque on a finite rigid satellite at orbital distance r with radial unit vector n̂ is the first-order tidal moment τ<sub>gg</sub> = (3μ/r³) n̂ × (I n̂) arising from the inverse-square variation of gravity across the body.

**Problem.** A rigid satellite in a circular orbit has a passively stable attitude equilibrium with its axis of minimum moment of inertia aligned along the local vertical and its axis of maximum inertia normal to the orbit plane.

**How the definition helps.** Expanding the gravitational potential to second order in body size over r yields V<sub>gg</sub> = (3μ/(2r³)) n̂·I n̂ minus a constant (our own). Combined with centrifugal potential in the orbiting frame, total effective potential is minimized precisely when I<sub>min</sub> aligns radially and I<sub>max</sub> along orbit normal (our own).

**Wikipedia:** [Gravity-gradient stabilization](https://en.wikipedia.org/wiki/Gravity-gradient_stabilization). It says: “The gravity of the Earth decreases according to the inverse-square law, and by extending the long axis perpendicular to the orbit, the 'lower' part of the orbiting structure will be more attracted to the Earth. The effect is that the satellite will tend to align its axis of minimum moment of inertia vertically.”

**Sources:**

- P. C. Hughes, Spacecraft Attitude Dynamics (1986)

### Nutation isolates polar tilt oscillations of a symmetric spinning axis

**Remember:** Tracking the second Euler angle θ separates nodding nutation into a 1D effective potential between two turning circles.

*Makes the theorem clean to state or prove.* Rank \#10840. MSC 70E05 (Motion of the gyroscope), 70E17. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Nutation of an axially symmetric spinning body is the periodic oscillation of its polar tilt angle θ (the second Euler angle) between two extreme inclinations while its axis precesses.

**Problem.** Eliminating the cyclic spin and precession momenta reduces the nutation of a heavy symmetric top to a one-dimensional particle trapped between two turning angles θ<sub>1</sub> ≤ θ ≤ θ<sub>2</sub>.

**How the definition helps.** Substituting the conserved momenta p\_φ and p\_ψ into total energy leaves E' = ½I<sub>1</sub> θ̇² + V<sub>eff</sub>(θ), where V<sub>eff</sub>(θ) diverges at θ = 0 and π unless p\_φ = ±p\_ψ (our own). Thus nutation bounds and turning-point loops follow directly from a cubic polynomial in u = cos θ (our own).

**Wikipedia:** [Nutation](https://en.wikipedia.org/wiki/Nutation). It says: “Nutation (from Latin nūtātiō 'nodding, swaying') is a rocking, swaying, or nodding motion in the axis of rotation of a largely axially symmetric object, such as a gyroscope, planet, or bullet in flight, or as an intended behaviour of a mechanism. In an appropriate reference frame it can be defined as a change in the second Euler angle.”

**Sources:**

- L. D. Landau and E. M. Lifshitz, Mechanics (1976)

### Torque-free precession separates body-axis rotation from fixed L

**Remember:** Fixing space angular momentum L forces an axially symmetric free rotor's symmetry axis to sweep a cone around L.

*Makes the theorem clean to state or prove.* Rank \#10881. MSC 70E05 (Motion of the gyroscope), 70E15. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Torque-free precession is the steady conical rotation of a freely spinning rigid body's symmetry axis around its constant spatial angular momentum vector L in the absence of external torques.

**Problem.** For a torque-free symmetric body with moments I<sub>1</sub> = I<sub>2</sub> ≠ I<sub>3</sub>, the symmetry axis precesses steadily around L at rate Ω<sub>p</sub> = \|L\|/I<sub>1</sub> while the angular velocity vector ω sweeps a body cone at rate ω<sub>b</sub> = ((I<sub>3</sub> − I<sub>1</sub>)/I<sub>1</sub>) ω<sub>3</sub>.

**How the definition helps.** Decomposing L = I<sub>1</sub> ω + (I<sub>3</sub> − I<sub>1</sub>) ω<sub>3</sub> e<sub>3</sub> shows that L, ω, and e<sub>3</sub> remain coplanar at constant mutual angles (our own). Writing ω as a sum along L and e<sub>3</sub> reads off both the space precession rate and body wobble frequency directly (our own).

**Wikipedia:** [Precession](https://en.wikipedia.org/wiki/Precession). It says: “Precession is a change in the orientation of the rotational axis of a rotating body. If the axis of rotation of a body is itself rotating about a second axis, that body is said to be precessing about the second axis. In physics, there are two types of precession: torque-free and torque-induced.”

**Sources:**

- L. D. Landau and E. M. Lifshitz, Mechanics (1976)

### Poinsot's ellipsoid rolls without slipping

**Remember:** The inertia ellipsoid u·Iu = 2T has normal Iω = L, so constant energy and L force it to roll on a fixed plane.

*Makes the theorem clean to state or prove.* Rank \#11559. MSC 70E15 (Free motion of a rigid body), 70G45. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The inertia ellipsoid of a rigid body is the set of vectors u with u·Iu = 2T, attached to the body at its center of mass. Here I is the inertia operator, which sends angular velocity to angular momentum, and T is the rotational kinetic energy.

**Problem.** Take torque-free rotation about the center of mass, with nonzero spin and positive definite inertia. The inertia ellipsoid rolls without slipping on a plane fixed in space, and the contact point is the tip of the angular velocity vector.

**How the definition helps.** The angular velocity ω lies on the inertia ellipsoid, and the normal there is parallel to the angular momentum L = Iω (our own). So the tangent plane at ω is normal to the conserved L and lies at distance 2T/\|L\| from the center, and it stays fixed (our own). The contact point ω lies on the instantaneous spin axis, so it has zero velocity, and the ellipsoid rolls without slipping (our own).

**Wikipedia:** [Poinsot's ellipsoid](https://en.wikipedia.org/wiki/Poinsot%27s_ellipsoid). It says: “Its inertia ellipsoid rolls, without slipping, on the invariable plane, with the center of the ellipsoid a constant height above the plane.”

**Sources:** none listed.

### The center of percussion cancels pivot reaction impulses on impact

**Remember:** Striking at distance l = I<sub>O</sub>/(md) from a pivot makes translational and rotational recoil cancel, leaving zero pivot shock.

*True by definition.* Rank \#11582. MSC 70E17 (Motion of a rigid body with a fixed point), 70F35. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a planar rigid body of mass m pivoted at O with center of mass at distance d and pivot inertia I<sub>O</sub>, the center of percussion is the point along the pivot–CM line at distance l = I<sub>O</sub> / (md) from O.

**Problem.** A perpendicular impulsive blow delivered at the center of percussion produces zero impulsive reaction force at the pivot, and the center of percussion coincides exactly with the compound pendulum's center of oscillation.

**How the definition helps.** An impulse J at distance l gives angular jump Δω = J l / I<sub>O</sub> and CM speed Δv<sub>cm</sub> = d Δω = J(l d / I<sub>O</sub>) (our own). When l = I<sub>O</sub>/(md), m Δv<sub>cm</sub> = J exactly, so total linear impulse equals J alone and the pivot reaction impulse vanishes identically (our own).

**Wikipedia:** [Center of percussion](https://en.wikipedia.org/wiki/Center_of_percussion). It says: “The center of percussion is the point on an extended massive object attached to a pivot where a perpendicular impact will produce no reactive shock at the pivot. Translational and rotational motions cancel at the pivot when an impulsive blow is struck at the center of percussion.”

**Sources:**

- E. J. Routh, Dynamics of a System of Rigid Bodies (1891)

### Mass centers give parallel axis shifts

**Remember:** Shifting an inertia axis from the center of mass kills the linear cross term, leaving I = I<sub>cm</sub> + Md².

*True by definition.* Rank \#12613. MSC 70E99 (Dynamics of a rigid body and of multibody systems). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The center of mass is the point from which the mass-weighted displacements sum to zero. The moment of inertia about an axis is the sum of mass times squared distance from the axis.

**Problem.** Moving an axis a perpendicular distance d from a parallel axis through the center of mass increases the moment of inertia by Md². Here M is total mass.

**How the definition helps.** Expanding each squared distance to the shifted axis leaves a cross term 2d·∑mᵢxᵢ, where xᵢ are the projected displacements from the center-of-mass axis (our own). The mass-weighted displacements from the center of mass sum to zero, so their projections onto any plane do too (our own). So the cross term vanishes, and only the center-of-mass moment and Md² remain (our own).

**Wikipedia:** [Parallel axis theorem](https://en.wikipedia.org/wiki/Parallel_axis_theorem). It says: “which is zero since the center of mass lies at the origin.”

**Sources:** none listed.

### Oblate free-nutation dynamics predicts Earth's Chandler wobble period

**Remember:** Linearizing Euler's equations for a nearly spherical oblate rotator gives free polar wobble rate ((I<sub>3</sub> − I<sub>1</sub>)/I<sub>1</sub>)Ω.

*Makes the theorem clean to state or prove.* Rank \#12627. MSC 70E20 (Perturbation methods for rigid body dynamics), 70E15. arXiv physics.geo-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Free Eulerian nutation (realized on Earth as the Chandler wobble) is the small-amplitude precession of the rotation axis relative to the body's symmetry axis when the two are slightly misaligned.

**Problem.** A rigid oblate spheroid with flattening (I<sub>3</sub> − I<sub>1</sub>)/I<sub>1</sub> undergoes free polar motion at frequency ω<sub>E</sub> = ((I<sub>3</sub> − I<sub>1</sub>)/I<sub>1</sub>)Ω (\~305 days for rigid Earth), lengthened to \~433 days by elastic mantle yielding.

**How the definition helps.** In body principal axes with ω<sub>3</sub> ≈ Ω constant to first order, Euler's transverse equations ω̇<sub>1</sub> = −((I<sub>3</sub> − I<sub>1</sub>)/I<sub>1</sub>)Ω ω<sub>2</sub> and ω̇<sub>2</sub> = +((I<sub>3</sub> − I<sub>1</sub>)/I<sub>1</sub>)Ω ω<sub>1</sub> form a harmonic oscillator directly (our own). The observed gap between 305 and 433 days directly measures Earth's global elasticity (our own).

**Wikipedia:** [Chandler wobble](https://en.wikipedia.org/wiki/Chandler_wobble). It says: “The Chandler wobble is an example of a free nutation; motion that can occur for a freely rotating object that is not a sphere.”

**Sources:**

- W. H. Munk and G. J. F. MacDonald, The Rotation of the Earth (1960)

### Holonomic constraints reduce mechanics to independent coordinates

**Remember:** Solving position constraints f(r, t) = 0 by generalized coordinates eliminates all ideal reaction forces.

*True by definition.* Rank \#1840. MSC 70F20 (Holonomic systems related to the dynamics of a system of particles), 70G10. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A constraint is holonomic when it restricts only positions and time through equations f<sub>j</sub>(r₁, …, r<sub>N</sub>, t) = 0, cutting out a lower-dimensional configuration surface parameterized by independent generalized coordinates q₁, …, q<sub>n</sub>.

**Problem.** On a holonomic system with ideal constraints, the equations of motion form a closed system in the n generalized coordinates alone, with zero unknown constraint reactions.

**How the definition helps.** Because virtual displacements along the constraint surface are spanned freely by independent δq<sub>k</sub>, ideal reaction forces vanish identically when projected onto the coordinate tangent vectors (our own). Velocity-dependent nonholonomic constraints cannot be integrated away into fewer coordinates (our own).

**Wikipedia:** [Holonomic constraints](https://en.wikipedia.org/wiki/Holonomic_constraints). It says: “In classical mechanics, holonomic constraints are relations between the position variables (and possibly time) that can be expressed in the following form: f(u₁, u₂, u₃, …, u<sub>n</sub>, t) = 0”

**Sources:**

- Heinrich Hertz, Die Prinzipien der Mechanik (1894)
- Herbert Goldstein, Classical Mechanics (1950)

### Bounded virials give long-time energy averages

**Remember:** Differentiating the virial G = ∑ r·p gives 2T − nV for degree-n potentials, so bounded G forces 2⟨T⟩ = n⟨V⟩.

*Makes the theorem clean to state or prove.* Rank \#2201. MSC 70F10 (n-body problems), 70H33, 82B40. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The virial G is the sum over particles of position dotted with momentum.

**Problem.** Let Newtonian particles of constant mass move under a potential homogeneous of degree n, so scaling all positions by λ &gt; 0 scales it by λⁿ. If the virial stays bounded and both long-time means exist, twice the mean kinetic energy equals n times the mean potential energy.

**How the definition helps.** The time derivative of G is twice the kinetic energy T plus the sum of position dotted with force (our own). Euler’s identity for a homogeneous potential V makes the force term equal −n times V, so dG/dt = 2T − nV (our own). The mean of dG/dt over a long interval is a bounded endpoint difference divided by its length, so it tends to zero (our own).

**Wikipedia:** [Virial theorem](https://en.wikipedia.org/wiki/Virial_theorem). It says: “Thus, twice the average total kinetic energy ⟨T⟩ equals n times the average total potential energy”

**Sources:**

- [Rudolf Clausius, On a Mechanical Theorem Applicable to Heat (1870)](https://doi.org/10.1080/14786447008640370)

### Closed bounded orbits uniquely select inverse-square and harmonic potentials

**Remember:** Demanding a constant rational apsidal frequency ratio β for all circular radii forces V(r) to be −k/r or ½kr².

*Rules out counterexamples.* Rank \#2233. MSC 70F17 (Inverse problems for systems of particles), 70F05. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A central-force potential V(r) has the Bertrand property if every bounded orbit near circular equilibria is closed, meaning the ratio β(r<sub>0</sub>) of radial oscillation frequency to orbital frequency is a rational constant independent of radius r<sub>0</sub>.

**Problem.** Among all central potentials, only the Kepler potential V(r) = −k/r (β = 1) and the isotropic harmonic oscillator V(r) = ½k r² (β = 2) make all bounded orbits closed.

**How the definition helps.** Perturbing circular orbits gives β² = 3 + r V''(r)/V'(r); constancy of β immediately forces V(r) to be a pure power law r<sup>β²−2</sup> (our own). Expanding nonlinear anharmonic shifts to third order then leaves only β = 1 and β = 2 with zero apsidal precession (our own).

**Wikipedia:** [Bertrand's theorem](https://en.wikipedia.org/wiki/Bertrand%27s_theorem). It says: “In classical mechanics, Bertrand's theorem states that among central-force potentials with bound orbits, there are only two types of central-force (radial) scalar potentials with the property that all bound orbits are also closed orbits.”

**Sources:**

- J. Bertrand, Théorème relatif au mouvement d'un point attiré vers un centre fixe (1873)

### Mass centers split kinetic energy into bulk and relative parts

**Remember:** Subtracting the mass-weighted mean velocity V cancels cross terms, splitting kinetic energy cleanly.

*True by definition.* Rank \#4137. MSC 70F10 (n-body problems). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For particles of constant positive mass, the center of mass moves at the mass-weighted mean velocity V. Each particle’s relative velocity is its velocity minus V.

**Problem.** Total kinetic energy equals the kinetic energy of the total mass moving at velocity V plus the kinetic energy of the relative velocities.

**How the definition helps.** Expanding the kinetic energy with velocities V + uᵢ leaves a cross term V·∑mᵢuᵢ (our own). That sum is zero because V is the mass-weighted mean, so the energy splits (our own).

**Wikipedia:** [König's theorem (kinetics)](https://en.wikipedia.org/wiki/K%C3%B6nig%27s_theorem_%28kinetics%29). It says: “the kinetic energy of a system of particles is the sum of the kinetic energy associated to the movement of the center of mass”

**Sources:** none listed.

### Effective potential makes a circular orbit a radial equilibrium

**Remember:** Adding centrifugal energy into U(r) = V(r) + ℓ²/(2mr²) makes radial motion 1D, with circular orbits at U′ = 0.

*Makes the theorem clean to state or prove.* Rank \#5667. MSC 70F05 (Two-body problems), 70H03. arXiv math-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a particle of mass m in a central potential V(r), fix the magnitude ℓ of its angular momentum. The effective potential U(r)=V(r)+ℓ²/(2mr²) includes the kinetic energy due to turning about the center.

**Problem.** For nonzero ℓ, circular orbits occur exactly at radii r&gt;0 where U′(r)=0. A strict local minimum gives radial stability at fixed ℓ, and U″&lt;0 at a critical point gives radial instability.

**How the definition helps.** Conservation of angular momentum turns the radial equation into mr̈ = −U′(r), motion in one dimension in the potential U (our own). A circular orbit is a rest point of this equation, so U′(r) = 0 (our own). Energy traps small radial motions near a strict minimum, and when U″ &lt; 0 the linearized equation has a growing solution (our own).

**Wikipedia:** [Effective potential](https://en.wikipedia.org/wiki/Effective_potential). It says: “A circular orbit may be either stable or unstable.”

**Sources:** none listed.

### Jacobi coordinates keep N-body kinetic energy diagonal after removing CM

**Remember:** Linking each body to the center of mass of previous bodies removes translation while keeping kinetic energy purely diagonal.

*Makes the theorem clean to state or prove.* Rank \#5712. MSC 70F10 (n-body problems), 70F15. arXiv math-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Jacobi coordinates for N particles define N − 1 relative vectors r<sub>j</sub> from the center of mass of particles 1, …, j to particle j + 1, together with the total center of mass R<sub>N</sub>.

**Problem.** In Jacobi coordinates, the N-body kinetic energy remains a pure diagonal sum ½∑ μ<sub>j</sub> \|ṙ<sub>j</sub>\|² + ½M \|Ṙ<sub>N</sub>\|² with zero cross-terms, reducing an N-body problem cleanly to N − 1 effective bodies.

**How the definition helps.** Each step applies the two-body reduced-mass split to the subcluster center of mass and the next particle, which is orthogonal in the mass inner product (our own). Naive relative coordinates x<sub>j</sub> − x<sub>1</sub> introduce messy momentum cross-terms that Jacobi coordinates eliminate completely (our own).

**Wikipedia:** [Jacobi coordinates](https://en.wikipedia.org/wiki/Jacobi_coordinates). It says: “We choose two of the N bodies with position coordinates xj and xk and we replace them with one virtual body at their centre of mass. We define the relative position coordinate rjk = xj − xk. We then repeat the process with the N − 1 bodies consisting of the other N − 2 plus the new virtual body.”

**Sources:**

- C. G. J. Jacobi, Sur l'élimination des noeuds dans le problème des trois corps (1842)

### Eccentric anomaly turns Kepler's area law into orbital time

**Remember:** Projecting an orbit onto its auxiliary circle turns swept focus area into Kepler's equation E − e sin E = M.

*True by definition.* Rank \#6606. MSC 70F15 (Celestial mechanics). arXiv astro-ph.EP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The auxiliary circle of a noncircular Kepler ellipse has the major axis as diameter, and squeezing it toward that axis gives the ellipse. Let Q be the circle point that squeezes onto the body. The eccentric anomaly E is the angle at the circle’s center from the closest-approach point to Q, in the direction of motion.

**Problem.** During one revolution, the elapsed fraction of a period since closest approach is (E − e sin E)/(2π). Here e is the eccentricity.

**How the definition helps.** On the circle, the area swept from the focus is a sector minus a triangle, half the squared radius times E − e sin E (our own). Squeezing scales this area and the whole circle by the same factor (our own). Kepler’s equal-area law turns this area fraction into the fraction of the period.

**Wikipedia:** [Kepler's equation](https://en.wikipedia.org/wiki/Kepler%27s_equation). It says: “M = E − e sin E”

**Sources:** none listed.

### Reduced mass makes two bodies one

**Remember:** Using separation r = r₁ − r₂ and reduced mass 1/μ = 1/m₁ + 1/m₂ collapses two coupled bodies to μr̈ = F(r).

*True by definition.* Rank \#7358. MSC 70F05 (Two-body problems). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For two particles of constant positive masses m₁ and m₂, the separation r is the first position minus the second. Their reduced mass μ is defined by 1/μ = 1/m₁ + 1/m₂.

**Problem.** Suppose only the two particles’ equal and opposite internal forces act. If the first force F depends only on separation and relative velocity, their separation obeys μr̈ = F.

**How the definition helps.** Dividing each Newton equation by its mass and subtracting gives r̈ = F/m₁ + F/m₂ = F/μ (our own). So two coupled position equations become one equation for the separation (our own).

**Wikipedia:** [Reduced mass](https://en.wikipedia.org/wiki/Reduced_mass). It says: “Reduced mass allows the two-body problem to be solved as if it were a one-body problem.”

**Sources:** none listed.

### Isochronous descent time uniquely reconstructs the cycloidal tautochrone

**Remember:** Writing descent time T(y<sub>0</sub>) as an Abel integral of ds/√(y<sub>0</sub> − y) lets Abel inversion recover the cycloid uniquely.

*True by definition.* Rank \#8196. MSC 70F17 (Inverse problems for systems of particles), 45E10. arXiv physics.class-ph, math.CA. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A tautochrone (or isochrone) curve is a planar wire along which a frictionless bead released from rest in uniform gravity reaches the bottom in a constant time T independent of its initial release height y<sub>0</sub>.

**Problem.** The unique smooth tautochrone curve is an inverted cycloid, and more generally Abel's integral inversion reconstructs any monotonic 1D potential uniquely from its oscillation period function T(E).

**How the definition helps.** Energy conservation expresses descent time as the Abel convolution integral T(y<sub>0</sub>) = ∫<sub>0</sub><sup>y<sub>0</sub></sup> (ds/dy) dy / √(2g(y<sub>0</sub> − y)) (our own). Applying Abel's inversion formula (fractional derivative of order ½) solves for ds/dy = const / √y directly, whose integral is the cycloid (our own).

**Wikipedia:** [Tautochrone curve](https://en.wikipedia.org/wiki/Tautochrone_curve). It says: “A tautochrone curve or isochrone curve is the curve for which the time taken by an object sliding without friction in uniform gravity to its lowest point is independent of its starting point on the curve. The curve is a cycloid”

**Sources:**

- N. H. Abel, Auflösung einer mechanischen Aufgabe, J. Reine Angew. Math. (1826)

### Tisserand's parameter identifies comets across strong planetary flybys

**Remember:** Writing Jacobi's constant in Kepler elements gives T<sub>p</sub> = a<sub>p</sub>/a + 2√((a/a<sub>p</sub>)(1−e²)) cos i, conserved across flybys.

*True by definition.* Rank \#9091. MSC 70F15 (Celestial mechanics), 70F07. arXiv astro-ph.EP, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Tisserand's parameter of a small body with orbital elements (a, e, i) relative to a circularly orbiting perturbing planet of semi-major axis a<sub>p</sub> is T<sub>p</sub> = a<sub>p</sub>/a + 2√((a/a<sub>p</sub>)(1 − e²)) cos i.

**Problem.** Even when a close planetary encounter dramatically alters a comet's semi-major axis, eccentricity, and inclination, T<sub>p</sub> remains approximately conserved before and after the flyby.

**How the definition helps.** Away from the planet, the exact Jacobi constant of the circular restricted three-body problem reduces directly to T<sub>p</sub> up to O(m<sub>p</sub>/m<sub>Sun</sub>) terms (our own). Thus astronomers match pre- and post-encounter orbits algebraically without integrating through the chaotic encounter (our own).

**Wikipedia:** [Tisserand's parameter](https://en.wikipedia.org/wiki/Tisserand%27s_parameter). It says: “Tisserand's parameter (or Tisserand's invariant) is a number calculated from several orbital elements (semi-major axis, orbital eccentricity, and inclination) of a relatively small object and a larger 'perturbing body'. It is used to distinguish different kinds of orbits.”

**Sources:**

- F. Tisserand, Traité de mécanique céleste (1889)

### Coulomb's dry-friction law bounds tangential resistance by normal load

**Remember:** Modeling dry friction as F<sub>t</sub> ∈ −μ N sgn(v) unifies static sticking and kinetic sliding into one maximal dissipation law.

*True by definition.* Rank \#9124. MSC 70F40 (Problems involving a system of particles with friction). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Coulomb's law of dry friction states that tangential contact resistance satisfies \|F<sub>t</sub>\| ≤ μ<sub>s</sub> N at zero relative velocity and opposes slip with magnitude F<sub>t</sub> = −μ<sub>k</sub> N v/\|v\| during sliding, independent of apparent contact area.

**Problem.** Because Coulomb friction always satisfies F<sub>t</sub> · v ≤ 0, mechanical energy decreases monotonically during sliding and finite-time sticking occurs without requiring exponential asymptotic decay.

**How the definition helps.** Representing dry friction at v = 0 as the subdifferential of the convex dissipation potential μ N \|v\| handles stick-slip transitions within one monotone differential inclusion (our own). Constant magnitude opposing motion decelerates sliding speed linearly to zero in finite time (our own).

**Wikipedia:** [Friction](https://en.wikipedia.org/wiki/Friction). It says: “Friction is the force resisting the relative motion of solid surfaces, fluid layers, and material elements sliding or grinding against each other. When two bodies in contact move relative to each other, due to these various contributors some mechanical energy is transformed to heat”

**Sources:**

- J. J. Moreau, Unilateral Contact and Dry Friction in Finite Freedom Dynamics (1988)

### Rotating coordinates give Jacobi's constant

**Remember:** Corotating with circling primaries removes time from H, yielding a conserved Jacobi constant that bounds motion.

*True by definition.* Rank \#10071. MSC 70F07 (Three-body problems), 70H33. arXiv physics.class-ph, math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the circular restricted three-body problem, two bodies circle their common center and a third body of negligible mass moves in their gravity. In coordinates rotating with the pair, the two bodies stand still (our own), and Jacobi’s constant is minus twice the Hamiltonian per unit test mass.

**Problem.** The circular restricted three-body problem has a conserved Jacobi constant along collision-free motion.

**How the definition helps.** In rotating coordinates the Hamiltonian has no explicit time dependence, because the two bodies are fixed there (our own). Hamilton’s equations conserve a Hamiltonian with no explicit time dependence (our own).

**Wikipedia:** [Jacobi integral](https://en.wikipedia.org/wiki/Jacobi_integral). It says: “Note that the Jacobi integral is minus twice the total energy per unit mass in the rotating frame of reference”

**Sources:** none listed.

### Inverse-cube force shifts rotate central orbits by a constant angle ratio

**Remember:** Adding a C/r³ central force only shifts the centrifugal term L²/(mr³), multiplying angular speed by k at identical r(t).

*True by definition.* Rank \#10106. MSC 70F05 (Two-body problems), 70F15. arXiv physics.class-ph, astro-ph.EP. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In Newton's theorem of revolving orbits, modifying a central force F(r) by adding an inverse-cube central force (L²/(mr³))(1 − k²) rescales the centrifugal barrier without altering radial dynamics.

**Problem.** Any orbit r(θ) of a central force F(r) becomes a precessing orbit r(kθ) with identical radial motion r(t) when the inverse-cube force (L²/(mr³))(1 − k²) is added.

**How the definition helps.** In the radial equation m r̈ = F(r) + L²/(mr³), scaling angular momentum L → k L changes the centrifugal force solely by an inverse-cube term (our own). Canceling that change with an added inverse-cube force leaves r(t) untouched while multiplying θ̇ = L/(mr²) by k (our own).

**Wikipedia:** [Newton's theorem of revolving orbits](https://en.wikipedia.org/wiki/Newton%27s_theorem_of_revolving_orbits). It says: “In classical mechanics, Newton's theorem of revolving orbits identifies the type of central force needed to multiply the angular speed of a particle by a factor k without affecting its radial motion. In Proposition 44, he derived a formula for the force, showing that it was an inverse-cube force, one that varies as the inverse cube of r.”

**Sources:**

- Isaac Newton, Philosophiae Naturalis Principia Mathematica, Book I, Props. 43–45 (1687)

### Reciprocal radius linearizes Kepler orbits

**Remember:** Setting u(θ) = 1/r with dθ/dt = hu² turns inverse-square gravity into linear u″ + u = k/h², giving conics.

*Makes the theorem clean to state or prove.* Rank \#11943. MSC 70F05 (Two-body problems), 70F15. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Describe a central-force orbit by the reciprocal radius u = 1/r as a function of the polar angle θ. The conserved angular momentum h per unit mass lets θ replace time, since dθ/dt = hu² (our own).

**Problem.** For an attractive inverse-square force and nonzero angular momentum, u is a constant plus a sinusoid in θ. Hence each orbit is part of a conic with a focus at the force center.

**How the definition helps.** In these variables Newton’s radial equation becomes the linear equation u″ + u = k/h², where primes are angle derivatives and k is the attraction strength per unit mass (our own). Its solutions u = k/h² + A cos(θ − θ₀) are polar equations of conics with a focus at the center (our own).

**Wikipedia:** [Binet equation](https://en.wikipedia.org/wiki/Binet_equation). It says: “For the Binet equation, the orbital shape is instead more concisely described by the reciprocal u = 1/r as a function of θ.”

**Sources:** none listed.

### Eccentricity vectors stay conserved even on circles

**Remember:** Defining e = (v × (r × v))/μ − r/\|r\| gives a conserved periapsis vector that vanishes smoothly on circular orbits.

*Makes the theorem clean to state or prove.* Rank \#12415. MSC 70F15 (Celestial mechanics). arXiv astro-ph.EP. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The eccentricity vector is built from the relative position r ≠ 0 and velocity v alone: e = (v × (r × v))/μ − r/\|r\|. Here μ is the gravitational constant times the combined mass in the Newtonian two-body problem.

**Problem.** For a Kepler orbit with nonzero angular momentum, the eccentricity vector is constant. The formula gives zero for a circle without a separate choice of direction.

**How the definition helps.** The formula uses only r and v, so it needs no periapsis direction, and on a circle its two terms cancel to give zero (our own). Differentiating it with the inverse-square acceleration gives zero, so it is constant (our own).

**Wikipedia:** [Kepler orbit](https://en.wikipedia.org/wiki/Kepler_orbit). It says: “For a "close to circular" orbit the concept "eccentricity vector" defined as”

**Sources:** none listed.

### Central configurations scale without changing shape

**Remember:** Making every gravity vector equal −λ times center-of-mass position reduces N-body collapse to scalar s̈ = −λ/s².

*Makes the theorem clean to state or prove.* Rank \#12791. MSC 70F10 (n-body problems). arXiv physics.class-ph, math.DS. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a central configuration, each body’s gravitational acceleration is one common negative multiple of its displacement from the center of mass.

**Problem.** Two or more positive Newtonian point masses released from rest in a collision-free central configuration keep their shape until total collision.

**How the definition helps.** With one common factor −λ, the guess xᵢ(t) = s(t)xᵢ(0) for the displacements turns every vector equation into s̈ = −λ/s², by inverse-square scaling (our own). Uniqueness of solutions makes this guess the actual motion until collision (our own).

**Wikipedia:** [Central configuration](https://en.wikipedia.org/wiki/Central_configuration). It says: “bodies placed at rest in a central configuration will maintain the configuration as they collapse to a collision at their center of mass.”

**Sources:** none listed.

### Kepler velocity traces a circle

**Remember:** Plotting velocity v(θ) from the origin gives constant \|dv/dθ\| under inverse-square gravity, tracing a circle.

*Makes the theorem clean to state or prove.* Rank \#13026. MSC 70F05 (Two-body problems), 70F15. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The hodograph is the path traced by the tip of the velocity vector, drawn with its tail fixed at the origin.

**Problem.** Under an attractive inverse-square force with nonzero angular momentum, the hodograph lies on a circle. An unbound orbit may trace only part of that circle.

**How the definition helps.** Angular momentum conservation and the inverse-square law make the angle derivative of velocity a constant times the inward radial unit vector (our own). Integrating in the angle gives a fixed vector plus a rotating vector of constant length, which traces a circle (our own).

**Wikipedia:** [Hodograph](https://en.wikipedia.org/wiki/Hodograph). It says: “The hodograph may be defined as the path traced out by the extremity of a vector which continually represents, in direction and magnitude, the velocity of a moving body.”

**Sources:**

- [William Rowan Hamilton, The Hodograph, or a New Method of Expressing in Symbolical Language the Newtonian Law of Attraction (1847)](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Hodograph/)

### Homogeneous constraints conserve mechanical energy

**Remember:** Linear velocity constraints keep actual velocity inside the workless subspace, so ideal reactions conserve energy.

*Rules out counterexamples.* Rank \#13362. MSC 70F25 (Nonholonomic systems related to the dynamics of a system of particles), 70H33. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A homogeneous linear velocity constraint restricts velocities to a vector subspace at each position, so the actual velocity always lies in it (our own). An ideal reaction force does no work on any vector in that subspace.

**Problem.** An autonomous mechanical system with conservative applied forces and ideal homogeneous linear velocity constraints conserves energy.

**How the definition helps.** The ideal reaction does no work on the actual velocity, so the dot product of Newton’s law with velocity gives energy conservation (our own). A bead made to climb an incline at a prescribed positive speed has a nonhomogeneous constraint (our own). Its kinetic energy stays constant while its potential energy grows, and the constraint force supplies the difference (our own).

**Wikipedia:** [D'Alembert's principle](https://en.wikipedia.org/wiki/D%27Alembert%27s_principle). It says: “projected onto any virtual displacement consistent with the constraints of the system is zero.”

**Sources:** none listed.

### Phase space turns mechanical trajectories into non-crossing first-order flows

**Remember:** Doubling configuration space Q to pairs (q, p) ∈ T\*Q makes autonomous orbits unique non-intersecting flowlines.

*Makes the theorem clean to state or prove.* Rank \#1541. MSC 70G10 (Generalized coordinates; event, impulse-energy, configuration, state, or phase space for problems in mechanics), 70H05, 51P05. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The phase space of a mechanical system with configuration manifold Q is its cotangent bundle T\*Q of generalized positions and conjugate momenta (q, p), in which each point uniquely specifies an instantaneous dynamical state.

**Problem.** Autonomous mechanical equations become a first-order vector field on phase space whose trajectories never cross, enabling Poincaré recurrence, Liouville volume preservation, and global qualitative analysis.

**How the definition helps.** In configuration space Q alone, trajectories with different velocities cross at the same position; lifting to (q, p) makes the ODE first-order so Picard–Lindelöf uniqueness forbids crossings (our own). In 1D systems, level curves of H(q, p) immediately draw the entire phase portrait (our own).

**Wikipedia:** [Phase space](https://en.wikipedia.org/wiki/Phase_space). It says: “The phase space of a physical system is the set of all possible physical states of the system when described by a given parameterization. Each possible state corresponds uniquely to a point in the phase space. For mechanical systems, the phase space usually consists of all possible values of the position and momentum parameters.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics (1978)

### Configuration manifolds turn constrained N-body systems into one moving point

**Remember:** Packaging all constrained particle coordinates into one manifold Q turns N-body motion into a single curve q(t) ∈ Q.

*Makes the theorem clean to state or prove.* Rank \#2273. MSC 70G10 (Generalized coordinates; event, impulse-energy, configuration, state, or phase space for problems in mechanics), 70F20. arXiv math-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The configuration space (or configuration manifold) Q of a holonomic mechanical system is the smooth manifold whose points uniquely represent all geometrically admissible positions of all its constituent bodies.

**Problem.** Endowing Q with the kinetic-energy Riemannian metric turns any force-free holonomic multi-particle system into pure geodesic motion of a single point on Q.

**How the definition helps.** Embedding constraints into the manifold Q itself eliminates constraint equations from the start and makes kinetic energy T = ½ g<sub>ij</sub>(q) q̇<sup>i</sup> q̇<sup>j</sup> a Riemannian metric on Q (our own). Euler–Lagrange equations for T alone then coincide verbatim with the geodesic equations of g (our own).

**Wikipedia:** [Configuration space (physics)](https://en.wikipedia.org/wiki/Configuration_space_%28physics%29). It says: “In classical mechanics, the parameters that define the configuration of a system are called generalized coordinates, and the space defined by these coordinates is called the configuration space of the physical system. It is often the case that these parameters satisfy mathematical constraints, such that the set of actual configurations of the system is a manifold in the space of generalized coordinates.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics (1978)

### The velocity Legendre transform gives both Hamilton equations

**Remember:** Defining H = p·v − L with p = ∂L/∂v cancels dv terms, turning Lagrange's ODEs into q̇ = ∂H/∂p and ṗ = −∂H/∂q.

*True by definition.* Rank \#784. MSC 70H05 (Hamilton's equations), 70H03. arXiv math-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The momentum p is the velocity derivative ∂L/∂v of the Lagrangian L(t,q,v). Suppose the map from v to p has a smooth inverse. The Legendre transform of L is the Hamiltonian H(t,q,p) = p·v − L(t,q,v), with v given by that inverse.

**Problem.** Where the map from v to p is locally invertible, the Legendre transform turns Lagrange’s equations into q̇ = ∂H/∂p and ṗ = −∂H/∂q.

**How the definition helps.** Because ∂L/∂v = p, the terms from differentiating the substituted velocity cancel, giving ∂H/∂p = v and ∂H/∂q = −∂L/∂q (our own). Lagrange’s equations then read q̇ = ∂H/∂p and ṗ = −∂H/∂q. The inverse function theorem gives the local inverse when the matrix of second velocity derivatives is nonsingular.

**Paper or page:** [Euler's Equation for Vanishing Variation in Canonical Variables](https://proofwiki.org/wiki/Euler's_Equation_for_Vanishing_Variation_in_Canonical_Variables). It says: “Then the system (1) is transformed into: dyᵢ/dx = ∂H/∂pᵢ”

**Sources:** none listed.

### Poisson brackets test conservation without solving trajectories

**Remember:** Defining {F, H} = ∑(∂F/∂qᵢ ∂H/∂pᵢ − ∂F/∂pᵢ ∂H/∂qᵢ) makes dF/dt = ∂F/∂t + {F, H}, testing conservation by algebra.

*Makes the theorem clean to state or prove.* Rank \#799. MSC 70H05 (Hamilton's equations), 70H33. arXiv math-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Poisson bracket {F,H} of two functions of positions qᵢ, momenta pᵢ and possibly time is the sum over i of ∂F/∂qᵢ·∂H/∂pᵢ − ∂F/∂pᵢ·∂H/∂qᵢ.

**Problem.** A smooth quantity F is constant along every local Hamiltonian trajectory exactly when ∂F/∂t+{F,H}=0 throughout the domain.

**How the definition helps.** By the chain rule and Hamilton’s equations, dF/dt = ∂F/∂t + {F,H} along every trajectory (our own). Conversely, a local trajectory passes through every point at each time, so constancy of F forces the equation throughout the domain.

**Paper or page:** [Conditions for Function to be First Integral of Euler's Equations for Vanishing Variation](https://proofwiki.org/wiki/Conditions_for_Function_to_be_First_Integral_of_Euler's_Equations_for_Vanishing_Variation). It says: “Then a necessary and sufficient condition for Φ to be the first integral of Euler's Equations is ∂Φ/∂x + \[Φ,H\] = 0”

**Sources:** none listed.

### Canonical transformations preserve Hamilton's equations across coordinate changes

**Remember:** Requiring (q, p) → (Q, P) to preserve symplectic form ∑ dp<sub>i</sub> ∧ dq<sub>i</sub> keeps Hamilton's equations intact in every new chart.

*True by definition.* Rank \#3338. MSC 70H15 (Canonical and symplectic transformations for problems in Hamiltonian and Lagrangian mechanics), 70H05. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A canonical transformation is a smooth change of phase-space coordinates (q, p) ↦ (Q, P) whose Jacobian matrix M satisfies Mᵀ J M = J, preserving the canonical 2-form and Poisson brackets.

**Problem.** Under any canonical transformation, Hamilton's equations retain their exact canonical form in the new coordinates (Q, P), and every configuration point transformation q ↦ Q lifts automatically to a canonical map via P<sub>i</sub> = ∂L/∂Q̇<sub>i</sub>.

**How the definition helps.** Preserving the symplectic 2-form (equivalently all fundamental Poisson brackets) guarantees that the Hamiltonian vector field transforms covariantly into the canonical equations of the transformed Hamiltonian (our own). This unlocks mixing positions and momenta freely to simplify H (our own).

**Wikipedia:** [Canonical transformation](https://en.wikipedia.org/wiki/Canonical_transformation). It says: “In Hamiltonian mechanics, a canonical transformation is a change of canonical coordinates (q, p) → (Q, P) that preserves the form of Hamilton's equations. This is sometimes known as form invariance.”

**Sources:**

- H. Goldstein, C. Poole, and J. Safko, Classical Mechanics (2002)

### Generalized momentum makes cyclic coordinates yield constants

**Remember:** Defining p = ∂L/∂q̇ turns Lagrange's equation into ṗ = ∂L/∂q, so any coordinate absent from L conserves p.

*True by definition.* Rank \#4177. MSC 70H03 (Lagrange's equations), 70H33. arXiv math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A coordinate q is cyclic if the Lagrangian L does not depend on q, though it may depend on the rate q̇. Its generalized momentum is ∂L/∂q̇.

**Problem.** Along every solution of Lagrange’s equations, the generalized momentum of a cyclic coordinate is constant.

**How the definition helps.** Lagrange’s equation for q says that the time derivative of ∂L/∂q̇ equals ∂L/∂q, which is zero for a cyclic coordinate (our own). For a particle of mass m in a central potential, the polar angle θ is cyclic. So mr²θ̇ is constant, which gives the inverse-square angular rate in the source.

**Paper or page:** [Derivative of Angular Component under Central Force](https://proofwiki.org/wiki/Derivative_of_Angular_Component_under_Central_Force). It says: “Then the rate of change of the angular coordinate of p is inversely proportional to the square of the radial coordinate of p.”

**Sources:** none listed.

### Stationary action ignores total time derivatives at fixed endpoints

**Remember:** Adding df/dt to L shifts action only at fixed endpoints, leaving the Euler–Lagrange equations identical.

*True by definition.* Rank \#4883. MSC 70H03 (Lagrange's equations), 70H25. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The action is the time integral of the Lagrangian, a function of position, velocity, and time. A motion is a path whose action has zero first variation when both endpoint times and positions are fixed.

**Problem.** If f depends smoothly on position and time, adding its total time derivative to the Lagrangian leaves the equations of motion unchanged.

**How the definition helps.** The integral of df/dt is f at the final endpoint minus f at the initial endpoint, and both are fixed. So the added term does not change the first variation, the stationary paths or the equations of motion (our own).

**Wikipedia:** [Lagrangian mechanics](https://en.wikipedia.org/wiki/Lagrangian_mechanics). It says: “Both Lagrangians L and L′ produce the same equations of motion since the corresponding actions S and S′ are related via”

**Sources:** none listed.

### Proper time makes relativistic mechanics manifestly covariant

**Remember:** Defining free relativistic action as −mc² ∫ dτ makes equations Lorentz-covariant and inertial worldlines extremal.

*True by definition.* Rank \#5753. MSC 70H40 (Relativistic dynamics for problems in Hamiltonian and Lagrangian mechanics), 70H25. arXiv physics.class-ph, gr-qc. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The proper time τ along a timelike worldline is the Lorentz-invariant elapsed clock time dτ = √(dt² − \|dx\|²/c²), and the free relativistic action is S = −mc² ∫ dτ.

**Problem.** Free relativistic trajectories maximize proper time between two events and yield Lorentz-covariant momentum p = γmv and energy E = γmc² automatically.

**How the definition helps.** Because dτ is a Lorentz scalar, the action S = −mc² ∫ dτ is manifestly invariant under all Lorentz transformations, forcing its Euler–Lagrange equations to be covariant (our own). In any frame, L = −mc²√(1 − v²/c²) differentiates directly to p = ∂L/∂v = γmv (our own).

**Wikipedia:** [Proper time](https://en.wikipedia.org/wiki/Proper_time). It says: “The proper time interval between two events on a world line is the change in proper time, which is independent of coordinates, and is a Lorentz scalar.”

**Sources:**

- L. D. Landau and E. M. Lifshitz, The Classical Theory of Fields (1941)

### Gauss's least-constraint functional picks true accelerations pointwise in time

**Remember:** Minimizing Z = ½∑ m<sub>i</sub> \|a<sub>i</sub> − F<sub>i</sub>/m<sub>i</sub>\|² over admissible accelerations selects true constrained motion as a true minimum.

*True by definition.* Rank \#5785. MSC 70H30 (Other variational principles in mechanics), 70F25, 49S05. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Gauss's constraint function at any instant with fixed positions and velocities is the mass-weighted squared deviation Z(a) = ½ ∑ m<sub>i</sub> \|a<sub>i</sub> − F<sub>i</sub>/m<sub>i</sub>\|² between candidate constrained accelerations a<sub>i</sub> and unconstrained accelerations F<sub>i</sub>/m<sub>i</sub>.

**Problem.** Unlike Hamilton's action (which may be a saddle), the true acceleration of a constrained system is always the unique strict global minimum of the convex quadratic function Z over all kinematically admissible accelerations.

**How the definition helps.** Setting the first variation δZ = ∑ (m<sub>i</sub> a<sub>i</sub> − F<sub>i</sub>) · δa<sub>i</sub> = 0 over variations δa<sub>i</sub> compatible with fixed (q, q̇) recovers d'Alembert–Jourdain–Gauss virtual work immediately (our own). Because m<sub>i</sub> &gt; 0 makes Z strictly convex, the stationary point is automatically the unique global minimum (our own).

**Wikipedia:** [Gauss's principle of least constraint](https://en.wikipedia.org/wiki/Gauss%27s_principle_of_least_constraint). It says: “The principle of least constraint is one variational formulation of classical mechanics enunciated by Carl Friedrich Gauss in 1829, equivalent to all other formulations of analytical mechanics. Intuitively, it says that the acceleration of a constrained physical system will be as similar as possible to that of the corresponding unconstrained system.”

**Sources:**

- C. F. Gauss, Über ein neues allgemeines Grundgesetz der Mechanik (1829)

### Independent momentum variations give Hamilton's equations

**Remember:** Varying q and p independently in ∫(p·q̇ − H) dt makes stationarity yield both Hamilton equations at once.

*True by definition.* Rank \#7395. MSC 70H05 (Hamilton's equations). arXiv math-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The phase space action ∫(p·q̇ − H(t,q,p)) dt, for a smooth Hamiltonian H, is a function of two independent paths, the position q and the momentum p.

**Problem.** With endpoint positions fixed, this action is stationary exactly when q̇=∂H/∂p and ṗ=−∂H/∂q.

**How the definition helps.** Because q and p vary independently, each gives its own equation (our own). Varying p gives q̇ = ∂H/∂p directly (our own). Varying q and integrating by parts gives ṗ = −∂H/∂q, since the variation vanishes at both ends (our own).

**Paper or page:** [Conditions for Functional to be Extremum of Two-variable Functional over Canonical Variable p](https://proofwiki.org/wiki/Conditions_for_Functional_to_be_Extremum_of_Two-variable_Functional_over_Canonical_Variable_p). It says: “Let J\[y,p\] = ∫ₐᵇ (−H(x,y,p) + py′) dx, where H is the Hamiltonian of J\[y\].”

**Sources:** none listed.

### Generating functions preserve Hamilton's equations via endpoints

**Remember:** Setting p = ∂F/∂q, P = −∂F/∂Q, K = H + ∂F/∂t shifts phase action by dF/dt alone, preserving Hamilton's equations.

*True by definition.* Rank \#7437. MSC 70H15 (Canonical and symplectic transformations for problems in Hamiltonian and Lagrangian mechanics), 70H05. arXiv math-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A generating function F(t,q,Q) defines a change of variables from positions q and momenta p to new ones Q and P. The rules are p = ∂F/∂q and P = −∂F/∂Q, assumed to give a smooth invertible change. The new Hamiltonian is K = H + ∂F/∂t.

**Problem.** The change defined by such a generating function sends solutions of Hamilton's equations for H to solutions for K.

**How the definition helps.** With these rules, the old action integrand p·q̇ − H minus the new one P·Q̇ − K is dF/dt (our own). The integral of dF/dt depends only on the endpoints, so both actions have the same stationary paths under interior variations (our own). Stationarity is equivalent to Hamilton’s equations, for H in the old variables and for K in the new ones.

**Wikipedia:** [Canonical transformation](https://en.wikipedia.org/wiki/Canonical_transformation). It says: “Both sets of variables must obey Hamilton's principle.”

**Sources:** none listed.

### Stationary action includes motions that do not minimize it

**Remember:** Asking for zero first variation—not a minimum—of ∫ L dt captures real saddle paths beyond conjugate points.

*Makes the theorem clean to state or prove.* Rank \#10142. MSC 70H25 (Hamilton's principle), 70H03. arXiv math-ph. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The action of a particle of mass m&gt;0 in a smooth potential V is the time integral of m\|q̇\|²/2−V(q). A path has stationary action if every smooth fixed-end perturbation gives zero first derivative of the action.

**Problem.** A smooth path satisfies Newton’s equation mq̈=−∇V exactly when its action is stationary. A stationary path can fail to minimize the action.

**How the definition helps.** Integration by parts turns the first derivative into the integral of −mq̈ − ∇V against the perturbation, so stationarity forces Newton’s equation (our own). For m = 1 and V(q) = q²/2, the zero path is stationary. On \[0,T\] with T &gt; π, the perturbation ε sin(πt/T) with ε ≠ 0 lowers its action (our own).

**Wikipedia:** [Action (physics)](https://en.wikipedia.org/wiki/Action_%28physics%29). It says: “is stationary (a minimum, maximum, or a saddle point).”

**Sources:** none listed.

### Mass inner products separate vibration modes

**Remember:** Defining ⟨u, v⟩<sub>M</sub> = uᵀMv makes M⁻¹K symmetric, so the spectral theorem decouples Mq̈ + Kq = 0 into normal modes.

*True by definition.* Rank \#2827. MSC 70J10 (Modal analysis in linear vibration theory). arXiv physics.class-ph, math.DS. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The mass inner product of displacements u and v is uᵀMv, for the symmetric positive definite mass matrix M.

**Problem.** A finite conservative linear system with positive definite mass and stiffness matrices has a basis of independent vibration modes. Distinct squared frequencies give orthogonal modes in the mass inner product.

**How the definition helps.** In the mass inner product, M⁻¹K is symmetric for the symmetric stiffness matrix K, since moving it to either side gives uᵀKv (our own). The spectral theorem then gives a mass-orthonormal basis of vibration modes, each obeying one scalar oscillator equation (our own). Eigenvectors of a symmetric operator with distinct eigenvalues are orthogonal (our own). The ordinary dot product need not make M⁻¹K symmetric (our own).

**Wikipedia:** [Normal mode](https://en.wikipedia.org/wiki/Normal_mode), [Mass matrix](https://en.wikipedia.org/wiki/Mass_matrix). It says: “The modes are "normal" in the sense that they move independently.”

**Sources:** none listed.

### Normal modes decouple linear coupled vibrations into independent oscillators

**Remember:** Expanding motion in eigenvectors of K v = ω² M v diagonalizes both M and K, splitting an n-DOF vibrator into n oscillators.

*Makes the theorem clean to state or prove.* Rank \#2861. MSC 70J10 (Modal analysis in linear vibration theory), 70J30, 74H45. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A normal mode of a linear conservative vibrating system M q̈ + K q = 0 is a synchronous sinusoidal solution q(t) = v cos(ωt + φ) where v solves the generalized eigenvalue problem K v = ω² M v.

**Problem.** Every free motion of an n-DOF linear undamped system is a unique superposition of its n normal modes, and transforming to modal coordinates decouples the system into n independent 1D harmonic oscillators.

**How the definition helps.** Because M is symmetric positive definite and K is symmetric, M-orthogonal modal eigenvectors simultaneously diagonalize both M (to I) and K (to diag(ω<sub>j</sub>²)) (our own). Energy splits additively across modes with zero inter-modal energy transfer (our own).

**Wikipedia:** [Normal mode](https://en.wikipedia.org/wiki/Normal_mode). It says: “A normal mode of a dynamical system is a pattern of motion in which all parts of the system move sinusoidally with the same frequency and with a fixed phase relation. The most general motion of a linear system is a superposition of its normal modes. The modes are 'normal' in the sense that they move independently.”

**Sources:**

- L. Meirovitch, Principles and Techniques of Vibrations (1997)

### The Rayleigh quotient gives the lowest vibration frequency

**Remember:** Defining R(u) = (u·Ku)/(u·Mu) writes frequency squared as a mode-weighted average whose minimum is ω₁².

*Makes the theorem clean to state or prove.* Rank \#3380. MSC 70J10 (Modal analysis in linear vibration theory), 74H45. arXiv math-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The vibration Rayleigh quotient of a nonzero displacement u is (u·Ku)/(u·Mu), restoring energy over inertia, for symmetric positive definite stiffness K and mass M.

**Problem.** For Mq̈+Kq=0, the least squared frequency of a vibration with fixed shape equals the minimum of the vibration Rayleigh quotient.

**How the definition helps.** In mode coordinates the vibration Rayleigh quotient is a weighted average of the squared frequencies. A weighted average cannot fall below the smallest value, and the lowest mode attains it (our own). The spectral theorem supplies the modes, orthogonal in the mass inner product u·Mv.

**Wikipedia:** [Rayleigh quotient](https://en.wikipedia.org/wiki/Rayleigh_quotient). It says: “This is immediate after observing that the Rayleigh quotient is a weighted average of eigenvalues of M”

**Sources:** none listed.

### Rayleigh–Ritz projection discretizes structures with upper frequency bounds

**Remember:** Projecting energies onto n trial shapes gives an n×n eigenproblem whose frequencies upper-bound the exact spectrum.

*Makes the theorem clean to state or prove.* Rank \#3425. MSC 70J50 (Systems arising from the discretization of structural vibration problems), 65N30. arXiv math.NA, physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Rayleigh–Ritz method approximates the vibration modes of a continuous elastic structure by restricting displacements to an n-dimensional linear span of admissible trial functions and imposing stationarity of the Rayleigh quotient.

**Problem.** Rayleigh–Ritz discretization reduces continuous beam, plate, or shell PDEs to a symmetric n × n matrix eigenvalue problem K<sub>n</sub> c = ω² M<sub>n</sub> c whose eigenvalues strictly upper-bound the first n exact natural frequencies and decrease monotonically as trial functions are added.

**How the definition helps.** Projecting onto a finite subspace imposes implicit constraints on the infinite-dimensional variational problem, so by Courant–Fischer min-max every discrete eigenvalue satisfies ω<sub>k,n</sub> ≥ ω<sub>k</sub> (our own). Enlarging the trial subspace relaxes constraints, driving every frequency monotonically downward toward the exact spectrum (our own).

**Wikipedia:** [Rayleigh–Ritz method](https://en.wikipedia.org/wiki/Rayleigh%E2%80%93Ritz_method). It says: “The Rayleigh–Ritz method is a direct numerical method of approximating eigenvalues, which originated in the context of solving physical boundary-value problems. In mechanical and structural engineering, it is used to approximate the eigenmodes and resonant frequencies of a structure.”

**Sources:**

- J. W. Strutt (Lord Rayleigh), The Theory of Sound (1877)
- L. Meirovitch, Principles and Techniques of Vibrations (1997)

### Duhamel's convolution integral solves linear vibrations under arbitrary forcing

**Remember:** Decomposing any load f(t) into unit impulses turns forced linear vibration into one convolution x(t) = ∫ h(t − τ) f(τ) dτ.

*Makes the theorem clean to state or prove.* Rank \#5815. MSC 70J35 (Forced motions in linear vibration theory), 74H05. arXiv physics.class-ph, math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Duhamel's integral expresses the zero-initial-state response of a linear time-invariant oscillator to an arbitrary force f(t) as the convolution x(t) = ∫<sub>0</sub><sup>t</sup> h(t − τ) f(τ) dτ with its unit-impulse response h(t).

**Problem.** Solving just one free-vibration problem (a single unit impulse at t = 0) completely determines the forced response to every integrable external load f(t) without re-solving the ODE.

**How the definition helps.** By linearity and time-invariance, an impulse f(τ) dτ at time τ launches a free response h(t − τ) f(τ) dτ for t &gt; τ, and summing over all τ ∈ \[0, t\] yields Duhamel's integral immediately (our own). For a damped oscillator, h(t) = (1/(m ω<sub>d</sub>)) e<sup>−ζ ω<sub>n</sub> t</sup> sin(ω<sub>d</sub> t) is explicit (our own).

**Wikipedia:** [Duhamel's integral](https://en.wikipedia.org/wiki/Duhamel%27s_integral). It says: “In theory of vibrations, Duhamel's integral is a way of calculating the response of linear systems and structures to arbitrary time-varying external perturbation. It is named after Jean-Marie Duhamel. It is the convolution of a linear system's impulse response function with the input function.”

**Sources:**

- L. Meirovitch, Principles and Techniques of Vibrations (1997)

### Parametric pumping at twice natural frequency destabilizes equilibrium

**Remember:** Modulating stiffness at 2ω<sub>0</sub> injects energy proportional to amplitude squared, driving exponential parametric growth.

*True by definition.* Rank \#6644. MSC 70J40 (Parametric resonances in linear vibration theory). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A parametric oscillator is a linear oscillator whose restoring parameter (such as stiffness or pendulum length) varies periodically in time rather than being pushed by an additive external force.

**Problem.** Even arbitrarily small parameter modulation at frequency 2ω<sub>0</sub>/n (strongest at twice the natural frequency 2ω<sub>0</sub>) destabilizes the rest equilibrium and produces exponential amplitude growth whenever pumping exceeds damping.

**How the definition helps.** Modulating stiffness at 2ω<sub>0</sub> multiplies a cos(ω<sub>0</sub> t) oscillation to produce a resonant cos(ω<sub>0</sub> t) sideband in phase with velocity, injecting power proportional to x² every half-cycle (our own). Unlike additive forcing, energy gain scales with amplitude, causing exponential rather than linear growth (our own).

**Wikipedia:** [Parametric oscillator](https://en.wikipedia.org/wiki/Parametric_oscillator). It says: “A parametric oscillator is a driven harmonic oscillator in which the oscillations are driven by varying some parameters of the system at some frequencies, typically different from the natural frequency of the oscillator. The 'pump' motions of the child must be at twice the frequency of the swing's oscillations.”

**Sources:**

- L. D. Landau and E. M. Lifshitz, Mechanics (1976)

### Frequency response turns forced linear vibrations into algebra

**Remember:** Frequency response H(ω) = (−ω²M + iωC + K)⁻¹ replaces forced vibration ODEs with algebraic matrix inversion.

*Makes the theorem clean to state or prove.* Rank \#9163. MSC 70J35 (Forced motions in linear vibration theory). arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a linear damped mechanical system driven at frequency ω by F₀ e<sup>(iωt)</sup>, the frequency response H(ω) = (−ω²M + iωC + K)⁻¹ gives the complex steady-state amplitude and phase.

**Problem.** Steady-state forced response to any periodic excitation is obtained algebraically by multiplying Fourier modes by H(ω), exposing resonance peaks and phase lags directly.

**How the definition helps.** Because d/dt acts on e<sup>(iωt)</sup> as multiplication by iω, the differential operator turns into an algebraic matrix at each frequency (our own). Near undamped natural frequencies, small denominator norms immediately predict sharp resonance amplification (our own).

**Wikipedia:** [Frequency response](https://en.wikipedia.org/wiki/Frequency_response). It says: “The frequency response is widely used in the design and analysis of systems, such as audio equipment and control systems, where they simplify mathematical analysis by converting governing differential equations into algebraic equations.”

**Sources:**

- Leonard Meirovitch, Fundamentals of Vibrations (2001)

### Tuned mass absorbers place an antiresonance zero to cancel primary motion

**Remember:** Tuning a secondary mass-spring to √(k<sub>2</sub>/m<sub>2</sub>) = ω puts a zero in the primary transfer function, halting main-mass motion.

*True by definition.* Rank \#9201. MSC 70J35 (Forced motions in linear vibration theory), 74H45. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A dynamic vibration absorber (tuned mass damper) attaches an auxiliary mass m<sub>2</sub> and spring k<sub>2</sub> tuned so its standalone natural frequency ω<sub>2</sub> = √(k<sub>2</sub>/m<sub>2</sub>) matches the disturbing harmonic frequency ω acting on a primary structure.

**Problem.** In an undamped 2-DOF absorber tuned to ω<sub>2</sub> = ω, the primary structure's steady-state vibration amplitude vanishes identically while the small absorber oscillates out of phase to supply an exact cancelling force.

**How the definition helps.** Inverting the 2×2 dynamic stiffness matrix puts the factor (k<sub>2</sub> − m<sub>2</sub> ω²) in the numerator of the primary mass's displacement X<sub>1</sub>(ω) (our own). Setting ω² = k<sub>2</sub>/m<sub>2</sub> zeros that numerator identically, producing an exact antiresonance node (our own).

**Wikipedia:** [Tuned mass damper](https://en.wikipedia.org/wiki/Tuned_mass_damper). It says: “A tuned mass damper (TMD), also known as a harmonic absorber or seismic damper, is a device mounted in structures to reduce mechanical vibrations, consisting of a mass mounted on one or more damped springs. Its oscillation frequency is tuned to be similar to the resonant frequency of the object it is mounted to”

**Sources:**

- J. P. Den Hartog, Mechanical Vibrations (1956)

### Rayleigh dissipation brings linear drag into Lagrange's equations

**Remember:** Encoding viscous drag as ℛ = ½ q̇ᵀCq̇ adds −∂ℛ/∂q̇ to Lagrange's equations and sets energy loss to dE/dt = −2ℛ.

*Makes the theorem clean to state or prove.* Rank \#11612. MSC 70J30 (Free motions in linear vibration theory), 70H03. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For linear velocity-proportional damping forces F<sub>d</sub> = −Cq̇ with symmetric matrix C, the Rayleigh dissipation function is the quadratic form ℛ(q̇) = ½ q̇ᵀCq̇.

**Problem.** Damped generalized coordinates obey d/dt(∂L/∂q̇) − ∂L/∂q = −∂ℛ/∂q̇, and mechanical energy decays at the exact rate −2ℛ ≤ 0 when C is positive semidefinite.

**How the definition helps.** Differentiating the quadratic form ℛ reproduces the linear drag force −Cq̇ identically (our own). Contracting the equation of motion with q̇ applies Euler's homogeneous-function theorem q̇·∇ℛ = 2ℛ, giving dE/dt = −2ℛ in one step (our own).

**Wikipedia:** [Rayleigh dissipation function](https://en.wikipedia.org/wiki/Rayleigh_dissipation_function). It says: “This function represents half of the rate of energy dissipation of the system through friction. The force of friction is negative the velocity gradient of the dissipation function”

**Sources:**

- Lord Rayleigh, The Theory of Sound (1877)

### Modal reciprocity equates forcing at point A and measuring at B to the reverse

**Remember:** Symmetry of the dynamic stiffness matrix (K − ω²M + iωC)ᵀ makes transfer functions symmetric: H<sub>ij</sub>(ω) = H<sub>ji</sub>(ω).

*True by definition.* Rank \#11967. MSC 70J10 (Modal analysis in linear vibration theory), 70J35. arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In linear modal analysis of a reciprocal structure with symmetric mass, damping, and stiffness matrices, the frequency-response matrix H(ω) = (K − ω²M + iωC)⁻¹ is symmetric: H<sub>ij</sub>(ω) = H<sub>ji</sub>(ω).

**Problem.** Measuring vibration at degree of freedom i due to a harmonic force at j yields the exact same transfer function as forcing at i and measuring at j, so one column of H(ω) suffices to identify all mode shapes.

**How the definition helps.** Because the inverse of a symmetric matrix is symmetric, H(ω)ᵀ = H(ω) follows in one algebraic line (our own). Consequently, roving-hammer impact testing (one fixed sensor) recovers the exact same modal matrix as multi-sensor shaker testing (our own).

**Wikipedia:** [Modal analysis](https://en.wikipedia.org/wiki/Modal_analysis). It says: “In the past a hammer survey, using a fixed accelerometer and a roving hammer as excitation, gave a MISO (multiple-input, single-output) analysis, which is mathematically identical to SIMO, due to the principle of reciprocity.”

**Sources:**

- D. J. Ewins, Modal Testing: Theory, Practice and Application (2000)

### Positive stiffness removes the drifting zero mode

**Remember:** Requiring u·Ku &gt; 0 for every nonzero displacement forces all normal frequencies positive, forbidding free drift.

*Rules out counterexamples.* Rank \#13038. MSC 70J25 (Stability for problems in linear vibration theory), 70J10. arXiv math-ph. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A symmetric stiffness matrix K is positive definite if every nonzero displacement u has u·Ku &gt; 0, so every nonzero displacement costs energy. The mass matrix M is also symmetric positive definite.

**Problem.** Every solution of Mq̈+Kq=0 with positive definite stiffness is a sum of bounded sinusoidal motions.

**How the definition helps.** In coordinates where M is the identity, diagonalizing K gives normal coordinates with positive squared frequencies, so each one oscillates boundedly (our own). With K = 0 a free mass can drift at constant nonzero speed forever (our own).

**Wikipedia:** [Normal mode](https://en.wikipedia.org/wiki/Normal_mode). It says: “The most general motion of a linear system is a superposition of its normal modes.”

**Sources:** none listed.

### Hyperbolic equilibria make nonlinear flows locally conjugate to linear ones

**Remember:** Banning eigenvalues with zero real part conjugates a nonlinear flow locally to its linearization (Hartman–Grobman).

*Rules out counterexamples.* Rank \#2308. MSC 70K42 (Equilibria and periodic trajectories for nonlinear problems in mechanics), 37D10. arXiv math.DS, physics.class-ph. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An equilibrium point of a smooth vector field is hyperbolic if every eigenvalue of its Jacobian linearization has nonzero real part (equivalently, no center manifold is present).

**Problem.** By the Hartman–Grobman theorem, the nonlinear phase portrait near any hyperbolic equilibrium is locally topologically conjugate to its linear approximation and persists under small perturbations.

**How the definition helps.** Banning zero-real-part eigenvalues guarantees exponential contraction or expansion in every direction, overpowering higher-order nonlinear terms locally (our own). The hard work shifts to constructing the conjugating homeomorphism via Banach fixed-point arguments (our own).

**Wikipedia:** [Hyperbolic equilibrium point](https://en.wikipedia.org/wiki/Hyperbolic_equilibrium_point). It says: “In the study of dynamical systems, a hyperbolic equilibrium point or hyperbolic fixed point is a fixed point that does not have any center manifolds.”

**Sources:**

- P. Hartman, Ordinary Differential Equations (1964)

### Saddle-node transversality makes equilibrium creation and collision generic

**Remember:** Nonzero quadratic curvature and parameter drift lock generic equilibrium collisions to ẋ = μ + x².

*Rules out counterexamples.* Rank \#5849. MSC 70K50 (Bifurcations and instability for nonlinear problems in mechanics), 37G10. arXiv math.DS, physics.class-ph. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A saddle-node (fold) bifurcation occurs in a one-parameter family ẋ = f(x, μ) where a zero eigenvalue satisfies nondegeneracy f<sub>xx</sub> ≠ 0 and transversality f\_μ ≠ 0.

**Problem.** Every generic codimension-1 creation or annihilation of a pair of mechanical equilibria (such as snap-through buckling or forced-oscillator jumps) is locally conjugate to ẋ = μ ± x².

**How the definition helps.** Requiring f<sub>xx</sub> ≠ 0 and f\_μ ≠ 0 ensures the equilibrium curve bends quadratically in (x, μ) space and crosses the degeneracy transversely (our own). Center-manifold reduction plus rescaling then collapses every such system onto the universal fold parabola (our own).

**Wikipedia:** [Saddle-node bifurcation](https://en.wikipedia.org/wiki/Saddle-node_bifurcation), [Bifurcation theory](https://en.wikipedia.org/wiki/Bifurcation_theory). It says: “In the mathematical area of bifurcation theory a saddle-node bifurcation, tangential bifurcation or fold bifurcation is a local bifurcation in which two fixed points (or equilibria) of a dynamical system collide and annihilate each other.”

**Sources:**

- Yu. A. Kuznetsov, Elements of Applied Bifurcation Theory (2004)

### Strange attractors explain bounded aperiodic motion in dissipative mechanics

**Remember:** A zero-volume attracting fractal set lets dissipative flows stretch trajectories chaotically while bounded.

*Makes the theorem clean to state or prove.* Rank \#6677. MSC 70K55 (Transition to stochasticity (chaotic behavior) for nonlinear problems in mechanics), 37D45. arXiv nlin.CD, math.DS. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An attractor is a compact invariant set attracting an open basin of nearby initial conditions; it is a strange attractor when it exhibits fractal geometry and sensitive dependence on initial conditions.

**Problem.** Dissipative nonlinear mechanical systems (such as forced damped pendula or Duffing oscillators) can sustain eternal aperiodic motion without blowing up because volume contracts onto a lower-dimensional folded fractal attractor.

**How the definition helps.** Separating volume contraction (sum of Lyapunov exponents &lt; 0) from directional stretching (largest exponent &gt; 0) resolves how dissipation coexists with chaos (our own). Repeated stretching and folding inside a compact trapping basin packs infinitely many sheets into zero volume (our own).

**Wikipedia:** [Attractor](https://en.wikipedia.org/wiki/Attractor). It says: “An attractor can be a point, a finite set of points, a curve, a manifold, or even a complicated set with a fractal structure known as a strange attractor”

**Sources:**

- D. Ruelle and F. Takens, On the nature of turbulence, Comm. Math. Phys. 20 (1971) 167–192

### Poincaré index counts equilibria trapped inside planar periodic orbits

**Remember:** Homotopy invariance of planar winding index forces equilibria of total index +1 inside every cycle.

*Makes the theorem clean to state or prove.* Rank \#7487. MSC 70K05 (Phase plane analysis, limit cycles for nonlinear problems in mechanics), 37C25. arXiv math.DS, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Poincaré index of a closed curve not passing through equilibria is the net number of counterclockwise rotations made by the planar vector field as the curve is traversed once.

**Problem.** Every periodic orbit of a planar mechanical flow has index +1, so it must enclose at least one equilibrium and the indices of all enclosed equilibria must sum to +1.

**How the definition helps.** Because the index is an integer invariant under continuous deformation of the curve away from zeros, shrinking a periodic orbit decomposes its tangent winding (+1) into the sum of local equilibrium indices (our own). This rules out cycles around pure saddles (index −1) or equilibrium-free regions immediately (our own).

**Wikipedia:** [Poincaré–Hopf theorem](https://en.wikipedia.org/wiki/Poincar%C3%A9%E2%80%93Hopf_theorem), [Limit cycle](https://en.wikipedia.org/wiki/Limit_cycle). It says: “the Poincaré–Hopf theorem (also known as the Poincaré–Hopf index formula, Poincaré–Hopf index theorem, or Hopf index theorem) is an important theorem in differential topology that relates zeros of continuous vector field on compact differentiable manifold to Euler characteristic of that manifold.”

**Sources:**

- Henri Poincaré, Mémoire sur les courbes définies par une équation différentielle, J. Math. Pures Appl. (1881–1886)

### Kapitza effective potentials stabilize an inverted pendulum by vibration

**Remember:** Averaging fast pivot vibration adds a ponderomotive well that turns the inverted upright angle into a minimum.

*Makes the theorem clean to state or prove.* Rank \#7532. MSC 70K28 (Parametric resonances for nonlinear problems in mechanics), 70K65. arXiv physics.class-ph, math.DS. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a pendulum with a rapidly vibrating vertical pivot, splitting angle θ into slow drift plus fast oscillation defines a static Kapitza effective potential V<sub>eff</sub>(θ) combining gravity with average fast kinetic energy.

**Problem.** Whenever pivot oscillation velocity exceeds √(2gℓ), V<sub>eff</sub> develops a strict local minimum at θ = π, making the inverted upright equilibrium dynamically stable.

**How the definition helps.** Separating fast micro-oscillations from slow motion replaces a time-periodic nonautonomous equation with a conservative autonomous potential V<sub>eff</sub>(θ) (our own). Stability of the inverted state then follows immediately from checking V<sub>eff</sub>″(π) &gt; 0, with the hard work residing in high-frequency averaging bounds (our own).

**Wikipedia:** [Kapitza's pendulum](https://en.wikipedia.org/wiki/Kapitza%27s_pendulum). It says: “The unique feature of the Kapitza pendulum is that the vibrating suspension can cause it to balance stably in an inverted position, with the bob above the suspension point.”

**Sources:**

- P. L. Kapitza, Dynamic stability of a pendulum with an oscillating point of suspension, Zh. Eksp. Teor. Fiz. 21 (1951) 588–597

### Separatrices partition conservative phase portraits into motion regimes

**Remember:** The saddle energy level curve defines the separatrix, cleanly splitting bounded libration from unbounded rotation.

*Makes the theorem clean to state or prove.* Rank \#9242. MSC 70K25 (Free motions for nonlinear problems in mechanics), 70K05. arXiv physics.class-ph, math.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A separatrix is a special phase-space trajectory (typically a saddle's homoclinic or heteroclinic energy contour) forming the boundary between topologically distinct regimes of motion.

**Problem.** In conservative one-degree-of-freedom nonlinear mechanics such as the pendulum, locating the separatrices immediately classifies all free motions into libration inside wells and circulation outside.

**How the definition helps.** Because trajectories cannot cross invariant level curves of energy, the single critical energy level passing through a potential maximum walls off bounded periodic oscillations from unbounded rotational motions (our own). Computing saddle energies alone maps the entire qualitative phase portrait without solving elliptic integrals (our own).

**Wikipedia:** [Separatrix (mathematics)](https://en.wikipedia.org/wiki/Separatrix_%28mathematics%29). It says: “In mathematics, a separatrix is the boundary separating two modes of behaviour in a differential equation.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics (1989)

### Guiding-center coordinates separate fast cyclotron gyration from slow drift

**Remember:** Splitting position into guiding center plus gyroradius averages out Larmor loops and reveals mirror trapping.

*Makes the theorem clean to state or prove.* Rank \#9280. MSC 70K65 (Averaging of perturbations for nonlinear problems in mechanics), 70H11. arXiv physics.plasm-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a charged particle in a slowly varying magnetic field, guiding-center coordinates decompose position into the instantaneous center of fast circular cyclotron gyration plus the rotating gyroradius vector.

**Problem.** Averaging over the fast gyrophase decouples the slow drift equations (E × B, grad-B, and curvature drifts) and makes the magnetic moment μ = mv\_⊥²/(2B) an adiabatic invariant.

**How the definition helps.** Factoring out the rapid Larmor rotation puts the Lorentz force into action-angle-like slow/fast variables (our own). Conservation of μ immediately explains magnetic-bottle mirror reflection without integrating millions of cyclotron turns (our own).

**Wikipedia:** [Guiding center](https://en.wikipedia.org/wiki/Guiding_center). It says: “the motion of an electrically charged particle such as an electron or ion in a plasma in a magnetic field can be treated as the superposition of a relatively fast circular motion around a point called the guiding center and a relatively slow drift of this point.”

**Sources:**

- T. G. Northrop, The Adiabatic Motion of Charged Particles (1963)

### Folded slow-fast cycles decompose relaxation oscillations into creep and jumps

**Remember:** Splitting stiff damping (μ ≫ 1) at fold knees of its S-nullcline yields the exact relaxation-cycle period.

*Makes the theorem clean to state or prove.* Rank \#9320. MSC 70K70 (Systems with slow and fast motions for nonlinear problems in mechanics), 70K05. arXiv math.DS, physics.class-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A relaxation oscillation (as in the strongly nonlinear van der Pol oscillator ẍ − μ(1 − x²)ẋ + x = 0 with μ ≫ 1) is a slow-fast limit cycle alternating slow drift along attracting branches of a folded critical manifold with rapid jumps at fold points.

**Problem.** In the stiff limit μ → ∞, the oscillation waveform and leading period T ≈ (3 − 2 ln 2)μ follow directly from integrating along the two slow outer branches alone.

**How the definition helps.** Liénard rescaling turns the phase portrait into a cubic S-curve where normal hyperbolicity breaks at the two fold knees, triggering instantaneous horizontal jumps (our own). Separating slow creep from negligible-time jumps reduces the limit-cycle period to an elementary 1D integral (our own).

**Wikipedia:** [Van der Pol oscillator](https://en.wikipedia.org/wiki/Van_der_Pol_oscillator), [Relaxation oscillator](https://en.wikipedia.org/wiki/Relaxation_oscillator). It says: “the van der Pol oscillator (named for Dutch physicist Balthasar van der Pol) is a non-conservative, oscillating system with non-linear damping.”

**Sources:**

- B. van der Pol, On relaxation-oscillations, Phil. Mag. 2 (1926) 978–992

### Amplitude-dependent backbone frequencies govern nonlinear resonance bends

**Remember:** Tracking the amplitude-dependent frequency ω(A) explains bent resonance peaks, jump bistability, and phase capture.

*Makes the theorem clean to state or prove.* Rank \#10917. MSC 70K30 (Nonlinear resonances for nonlinear problems in mechanics), 70K40. arXiv physics.class-ph, nlin.CD. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In a nonlinear oscillator, nonlinear resonance occurs when the natural oscillation frequency ω(A) varies with amplitude A, bending the resonance curve and enabling resonant energy transfer across modes.

**Problem.** Because amplitude shifts detune the oscillator away from linear divergence, nonlinear resonance produces bounded peaks, fold-over hysteresis jumps, and slow pendulum-like phase-angle libration.

**How the definition helps.** Parametrizing the resonant mode by slow amplitude and resonant phase difference ψ = k·θ − Ωt captures detuning as a shear term in ω(A) (our own). The resulting bent backbone curve immediately predicts bistable jump thresholds and resonant capture widths (our own).

**Wikipedia:** [Nonlinear resonance](https://en.wikipedia.org/wiki/Nonlinear_resonance), [Duffing equation](https://en.wikipedia.org/wiki/Duffing_equation). It says: “In nonlinear resonance the system behaviour – resonance frequencies and modes – depends on the amplitude of the oscillations, while for linear systems this is independent of amplitude.”

**Sources:**

- Ali H. Nayfeh and Dean T. Mook, Nonlinear Oscillations (1979)

### Power spectral density turns random vibration response into multiplication

**Remember:** Fourier-transforming autocorrelation defines PSD S<sub>xx</sub>(ω), giving linear response S<sub>yy</sub>(ω) = \|H(ω)\|² S<sub>xx</sub>(ω).

*Makes the theorem clean to state or prove.* Rank \#2884. MSC 70L05 (Random vibrations in mechanics of particles and systems), 60G10. arXiv physics.class-ph, math.PR. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a wide-sense stationary random forcing x(t), the power spectral density S<sub>xx</sub>(ω) is the Fourier transform of its autocorrelation function R<sub>xx</sub>(τ) = E\[x(t)x(t + τ)\].

**Problem.** By the Wiener–Khinchin theorem, passing stationary random excitation through a linear mechanical filter with transfer function H(ω) multiplies the spectrum by \|H(ω)\|² and gives mean-square response directly by integration.

**How the definition helps.** Individual random realizations lack ordinary Fourier transforms, whereas their deterministic autocorrelation transforms cleanly into S<sub>xx</sub>(ω) (our own). Convolution of impulses in time then diagonalizes into algebraic multiplication \|H(ω)\|² S<sub>xx</sub>(ω) in frequency (our own).

**Wikipedia:** [Wiener–Khinchin theorem](https://en.wikipedia.org/wiki/Wiener%E2%80%93Khinchin_theorem), [Spectral density](https://en.wikipedia.org/wiki/Spectral_density). It says: “the Wiener–Khinchin theorem or Wiener–Khintchine theorem, also known as the Wiener–Khinchin–Einstein theorem or the Khinchin–Kolmogorov theorem, states that the power spectral density of a wide-sense-stationary random process is equal to the Fourier transform of that process's autocorrelation function.”

**Sources:**

- S. H. Crandall and W. D. Mark, Random Vibration in Mechanical Systems (1963)

### White noise idealizes broadband forcing into Markovian variance integrals

**Remember:** Idealizing fast random kicks to flat spectrum S₀ (delta-correlated) makes forced oscillators Markovian.

*Makes the theorem clean to state or prove.* Rank \#5881. MSC 70L05 (Random vibrations in mechanics of particles and systems), 60H10. arXiv physics.class-ph, math.PR. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Continuous-time white noise is an idealized zero-mean random forcing with flat power spectral density S₀ across all frequencies and Dirac-delta autocorrelation E\[ξ(t)ξ(t′)\] = 2πS₀ δ(t − t′).

**Problem.** Under white-noise excitation, the state (q, p) of a damped mechanical system is a Markov process whose stationary mean-square displacement and velocity follow closed algebraic formulas.

**How the definition helps.** Zero correlation time removes all history dependence from external forcing, collapsing integro-differential response equations into local Markovian dynamics (our own). Although white noise has infinite variance itself, integrating it against the damped mechanical transfer function yields finite exact response variances (our own).

**Wikipedia:** [White noise](https://en.wikipedia.org/wiki/White_noise). It says: “In signal processing, white noise is a random signal having equal intensity at different frequencies, giving it a constant power spectral density.”

**Sources:**

- C. W. Gardiner, Handbook of Stochastic Methods (2004)

### Zero-velocity surfaces carve out forbidden regions in three-body motion

**Remember:** Setting speed v = 0 in the Jacobi integral defines Hill's boundary, proving escape barriers without solving orbits.

*True by definition.* Rank \#8232. MSC 70M20 (Orbital mechanics), 70F07. arXiv astro-ph.EP, math.DS. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** In the circular restricted three-body problem, a zero-velocity surface (Hill's boundary) is the level set 2U<sub>eff</sub>(x, y, z) = C where the squared corotating speed v² = 2U<sub>eff</sub> − C vanishes.

**Problem.** Because v² ≥ 0 everywhere along an orbit of Jacobi constant C, zero-velocity surfaces rigorously forbid escape until C drops below the Lagrange point L₁/L₂ portal thresholds.

**How the definition helps.** Non-negativity of kinetic energy turns one conserved scalar C into an immediate geometric confinement proof without solving the chaotic three-body ODEs (our own). Tracking where lobes pinch open at L₁ and L₂ charts low-energy interplanetary transfer gates directly (our own).

**Wikipedia:** [Zero-velocity surface](https://en.wikipedia.org/wiki/Zero-velocity_surface). It says: “It represents a surface a body of given energy cannot cross, since it would have zero velocity on the surface. It was first introduced by George William Hill.”

**Sources:**

- V. Szebehely, Theory of Orbits (1967)

### Zonal J₂ harmonics predict nodal precession and sun-synchronous orbits

**Remember:** Expanding oblate gravity in spherical harmonics isolates J₂, giving nodal precession as a cos i formula.

*Makes the theorem clean to state or prove.* Rank \#9357. MSC 70M20 (Orbital mechanics), 86A30. arXiv physics.space-ph, astro-ph.EP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A geopotential spherical harmonic model expands a planet's nonspherical gravitational potential in Legendre modes, where the dominant zonal coefficient J₂ measures equatorial oblateness.

**Problem.** Orbit-averaging the J₂ torque produces a steady nodal precession rate Ω̇ ∝ −J₂ (R<sub>E</sub>/p)² n cos i, enabling exact inclination design for sun-synchronous orbits whose orbital plane tracks the Sun year-round.

**How the definition helps.** Orthogonal spherical harmonics separate tiny higher multipoles cleanly from the leading quadrupole bulge J₂ (our own). Averaging Lagrange's planetary equations over one orbit turns oblate three-dimensional gravity into a linear relation between altitude and inclination (our own).

**Wikipedia:** [Geopotential spherical harmonic model](https://en.wikipedia.org/wiki/Geopotential_spherical_harmonic_model), [Nodal precession](https://en.wikipedia.org/wiki/Nodal_precession), [Sun-synchronous orbit](https://en.wikipedia.org/wiki/Sun-synchronous_orbit). It says: “The Earth is not exactly spherical, mainly because of its rotation around the polar axis that makes its shape slightly oblate. However, a spherical harmonics series expansion captures the actual field with increasing fidelity.”

**Sources:**

- D. A. Vallado, Fundamentals of Astrodynamics and Applications (2013)

### Lambert's chord-and-sum parameters make conic flight time shape-independent

**Remember:** Conic flight time depends only on r₁ + r₂, chord c, and semi-major axis a, reducing targeting to 1D.

*Makes the theorem clean to state or prove.* Rank \#9394. MSC 70M20 (Orbital mechanics), 70F05. arXiv astro-ph.EP, physics.space-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Lambert's problem seeks the Keplerian conic connecting two given position vectors r₁ and r₂ in a specified time of flight Δt, parametrized by the radius sum r₁ + r₂ and straight-line chord c = \|r₂ − r₁\|.

**Problem.** By Lambert's theorem, the transfer time depends solely on r₁ + r₂, c, and the semi-major axis a—completely independent of orbital eccentricity—reducing 3D orbital targeting to a single scalar equation.

**How the definition helps.** Factoring out eccentricity via the symmetric invariants r₁ + r₂ and c collapses all conics of equal semi-major axis onto a degenerate straight-line orbit of the same flight time (our own). Solving a 1D monotonic equation for a then determines the unique transfer velocity vector immediately (our own).

**Wikipedia:** [Lambert's problem](https://en.wikipedia.org/wiki/Lambert%27s_problem). It says: “The transfer time of a body moving between two points on a conic trajectory is a function only of the sum of the distances of the two points from the origin of the force, the linear distance between the points, and the semimajor axis of the conic.”

**Sources:**

- R. H. Battin, An Introduction to the Mathematics and Methods of Astrodynamics (1987)

### Hyperbolic excess speed turns planetary gravity assists into vector rotations

**Remember:** Excess speed v<sub>∞</sub> = √(v² − v<sub>esc</sub>²) stays invariant in a planet's frame, making flybys pure vector rotations.

*Makes the theorem clean to state or prove.* Rank \#10181. MSC 70M20 (Orbital mechanics), 70F05. arXiv physics.space-ph, astro-ph.EP. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The hyperbolic excess velocity v<sub>∞</sub> of an unbound trajectory is the asymptotic velocity remaining at infinite distance from a planet, obeying v<sub>∞</sub>² = 2ε = v² − 2μ/r.

**Problem.** In a planetary gravity assist, the planet-relative hyperbolic encounter preserves \|v<sub>∞</sub>\| while rotating its direction by δ = 2 arcsin(1/e), changing heliocentric speed by up to 2\|v<sub>∞</sub>\| sin(δ/2) with zero propellant.

**How the definition helps.** Passing to the planet-centered frame collapses a curved gravitational slingshot into elastic rotation of one vector v<sub>∞</sub> (our own). Adding the planet's orbital velocity back yields the exact heliocentric energy boost by elementary vector geometry (our own).

**Wikipedia:** [Hyperbolic trajectory](https://en.wikipedia.org/wiki/Hyperbolic_trajectory), [Gravity assist](https://en.wikipedia.org/wiki/Gravity_assist). It says: “Under simplistic assumptions a body traveling along this trajectory will coast towards infinity, settling to a final excess velocity relative to the central body.”

**Sources:**

- H. D. Curtis, Orbital Mechanics for Engineering Students (2014)

### Universal anomaly variables unify elliptic, parabolic, and hyperbolic orbits

**Remember:** Sundman time dχ = √μ dt/r with Stumpff functions removes the e = 1 parabolic singularity from Kepler's equation.

*Makes the theorem clean to state or prove.* Rank \#10223. MSC 70M20 (Orbital mechanics), 70F05. arXiv astro-ph.EP, math.NA. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The universal variable formulation replaces eccentric and hyperbolic anomalies by a single Sundman-rescaled anomaly χ satisfying dχ = √μ dt/r, expressed via analytic Stumpff functions C(z) and S(z) with z = χ²/a.

**Problem.** One singularity-free universal Kepler equation propagates elliptic (a &gt; 0), parabolic (a → ∞), and hyperbolic (a &lt; 0) orbits smoothly across the near-parabolic transition e = 1.

**How the definition helps.** Classical Kepler equations blow up at e = 1 because 1/a changes sign and switches trigonometric to hyperbolic functions (our own). Expressing series in z = χ²/a through entire Stumpff functions cancels 0/0 singularities identically across all eccentricities (our own).

**Wikipedia:** [Universal variable formulation](https://en.wikipedia.org/wiki/Universal_variable_formulation). It says: “It is a generalized form of Kepler's Equation, extending it to apply not only to elliptic orbits, but also parabolic and hyperbolic orbits common for spacecraft departing from a planetary orbit.”

**Sources:**

- R. H. Battin, An Introduction to the Mathematics and Methods of Astrodynamics (1987)

### Clohessy–Wiltshire rotating frames linearize nearby spacecraft rendezvous

**Remember:** Linearizing gravity in a circular orbit's rotating LVLH frame gives closed-form linear ODEs for rendezvous.

*Makes the theorem clean to state or prove.* Rank \#10263. MSC 70M20 (Orbital mechanics), 70Q05. arXiv physics.space-ph, math.OC. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Clohessy–Wiltshire (Hill) equations express a chaser spacecraft's small relative displacement (x, y, z) in the rotating local-vertical local-horizontal frame centered on a circular target orbit of mean motion n.

**Problem.** In this frame, out-of-plane motion decouples as a pure harmonic oscillator while in-plane drift and periodic epicycles admit a closed-form 6×6 state-transition matrix for two-burn rendezvous targeting.

**How the definition helps.** Co-rotating with the target freezes the time-varying gravitational gradient into constant tidal and Coriolis coefficients (our own). Closed-form linear algebra then yields exact intercept impulses and drifting football-shaped proximity orbits directly (our own).

**Wikipedia:** [Clohessy–Wiltshire equations](https://en.wikipedia.org/wiki/Clohessy%E2%80%93Wiltshire_equations). It says: “The Clohessy–Wiltshire equations describe a simplified model of orbital relative motion, in which the target is in a circular orbit, and the chaser spacecraft is in an elliptical or circular orbit.”

**Sources:**

- W. H. Clohessy and R. S. Wiltshire, Terminal guidance system for satellite rendezvous, J. Aerospace Sci. 27 (1960) 653–658

### Patched spheres of influence split interplanetary motion into two-body conics

**Remember:** Switching central bodies where planetary gravity dominates lets patched conics glue exact two-body legs.

*Makes the theorem clean to state or prove.* Rank \#10944. MSC 70M20 (Orbital mechanics), 70F07. arXiv physics.space-ph, astro-ph.EP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Laplace's sphere of influence (radius r<sub>SOI</sub> ≈ a(m/M)<sup>2/5</sup>) is the boundary around a planet where the ratio of solar tidal perturbation to planetary gravity equals the reverse ratio outside.

**Problem.** Switching the central body at the sphere of influence turns intractable interplanetary N-body trajectories into sequential analytic Kepler conics (patched conic approximation) accurate for preliminary mission design.

**How the definition helps.** Whereas the Hill sphere bounds long-term three-body satellite capture, the sphere of influence minimizes two-body truncation error on each trajectory leg (our own). Inside it the spacecraft follows a planet-centered hyperbola; outside it follows a Sun-centered ellipse matched across the boundary (our own).

**Wikipedia:** [Sphere of influence (astrodynamics)](https://en.wikipedia.org/wiki/Sphere_of_influence_%28astrodynamics%29). It says: “In the patched conic approximation, used in estimating the trajectories of bodies moving between the neighbourhoods of different bodies using a two-body approximation, ellipses and hyperbolae, the SOI is taken as the boundary where the trajectory switches which mass field it is influenced by.”

**Sources:**

- R. R. Bate, D. D. Mueller, and J. E. White, Fundamentals of Astrodynamics (1971)

### Keplerian orbital elements isolate weak perturbations as slow drift

**Remember:** Five geometric constants plus one anomaly angle turn weak orbital perturbations into slow drift of those constants.

*Makes the theorem clean to state or prove.* Rank \#12428. MSC 70M20 (Orbital mechanics), 70F15. arXiv astro-ph.EP, math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The six classical Keplerian orbital elements specify an orbit's size (a), shape (e), plane orientation (i, Ω), periapsis angle (ω), and orbital phase (mean anomaly M).

**Problem.** In unperturbed two-body motion, five elements stay strictly constant; under weak perturbing forces, variation of parameters expresses their slow evolution directly without re-solving the fast orbit.

**How the definition helps.** Because the five geometric elements are exact first integrals of the Kepler problem, their time derivatives vanish at zeroth order and are proportional to the perturbing acceleration alone (our own). This separates fast orbital motion from secular drift in Lagrange's planetary equations (our own).

**Wikipedia:** [Orbital elements](https://en.wikipedia.org/wiki/Orbital_elements). It says: “Orbital elements are the parameters required to uniquely identify a specific orbit. In celestial mechanics these elements are considered in two-body systems using a Kepler orbit.”

**Sources:**

- Carl D. Murray and Stanley F. Dermott, Solar System Dynamics (1999)

### The Hill sphere bounds where a secondary holds satellites

**Remember:** Balancing secondary gravity against primary tides gives Hill radius r<sub>H</sub> = r(m/(3M))<sup>(1/3)</sup>, bounding bound moons.

*Makes the theorem clean to state or prove.* Rank \#13255. MSC 70M20 (Orbital mechanics), 70F07. arXiv astro-ph.EP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a small mass m orbiting a much larger primary M at distance r, the Hill sphere has radius r<sub>H</sub> = r (m/(3M))<sup>(1/3)</sup>, the approximate distance to the inner Lagrange points L₁ and L₂.

**Problem.** A third body can remain gravitationally bound to m against the primary's tidal pull only inside the Hill sphere.

**How the definition helps.** Taylor-expanding the corotating effective potential around m balances m's attraction Gm/ρ² against the primary's tidal stretching 3GMρ/r³ at ρ = r<sub>H</sub> (our own). Outside this zero-velocity neck at L₁, the Hill region opens and satellites can escape to orbit M (our own).

**Wikipedia:** [Hill sphere](https://en.wikipedia.org/wiki/Hill_sphere). It says: “To be retained by a more massive, hence more gravitationally attracting, astrophysical object—a planet by a star, a moon by a planet—the less massive body must have an orbit that lies within the gravitational potential represented by the more massive body's Hill sphere.”

**Sources:**

- George William Hill, Researches in the Lunar Theory, American Journal of Mathematics 1 (1878) 5–26

### Hyperbolic rapidity linearizes the relativistic rocket equation identically

**Remember:** Replacing speed v by rapidity η = artanh(v/c) restores additive velocity boosts and gives Δη = (v<sub>e</sub>/c) ln(m₀/m<sub>f</sub>).

*Makes the theorem clean to state or prove.* Rank \#10297. MSC 70P05 (Variable mass, rockets), 83A05. arXiv physics.class-ph, physics.space-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a relativistic rocket accelerating in one dimension, the hyperbolic rapidity η = artanh(v/c) parametrizes Lorentz boosts additively along the worldline.

**Problem.** In rapidity coordinates, the nonlinear Einstein velocity-addition differential equation simplifies to the exact linear Tsiolkovsky law Δη = (v<sub>e</sub>/c) ln(m₀/m<sub>f</sub>), giving v/c = tanh((v<sub>e</sub>/c) ln(m₀/m<sub>f</sub>)).

**How the definition helps.** Each instantaneous propellant ejection adds an infinitesimal rapidity increment dη = −(v<sub>e</sub>/c) dm/m in the rocket's instantaneous rest frame (our own). Because collinear rapidities add linearly under Lorentz transformations, integrating over proper time is identical to the classical logarithm (our own).

**Wikipedia:** [Relativistic rocket](https://en.wikipedia.org/wiki/Relativistic_rocket). It says: “Relativistic rocket means any spacecraft that travels close enough to light speed for relativistic effects to become significant.”

**Sources:**

- J. Ackeret, Zur Theorie der Raketen, Helv. Phys. Acta 19 (1946) 103–112

### Quadratic kinetic energy makes periapsis burns maximize Oberth energy gain

**Remember:** Energy gain Δε = v Δv + ½(Δv)² scales with speed v, so burning at fast periapsis multiplies orbital energy.

*True by definition.* Rank \#10974. MSC 70P05 (Variable mass, rockets), 70M20. arXiv physics.space-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Oberth effect is the speed-dependent amplification of specific orbital energy gain Δε = ½(v + Δv)² − ½v² = v Δv + ½(Δv)² when a rocket applies impulse Δv while moving at high speed v.

**Problem.** Firing a rocket engine at periapsis deep inside a gravitational well delivers strictly more final asymptotic energy (and higher v<sub>∞</sub>) than expending the exact same propellant in slow deep space.

**How the definition helps.** Because kinetic energy is quadratic in speed, propellant carried down into the gravity well sheds its own kinetic energy when expelled backward at high vehicle speed, transferring extra mechanical work to the spacecraft (our own). One algebraic expansion of (v + Δv)² proves the energy bonus immediately (our own).

**Wikipedia:** [Oberth effect](https://en.wikipedia.org/wiki/Oberth_effect). It says: “The resulting maneuver is a more efficient way to gain or lose kinetic energy than applying the same impulse outside of a gravity well.”

**Sources:**

- H. Oberth, Wege zur Raumschiffahrt (1929)

### Sonic nozzle throats choke flow to fix mass rate and unlock supersonic exhaust

**Remember:** Sonic Mach 1 at a de Laval throat blocks back-pressure, fixing mass flow and accelerating supersonic exhaust.

*Makes the theorem clean to state or prove.* Rank \#10999. MSC 70P05 (Variable mass, rockets), 76N15. arXiv physics.flu-dyn, physics.space-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a converging-diverging de Laval rocket nozzle, choked flow occurs when gas reaches sonic speed (Mach number M = 1) at the minimum-area throat, capping mass flow rate regardless of downstream pressure.

**Problem.** Choking decouples combustion-chamber pressure from ambient altitude variations and reverses the area-velocity relation downstream of the throat, turning thermal enthalpy into supersonic exhaust velocity.

**How the definition helps.** In compressible 1D isentropic flow, (M² − 1) dv/v = dA/A flips sign precisely at M = 1, so only a throat can transition smoothly from subsonic to supersonic exhaust (our own). Because acoustic waves cannot travel upstream past a sonic throat, mass flow depends solely on chamber stagnation conditions and throat area (our own).

**Wikipedia:** [Choked flow](https://en.wikipedia.org/wiki/Choked_flow), [De Laval nozzle](https://en.wikipedia.org/wiki/De_Laval_nozzle). It says: “Choked flow is a limiting condition where the mass flow cannot increase with a further decrease in the downstream pressure environment for a fixed upstream pressure and temperature.”

**Sources:**

- J. D. Anderson, Modern Compressible Flow (2003)

### Zero-angle-of-attack gravity turns eliminate lateral launch bending loads

**Remember:** Aligning thrust strictly along velocity lets gravity pitch a rocket to orbit with zero lateral bending stress.

*Makes the theorem clean to state or prove.* Rank \#12638. MSC 70P05 (Variable mass, rockets), 70Q05. arXiv physics.space-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A gravity turn (zero-lift turn) is an ascent or descent trajectory in which the rocket's thrust vector stays aligned with its velocity vector (zero angle of attack) after a small initial pitch kick.

**Problem.** Maintaining zero angle of attack eliminates both steering cosine losses and transverse aerodynamic bending loads, letting gravity curve the trajectory smoothly toward horizontal orbital insertion.

**How the definition helps.** Imposing the constraint thrust ∥ velocity removes the steering control variable and reduces pitch evolution to the simple passive law γ̇ = −(g/v) cos γ (our own). Every unit of thrust then goes purely into speed rather than fighting side loads on a slender airframe (our own).

**Wikipedia:** [Gravity turn](https://en.wikipedia.org/wiki/Gravity_turn). It says: “First, the thrust is not used to change the spacecraft's direction, so more of it is used to accelerate the vehicle into orbit. Second, and more importantly, during the initial ascent phase the vehicle can maintain low or even zero angle of attack.”

**Sources:**

- J. W. Cornelisse, H. F. R. Schöyer, and K. F. Wakker, Rocket Propulsion and Spaceflight Dynamics (1979)

### Characteristic velocity c\* separates combustion chemistry from nozzle expansion

**Remember:** Factoring v<sub>e</sub> = c\* C<sub>F</sub> decouples chamber combustion (c\* = p<sub>c</sub> A<sub>t</sub> / ṁ) from diverging nozzle geometry (C<sub>F</sub>).

*Makes the theorem clean to state or prove.* Rank \#12649. MSC 70P05 (Variable mass, rockets). arXiv physics.space-ph, physics.class-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The characteristic velocity c\* = p<sub>c</sub> A<sub>t</sub> / ṁ is chamber pressure times throat area divided by mass flow rate, factoring effective exhaust velocity as v<sub>e</sub> = c\* C<sub>F</sub> with dimensionless thrust coefficient C<sub>F</sub>.

**Problem.** This factorization allows combustion-chamber efficiency and propellant thermodynamics to be tested and optimized completely independently of the diverging nozzle contour.

**How the definition helps.** Because choked mass flow fixes ṁ ∝ p<sub>c</sub> A<sub>t</sub> / √(RT<sub>c</sub>), the ratio c\* depends solely on chamber gas temperature and molecular weight, canceling chamber pressure and throat size (our own). All nozzle expansion and ambient-pressure effects then reside exclusively inside C<sub>F</sub> (our own).

**Wikipedia:** [Characteristic velocity](https://en.wikipedia.org/wiki/Characteristic_velocity), [Rocket engine nozzle](https://en.wikipedia.org/wiki/Rocket_engine_nozzle). It says: “Characteristic velocity, denoted c∗ (pronounced c-star), is a measure of the combustion performance of a rocket engine independent of nozzle performance, and is used to compare different propellants and propulsion systems.”

**Sources:**

- G. P. Sutton and O. Biblarz, Rocket Propulsion Elements (2017)

### Exhaust momentum flux fixes Newton's law for variable mass

**Remember:** Adding exhaust flux v<sub>rel</sub>(dm/dt) to F<sub>ext</sub> restores Galilean invariance where naive F = d(mv)/dt fails.

*Rules out counterexamples.* Rank \#13145. MSC 70P05 (Variable mass, rockets). arXiv physics.class-ph. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For an open body of mass m(t) exchanging mass at relative velocity v<sub>rel</sub>, the variable-mass equation balances m dv/dt = F<sub>ext</sub> + v<sub>rel</sub> (dm/dt), including the momentum flux carried across the boundary.

**Problem.** A variable-mass body obeys the same equation of motion in every inertial frame, whereas F<sub>ext</sub> = d(mv)/dt = m dv/dt + v dm/dt is frame-dependent and wrong whenever v<sub>rel</sub> ≠ −v.

**How the definition helps.** Applying Newton's second law to the closed system of body plus instantaneously ejected mass yields m dv/dt = F<sub>ext</sub> + v<sub>rel</sub> (dm/dt), where every term is invariant under Galilean boosts v ↦ v + u (our own). Dropping v<sub>rel</sub> to write d(mv)/dt leaves an unphysical frame-dependent term u dm/dt (our own).

**Wikipedia:** [Variable-mass system](https://en.wikipedia.org/wiki/Variable-mass_system). It says: “The general equation of variable-mass motion is written as F<sub>ext</sub> + v<sub>rel</sub> dm/dt = m dv/dt where F<sub>ext</sub> is the net external force on the body, v<sub>rel</sub> is the relative velocity of the escaping or incoming mass with respect to the center of mass of the body”

**Sources:**

- I. V. Meshchersky, Dynamics of a Point of Variable Mass (1897)
- A. R. Plastino and J. C. Muzzio, On the use and abuse of Newton's second law for variable mass problems, Celestial Mechanics and Dynamical Astronomy 53 (1992) 227–232

### Computed torque cancels inertial coupling to decouple robot joints linearly

**Remember:** Feedforward τ = M(q)v + C(q, q̇)q̇ + g(q) cancels robot dynamics, decoupling joints into linear PD loops.

*Makes the theorem clean to state or prove.* Rank \#11017. MSC 70Q05 (Control of mechanical systems), 70B15. arXiv cs.RO, math.OC. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Computed torque control for a Lagrangian robot M(q)q̈ + C(q, q̇)q̇ + g(q) = τ sets joint torque τ = M(q)(q̈<sub>d</sub> + K<sub>d</sub> ė + K<sub>p</sub> e) + C(q, q̇)q̇ + g(q).

**Problem.** For any fully actuated rigid-link manipulator with invertible mass matrix M(q), computed torque decouples all nonlinearly coupled joints into identical linear second-order error equations ë + K<sub>d</sub> ė + K<sub>p</sub> e = 0.

**How the definition helps.** Because the positive-definite inertia matrix M(q) is globally invertible, subtracting Coriolis and gravity torques and pre-multiplying by M(q) cancels every mechanical nonlinearity identically (our own). Tracking stability then follows from elementary damped harmonic oscillator gains K<sub>p</sub>, K<sub>d</sub> &gt; 0 (our own).

**Wikipedia:** [Computed torque control](https://en.wikipedia.org/wiki/Computed_torque_control). It says: “Computed torque control is a control scheme used in motion control in robotics. It combines feedback linearization via a PID controller of the error with a dynamical model of the controlled robot.”

**Sources:**

- R. M. Murray, Z. Li, and S. S. Sastry, A Mathematical Introduction to Robotic Manipulation (1994)

### Manipulability ellipsoids diagnose kinematic robot singularities via Jacobians

**Remember:** The Jacobian ellipsoid with measure √det(JJᵀ) flattens precisely at kinematic robot singularities.

*Rules out counterexamples.* Rank \#12217. MSC 70Q05 (Control of mechanical systems), 70B15. arXiv cs.RO, math.OC. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For a manipulator with forward-kinematics Jacobian J(q), the manipulability ellipsoid is the image of unit-norm joint velocities {J q̇ : ‖q̇‖ ≤ 1}, with scalar Yoshikawa manipulability measure w(q) = √det(J(q)J(q)ᵀ).

**Problem.** A manipulator loses full instantaneous motion authority (kinematic singularity or local underactuation) if and only if w(q) = 0, while the ellipsoid's principal axes quantify directional dexterity and force transmission.

**How the definition helps.** Singular-value decomposition of J turns joint-to-task velocity coupling into a geometric ellipsoid whose shortest semiaxis measures distance to rank collapse (our own). Maximizing w(q) lets path planners steer away from singular locks algebraically (our own).

**Wikipedia:** [Manipulability ellipsoid](https://en.wikipedia.org/wiki/Manipulability_ellipsoid), [Underactuation](https://en.wikipedia.org/wiki/Underactuation). It says: “A higher manipulability measure signifies a broader range of potential movements in that specific configuration. When the robot is in a singular configuration the manipulability measure diminishes to zero”

**Sources:**

- T. Yoshikawa, Manipulability of robotic mechanisms, Int. J. Robot. Res. 4 (1985) 3–9

### Lagrangian densities turn field equations into local variation

**Remember:** Writing field action as S = ∫ ℒ(φ, ∂\_μφ) d⁴x yields local covariant Euler–Lagrange PDEs from one scalar density.

*True by definition.* Rank \#4207. MSC 70S05 (Lagrangian formalism and Hamiltonian formalism in mechanics of particles and systems). arXiv math-ph, hep-th. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Lagrangian density ℒ(φ, ∂\_μφ) is a scalar function of fields and their first spacetime derivatives whose spacetime integral S = ∫ ℒ d⁴x defines the field action.

**Problem.** Stationarity of S under compactly supported field variations yields the local covariant Euler–Lagrange PDE ∂\_μ(∂ℒ/∂(∂\_μφ)) = ∂ℒ/∂φ directly.

**How the definition helps.** Integrating the first variation by parts moves ∂\_μ off δφ with zero boundary terms, turning the global variational condition into a pointwise PDE (our own). Choosing a Lorentz-scalar ℒ guarantees relativistic covariance of the PDE by construction (our own).

**Wikipedia:** [Lagrangian (field theory)](https://en.wikipedia.org/wiki/Lagrangian_%28field_theory%29). It says: “Lagrangian field theory is a formalism in classical field theory. It is the field-theoretic analogue of Lagrangian mechanics.”

**Sources:**

- Herbert Goldstein, Classical Mechanics (1950)
- M. E. Peskin and D. V. Schroeder, An Introduction to Quantum Field Theory (1995)

### Product of exponentials maps serial robot chains without link frames

**Remember:** Specifying each joint by one zero-pose screw twist ξ<sub>i</sub> ∈ se(3) gives kinematics g(θ) = ∏ exp(ξ<sub>i</sub> θ<sub>i</sub>) g(0).

*Makes the theorem clean to state or prove.* Rank \#7751. MSC 70B15 (Kinematics of mechanisms and robots), 70B10, 53Z30. arXiv cs.RO, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** In the product of exponentials (POE) formulation, each revolute or prismatic joint is specified by its constant spatial twist ξ<sub>i</sub> ∈ se(3) at a reference pose g(0) ∈ SE(3), and forward kinematics is g(θ) = exp(ξ<sub>1</sub> θ<sub>1</sub>) ⋯ exp(ξ<sub>n</sub> θ<sub>n</sub>) g(0).

**Problem.** Forward kinematics and spatial Jacobians of arbitrary serial chains are computed uniformly using only two reference frames (base and tool), avoiding intermediate link-frame conventions and DH parallel-axis discontinuities.

**How the definition helps.** By Chasles' theorem, every 1-DOF joint motion is a 1-parameter subgroup exp(ξ<sub>i</sub> θ<sub>i</sub>) of SE(3), so composing joints multiplies their exponentials directly in the base frame (our own). Differentiating the product produces the spatial Jacobian columns by adjoint transport Ad<sub>∏ exp</sub> ξ<sub>i</sub> (our own).

**Wikipedia:** [Product of exponentials formula](https://en.wikipedia.org/wiki/Product_of_exponentials_formula). It says: “The product of exponentials (POE) method is a robotics convention for mapping the links of a spatial kinematic chain. the former method has a number of advantages: uniform treatment of prismatic and revolute joints, definition of only two reference frames, and an easy geometric interpretation from the use of screw axes for each joint.”

**Sources:**

- R. W. Brockett, Robotic Manipulators and the Product of Exponentials Formula (1984)
- R. M. Murray, Z. Li, and S. S. Sastry, A Mathematical Introduction to Robotic Manipulation (1994)

### Infinitesimal rigidity linearizes truss stability into a kernel test

**Remember:** Linearizing bar lengths gives the rigidity matrix R whose kernel is flexes and whose transpose cokernel is self-stresses.

*Makes the theorem clean to state or prove.* Rank \#6885. MSC 70C20 (Statics), 52C25. arXiv math.MG, math.CO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A bar-and-joint framework (G, p) in ℝ<sup>d</sup> is infinitesimally rigid if every velocity assignment v satisfying (p<sub>i</sub> − p<sub>j</sub>)·(v<sub>i</sub> − v<sub>j</sub>) = 0 for all edges ij is an infinitesimal rigid motion; the linear map R(p) encoding these equations is the rigidity matrix.

**Problem.** Infinitesimal rigidity implies finite rigidity, and the rank-nullity identity on R(p)ᵀ yields the Maxwell–Calladine index theorem relating kinematic mechanisms m and static self-stresses s: m − s = d\|V\| − d(d+1)/2 − \|E\|.

**How the definition helps.** Differentiating \|p<sub>i</sub> − p<sub>j</sub>\|² = const replaces nonlinear quadratic distance constraints by the linear system R(p)v = 0, while equilibrium of bar tensions ω is R(p)ᵀ ω = 0 (our own). Because R and Rᵀ share the same rank, static self-stresses and infinitesimal flexes are exact linear duals (our own).

**Wikipedia:** [Structural rigidity](https://en.wikipedia.org/wiki/Structural_rigidity). It says: “Infinitesimal rigidity means that the structure will not flex by even an amount that is too small to be detected even in theory. (Technically, that means certain differential equations have no nonzero solutions.)”

**Sources:**

- C. R. Calladine, Buckminster Fuller's 'Tensegrity' Structures and Clerk Maxwell's Rules for the Construction of Stiff Frames (1978)

### Euler–Arnold geodesic equations lift rigid-body rotation to any Lie group

**Remember:** Defining a one-sided invariant kinetic metric on any Lie group G turns both nD rigid bodies and Euler fluids into geodesics.

*Makes the theorem clean to state or prove.* Rank \#1992. MSC 70E45 (Higher-dimensional generalizations in rigid body dynamics), 70G65. arXiv math.DG, math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Euler–Arnold equation describes geodesic flow on a finite- or infinite-dimensional Lie group G equipped with a one-sided invariant Riemannian metric determined by an inertia operator A: g → g\*, taking the Lie-algebra form d(Aω)/dt = ± ad\*\_ω (Aω).

**Problem.** Rigid-body rotation in SO(3), n-dimensional Manakov tops in SO(n), and incompressible inviscid fluid flow in SDiff(M) all obey the single universal Euler–Arnold equation and share Arnold's sectional-curvature stability theory.

**How the definition helps.** Left- or right-invariance of the kinetic energy metric pulls the geodesic equation from TG down to the single Lie algebra g via trivialization (our own). Thus one geometric framework transfers rigid-body Casimirs, Lax pairs, and stability methods directly to higher dimensions and PDEs (our own).

**Wikipedia:** [Euler–Arnold equation](https://en.wikipedia.org/wiki/Euler%E2%80%93Arnold_equation). It says: “In mathematical physics and differential geometry, the Euler–Arnold equations are a class of partial differential equations (PDEs) that describe the geodesic flow on infinite-dimensional Lie groups equipped with right-invariant metrics. These equations generalize classical mechanical systems, such as rigid body motion and ideal fluid flow (Euler equation), by interpreting their evolution as geodesic flow on a group of transformations.”

**Sources:**

- V. I. Arnold, Sur la géométrie différentielle des groupes de Lie de dimension infinie (1966)
- V. I. Arnold and B. A. Khesin, Topological Methods in Hydrodynamics (1998)

### The Kovalevskaya inertia ratio yields a fourth quartic rigid-body integral

**Remember:** Demanding meromorphic complex-time solutions selects I<sub>1</sub> = I<sub>2</sub> = 2I<sub>3</sub> and reveals Kovalevskaya's quartic integral.

*True by definition.* Rank \#3649. MSC 70E40 (Integrable cases of motion in rigid body dynamics), 70H06, 37J35. arXiv nlin.SI, math-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The Kovalevskaya top is a heavy rigid body with a fixed point satisfying I<sub>1</sub> = I<sub>2</sub> = 2I<sub>3</sub> whose center of mass lies in the equatorial plane perpendicular to the symmetry axis.

**Problem.** Along with the Euler and Lagrange tops, the Kovalevskaya top is the only non-trivial integrable heavy rigid body with an algebraic fourth integral, K = \| (ω<sub>1</sub> + i ω<sub>2</sub>)² − c(γ<sub>1</sub> + i γ<sub>2</sub>) \|², and solves via genus-2 hyperelliptic functions.

**How the definition helps.** Demanding that solutions have only movable poles in complex time (the Painlevé test) singles out the exact 2:2:1 inertia ratio (our own). Combining the complexified Euler–Poisson variables then produces a pure phase factor whose squared modulus K is conserved automatically (our own).

**Wikipedia:** [Lagrange, Euler, and Kovalevskaya tops](https://en.wikipedia.org/wiki/Lagrange%2C_Euler%2C_and_Kovalevskaya_tops). It says: “The Kovalevskaya top is a special symmetric top with a unique ratio of the moments of inertia which satisfy the relation I1=I2=2I3, That is, two moments of inertia are equal, the third is half as large, and the center of gravity is located in the plane perpendicular to the symmetry axis”

**Sources:**

- S. Kowalevski, Sur le problème de la rotation d'un corps solide autour d'un point fixe, Acta Math. (1889)

### Feedback linearization cancels robot nonlinearities into linear error dynamics

**Remember:** Choosing torque τ = M(q)v + C(q, q̇)q̇ + g(q) cancels nonlinear dynamics identically, leaving q̈ = v linear.

*True by definition.* Rank \#6109. MSC 70E60 (Robot dynamics and control of rigid bodies), 93B18. arXiv cs.RO, math.OC. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Feedback linearization (computed-torque control for manipulators) chooses a state-dependent control input u = α(x) + β(x)v and coordinate map z = Φ(x) so that the closed-loop nonlinear dynamics becomes an exact linear controllable system.

**Problem.** For any fully actuated rigid-body manipulator, setting τ = M(q)(q̈<sub>d</sub> − K<sub>v</sub> ė − K<sub>p</sub> e) + C(q, q̇)q̇ + g(q) makes the tracking error e = q − q<sub>d</sub> obey the decoupled linear oscillator equation ë + K<sub>v</sub> ė + K<sub>p</sub> e = 0 globally.

**How the definition helps.** Because M(q) is symmetric positive definite everywhere, it is globally invertible, so compensating C q̇ + g and premultiplying by M(q) cancels every nonlinear inertia, Coriolis, and gravity term identically (our own). Linear pole placement then guarantees exponential trajectory tracking (our own).

**Wikipedia:** [Feedback linearization](https://en.wikipedia.org/wiki/Feedback_linearization). It says: “The approach involves transforming a nonlinear control system into an equivalent linear control system through a change of variables and a suitable control input. In particular, one seeks a change of coordinates z=Φ(x) and control input u=a(x)+b(x)v, so that the dynamics of x(t) in the coordinates z(t) take the form of a linear, controllable control system”

**Sources:**

- A. Isidori, Nonlinear Control Systems (1995)

### Inertia metrics make free rotation geodesic on SO(3)

**Remember:** The left-invariant metric ω·Iω on SO(3) makes free rotational energy half squared speed, so spins are geodesics.

*Makes the theorem clean to state or prove.* Rank \#6926. MSC 70E15 (Free motion of a rigid body), 70G45. arXiv physics.class-ph, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The inertia metric of a rigid body is a metric on its orientation space SO(3), for positive definite inertia I about the center of mass. It gives squared length ω·Iω to each velocity of the orientation, where ω is the angular velocity in body coordinates.

**Problem.** Without external torque about the center of mass, the orientation follows a geodesic of the inertia metric in physical time. A geodesic here is a path stationary for the integral of squared speed with fixed endpoints.

**How the definition helps.** The metric makes the free rigid-body Lagrangian equal to half the squared speed (our own). So the stationary-action principle, which gives the physical motion, is the geodesic condition in physical time (our own).

**nLab:** [Hamiltonian dynamics on Lie groups](https://ncatlab.org/nlab/show/Hamiltonian+dynamics+on+Lie+groups). It says: “The left invariant metric ⟨−, −⟩ is the moment of inertia of the body.”

**Sources:**

- [Vladimir Arnold, Sur la géométrie différentielle des groupes de Lie de dimension infinie et ses applications à l’hydrodynamique des fluides parfaits (1966)](https://www.numdam.org/item/AIF_1966__16_1_319_0/)

### Added-mass inertia tensors turn fluid-immersed bodies into Kirchhoff equations

**Remember:** Folding irrotational fluid kinetic energy into a 6×6 added-mass tensor puts body-in-fluid motion onto Lie–Poisson e(3)\*.

*Makes the theorem clean to state or prove.* Rank \#7787. MSC 70E40 (Integrable cases of motion in rigid body dynamics), 70E15, 76B99. arXiv math-ph, physics.flu-dyn. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Kirchhoff equations govern a rigid body moving in an unbounded incompressible irrotational inviscid fluid by combining body and fluid kinetic energy into a single quadratic form T(ω, v) on se(3), whose dual momenta obey d(∂T/∂ω)/dt = ∂T/∂ω × ω + ∂T/∂v × v and d(∂T/∂v)/dt = ∂T/∂v × ω.

**Problem.** Fluid-solid interaction eliminates the infinite-dimensional fluid velocity field completely, yielding a 6-dimensional Hamiltonian system on e(3)\* with two Casimir invariants \|P\|² and P · M and integrable Clebsch and Steklov cases.

**How the definition helps.** Because potential flow is uniquely determined linearly by the body's instantaneous velocity (ω, v), the fluid's kinetic energy is an exact quadratic form in (ω, v) alone (our own). Reducing the left-invariant Lagrangian T on SE(3) immediately produces the Kirchhoff Lie–Poisson equations (our own).

**Wikipedia:** [Kirchhoff equations](https://en.wikipedia.org/wiki/Kirchhoff_equations). It says: “In fluid dynamics, the Kirchhoff equations, named after Gustav Kirchhoff, describe the motion of a rigid body in an ideal fluid.”

**Sources:**

- G. Kirchhoff, Über die Bewegung eines Rotationskörpers in einer Flüssigkeit (1870)
- H. Lamb, Hydrodynamics (1932)

### The angular-momentum Casimir solves and destabilizes the Euler top

**Remember:** The Casimir \|L\|² traps body spin on spheres meeting the energy ellipsoid, proving integrability and axis stability.

*Makes the theorem clean to state or prove.* Rank \#8449. MSC 70E40 (Integrable cases of motion in rigid body dynamics), 70E50. arXiv math-ph, math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On the dual Lie algebra so(3)\* of body angular momenta L, the squared norm C(L) = \|L\|² is a Casimir invariant: it Poisson-commutes with every smooth function of L.

**Problem.** Torque-free rigid-body motion is integrable by quadrature, with stable spin about the largest and smallest principal axes and unstable spin about the intermediate axis (tennis racket theorem).

**How the definition helps.** Because C = \|L\|² and energy H = ½ L·I⁻¹L are both conserved, body-frame orbits are simply the intersection curves of a sphere and an ellipsoid (our own). Near the major and minor axes the curves are closed loops around the poles, while at the intermediate axis two separatrices cross as a saddle (our own).

**Wikipedia:** [Casimir element](https://en.wikipedia.org/wiki/Casimir_element), [Tennis racket theorem](https://en.wikipedia.org/wiki/Tennis_racket_theorem). It says: “A prototypical example is the squared angular momentum operator, which is a Casimir element of the three-dimensional rotation group. ... The Casimir element is named after Hendrik Casimir, who identified them in his description of rigid body dynamics in 1931.”

**Sources:**

- H. B. G. Casimir, Rotation of a Rigid Body in Quantum Mechanics (1931)
- Jerrold E. Marsden and Tudor S. Ratiu, Introduction to Mechanics and Symmetry (1994)

### Differential-algebraic constraints assemble multibody dynamics systematically

**Remember:** Keeping redundant body coordinates plus g(q) = 0 and multiplier forces Gᵀλ avoids hunting for global minimal coordinates.

*Makes the theorem clean to state or prove.* Rank \#8490. MSC 70E55 (Dynamics of multibody systems), 65L80. arXiv math.NA, cs.RO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The differential-algebraic equation (DAE) formulation of a multibody system keeps redundant coordinates q for all bodies and adjoins algebraic joint constraints g(q) = 0 together with constraint forces G(q)ᵀ λ to M(q)q̈ = Q(q, q̇) − G(q)ᵀ λ.

**Problem.** Closed-loop and general 3D multibody assemblies can be formulated automatically without solving nonlinear loop-closure constraints symbolically, yielding an index-3 DAE solvable by differentiating constraints twice.

**How the definition helps.** Avoiding elimination of redundant coordinates keeps the mass matrix block-diagonal and sparse while making every joint contribute a local algebraic equation (our own). Differentiating g(q) = 0 twice yields the linear KKT saddle-point system for (q̈, λ) directly (our own).

**Wikipedia:** [Differential-algebraic system of equations](https://en.wikipedia.org/wiki/Differential-algebraic_system_of_equations). It says: “In mathematics, a differential-algebraic system of equations (DAE) is a system of equations that either contains differential equations and algebraic equations, or is equivalent to such a system. technically the distinction between an implicit ODE system and a DAE system is that the Jacobian matrix ∂F(ẋ,x,t)/∂ẋ is a singular matrix for a DAE system.”

**Sources:**

- A. A. Shabana, Dynamics of Multibody Systems (2013)

### Passivity turns mechanical energy storage into a control Lyapunov function

**Remember:** Requiring energy rate dH/dt ≤ uᵀ y lets dissipative feedback u = −K y stabilize nonlinear robots without exact models.

*True by definition.* Rank \#9584. MSC 70E60 (Robot dynamics and control of rigid bodies), 93D20. arXiv cs.RO, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A mechanical control system with input torque u and output velocity y is passive if there exists a nonnegative storage function H (such as total mechanical energy) satisfying dH/dt ≤ uᵀ y along all trajectories.

**Problem.** Every fully actuated Euler–Lagrange robot is passive from torque to joint velocity (reflecting skew-symmetry of Ṁ − 2C), so simple PD-plus-gravity feedback stabilizes setpoints globally regardless of inertia uncertainty.

**How the definition helps.** Because d/dt(½q̇ᵀ M q̇) = q̇ᵀ(τ − g) with the Coriolis work term ½q̇ᵀ(Ṁ − 2C)q̇ vanishing identically, choosing damping feedback τ<sub>d</sub> = −K<sub>v</sub> q̇ makes dH/dt = −q̇ᵀ K<sub>v</sub> q̇ ≤ 0 directly (our own). LaSalle's invariance principle then proves global stability without canceling nonlinearities (our own).

**Wikipedia:** [Passivity (engineering)](https://en.wikipedia.org/wiki/Passivity_%28engineering%29). It says: “control systems engineers will use passivity to refer to thermodynamically passive ones, which consume, but do not produce, energy.”

**Sources:**

- R. Ortega, A. Loría, P. J. Nicklasson, and H. Sira-Ramírez, Passivity-Based Control of Euler–Lagrange Systems (1998)

### The Chaplygin sleigh exhibits volume contraction while conserving energy

**Remember:** A planar skate forbidding lateral slip conserves kinetic energy yet attracts orbits to straight motion, breaking Liouville.

*Rules out counterexamples.* Rank \#10446. MSC 70E18 (Motion of a rigid body in contact with a solid surface), 70F25. arXiv math.DS, math-ph. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Chaplygin sleigh is a rigid body sliding frictionlessly on a horizontal plane on a knife-edge blade that imposes the nonholonomic velocity constraint of zero lateral velocity at the contact point.

**Problem.** Although the Chaplygin sleigh conserves mechanical energy, its reduced flow is not Hamiltonian: phase-space volume contracts and almost every orbit converges asymptotically to straight-line motion with the blade trailing.

**How the definition helps.** The nonholonomic constraint is workless, preserving kinetic energy ½(m v² + (I + ma²) ω²), yet reduces the dynamics to v̇ = a ω² and ω̇ = −(ma/(I + ma²)) v ω whose divergence is nonzero (our own). Thus the sleigh is the canonical witness separating nonholonomic mechanics from Liouville volume preservation (our own).

**Wikipedia:** [Chaplygin sleigh](https://en.wikipedia.org/wiki/Chaplygin_sleigh). It says: “Because this constraint is nonholonomic, Liouville's theorem does not apply, and although energy is conserved, the motion is dissipative in the sense that phase-space volume is not conserved. The motion is attracted to an equilibrium, in which the sleigh moves without rotation, with the knife edge trailing the center of mass.”

**Sources:**

- S. A. Chaplygin, On the Theory of Motion of Nonholonomic Systems (1911)
- A. M. Bloch, Nonholonomic Mechanics and Control (2003)

### Udwadia–Kalaba pseudoinverse forces solve constrained accelerations explicitly

**Remember:** Projecting unconstrained acceleration onto A q̈ = b via Moore–Penrose pseudoinverse gives constrained q̈ without multipliers.

*True by definition.* Rank \#10474. MSC 70E55 (Dynamics of multibody systems), 70H30. arXiv physics.class-ph, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a mechanical system with mass matrix M and unconstrained acceleration a = M⁻¹Q subject to linear-in-acceleration constraints A(q, q̇, t) q̈ = b(q, q̇, t), the Udwadia–Kalaba equation defines the constraint force explicitly as Q<sub>c</sub> = M<sup>1/2</sup>(A M<sup>−1/2</sup>)⁺ (b − A a).

**Problem.** Every holonomic or nonholonomic ideal constraint linear in accelerations admits an explicit closed-form equation of motion without computing Lagrange multipliers or assuming independent constraints.

**How the definition helps.** By Gauss's principle of least constraint, the true acceleration minimizes (q̈ − a)ᵀ M (q̈ − a) subject to A q̈ = b (our own). Rescaling by M<sup>1/2</sup> turns this into a standard Euclidean minimum-norm problem whose unique solution is given directly by the Moore–Penrose pseudoinverse (our own).

**Wikipedia:** [Udwadia–Kalaba formulation](https://en.wikipedia.org/wiki/Udwadia%E2%80%93Kalaba_formulation). It says: “The approach is based on Gauss's principle of least constraint. The Udwadia–Kalaba method applies to both holonomic constraints and nonholonomic constraints, as long as they are linear with respect to the accelerations.”

**Sources:**

- F. E. Udwadia and R. E. Kalaba, A New Perspective on Constrained Motion, Proc. R. Soc. A (1992)

### Misaligned inertia and curvature axes drive rattleback spin reversal

**Remember:** Skewing principal inertia axes relative to hull curvature couples spin to pitching and rolling, destabilizing one spin sign.

*Makes the theorem clean to state or prove.* Rank \#12726. MSC 70E18 (Motion of a rigid body in contact with a solid surface). arXiv physics.class-ph, math.DS. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A rattleback (celt) is a smooth rigid semi-ellipsoid rolling on a horizontal plane whose horizontal principal axes of inertia are skewed at a nonzero angle relative to the principal axes of curvature at the contact point.

**Problem.** Spinning a rattleback in its non-preferred direction is linearly unstable: energy transfers into pitching and rolling oscillations and then back into spin of the opposite sense.

**How the definition helps.** The skew angle breaks chiral reflection symmetry in the linearized no-slip rolling equations, giving opposite signs to the growth rates of pitching and rolling modes under reversal ω → −ω (our own). Thus one spin direction is exponentially unstable to rocking while the other is stable (our own).

**Wikipedia:** [Rattleback](https://en.wikipedia.org/wiki/Rattleback). It says: “A rattleback is a semi-ellipsoidal top which will rotate on its axis in a preferred direction. If spun in the opposite direction, it becomes unstable, 'rattles' to a stop and reverses its spin to the preferred direction.”

**Sources:**

- G. T. Walker, On a Dynamical Top (1896)
- H. Bondi, The Rigid Body Dynamics of Unidirectional Spin (1986)

### The Vlasov mean-field density turns infinite-particle dynamics into a closed PDE

**Remember:** Replacing N particles by a phase-space density f(x, v, t) turns long-range N-body transport into one self-consistent PDE.

*Makes the theorem clean to state or prove.* Rank \#3683. MSC 70F45 (The dynamics of infinite particle systems), 35Q83, 82C21. arXiv math-ph, math.AP. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Vlasov equation governs the single-particle phase-space distribution f(x, v, t) of a collisionless infinite-particle system by Liouville transport ∂<sub>t</sub> f + v · ∇<sub>x</sub> f + F\[f\] · ∇<sub>v</sub> f = 0, where F\[f\] is the self-consistent mean force field generated by f.

**Problem.** As N → ∞ with weak O(1/N) long-range pairwise interactions, the empirical phase-space measure of Newtonian N-body dynamics converges to the solution of the Vlasov PDE, conserving every Casimir ∫ φ(f) dx dv.

**How the definition helps.** In the mean-field scaling, close binary encounters vanish while collective long-range forces become a smooth convolution F\[f\] = −∇V \* ρ<sub>f</sub> (our own). Because the Vlasov flow is a divergence-free Hamiltonian transport in 6D phase space, f is constant along characteristics (our own).

**Wikipedia:** [Vlasov equation](https://en.wikipedia.org/wiki/Vlasov_equation). It says: “In plasma physics, the Vlasov equation is a differential equation describing the time evolution of the distribution function of a collisionless plasma consisting of charged particles with long-range interactions, such as Coulomb interactions. In astrophysics, the Vlasov gas is used as a model for dark matter dynamics under Newtonian gravity”

**Sources:**

- W. Braun and K. Hepp, The Vlasov Dynamics and Its Fluctuations in the 1/N Limit (1977)

### Nonzero angular momentum regularizes three-body motion into Sundman's series

**Remember:** Requiring angular momentum L ≠ 0 forbids triple collisions, letting Sundman expand three-body orbits in convergent series.

*Rules out counterexamples.* Rank \#6963. MSC 70F07 (Three-body problems), 70F16. arXiv math.DS, math-ph. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Sundman's regularity condition restricts three-body initial data to nonzero total angular momentum L ≠ 0 and introduces a regularized time variable s with dt = r<sub>1</sub> r<sub>2</sub> r<sub>3</sub> ds that smooths binary collisions.

**Problem.** Every three-body trajectory with nonzero angular momentum avoids triple collisions and is represented for all real time by a globally convergent power series in a conformally mapped time variable.

**How the definition helps.** By Sundman's inequality İ² + L² ≤ 4 I T, total collapse (I → 0) is impossible when L ≠ 0, leaving only binary collisions (our own). Binary collisions have algebraic branch points of order t<sup>1/3</sup> that become analytic in regularized time, yielding a strip of analyticity mapped onto the unit disk (our own).

**Wikipedia:** [Three-body problem](https://en.wikipedia.org/wiki/Three-body_problem). It says: “However, in 1912 the Finnish mathematician Karl Fritiof Sundman proved that there exists an analytic solution to the three-body problem in the form of a Puiseux series, specifically a power series in terms of powers of t1/3. This series converges for all real t, except for initial conditions corresponding to zero angular momentum.”

**Sources:**

- K. F. Sundman, Mémoire sur le problème des trois corps, Acta Math. (1912)

### Kustaanheimo–Stiefel lifting regularizes 3D Kepler collisions into oscillators

**Remember:** Lifting 3D position to ℝ⁴ via the quadratic Hopf map with ds = dt/r turns 3D Kepler collisions into a linear 4D oscillator.

*Makes the theorem clean to state or prove.* Rank \#6999. MSC 70F16 (Collisions in celestial mechanics, regularization), 70F05. arXiv math.DS, astro-ph.EP. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Kustaanheimo–Stiefel (KS) transformation lifts 3D position x ∈ ℝ³ to spinor coordinates u ∈ ℝ⁴ via a quadratic bilinear map (the Hopf fibration) with r = \|u\|², combined with the Sundman time rescaling dt = r ds.

**Problem.** Under the KS transformation, the singular 3D Kepler problem becomes a regular, linear 4-dimensional harmonic oscillator u'' + (−E/2) u = 0 smooth right through r = 0 collisions.

**How the definition helps.** Because ℝ³ has no normed division algebra like ℂ in 2D Levi-Civita squaring, lifting to ℍ ≅ ℝ⁴ supplies the needed quadratic norm-multiplicative map while imposing one bilinear gauge condition (our own). Multiplying the energy equation by r = \|u\|² cancels the 1/r singularity completely (our own).

**Wikipedia:** [Kustaanheimo–Stiefel regularization](https://en.wikipedia.org/wiki/Kustaanheimo%E2%80%93Stiefel_regularization). It says: “In mathematical physics, the Kustaanheimo–Stiefel regularization is a method to transform the spatial Kepler problem into a spatial harmonic oscillator using the Kustaanheimo–Stiefel (regularization) map. Simply put, the idea is to increase the dimension to untangle singularities arising from collisions.”

**Sources:**

- P. Kustaanheimo and E. Stiefel, Perturbation Theory of Kepler Motion Based on Spinor Regularization (1965)

### Appell's acceleration energy yields nonholonomic equations without multipliers

**Remember:** Differentiating Gibbs–Appell energy S = ½∑ m<sub>i</sub> a<sub>i</sub>² with respect to quasi-accelerations gives ∂S/∂u̇<sub>r</sub> = Q<sub>r</sub> directly.

*True by definition.* Rank \#8529. MSC 70F25 (Nonholonomic systems related to the dynamics of a system of particles), 70H30. arXiv physics.class-ph, math-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Gibbs–Appell function (energy of acceleration) of a particle system is S = ½ ∑ m<sub>i</sub> \|a<sub>i</sub>\|², expressed in terms of independent generalized accelerations or nonholonomic quasi-accelerations u̇<sub>r</sub>.

**Problem.** For any holonomic or nonholonomic mechanical system with ideal constraints, the equations of motion take the compact multiplier-free form ∂S/∂u̇<sub>r</sub> = Q<sub>r</sub>, where Q<sub>r</sub> is the corresponding generalized force.

**How the definition helps.** Because particle accelerations depend linearly on quasi-accelerations via ∂a<sub>i</sub>/∂u̇<sub>r</sub> = ∂v<sub>i</sub>/∂u<sub>r</sub>, computing ∂S/∂u̇<sub>r</sub> = ∑ m<sub>i</sub> a<sub>i</sub> · (∂v<sub>i</sub>/∂u<sub>r</sub>) automatically projects Newton's law onto admissible motions (our own). Ideal constraint forces vanish identically without computing Lagrange multipliers (our own).

**Wikipedia:** [Appell's equation of motion](https://en.wikipedia.org/wiki/Appell%27s_equation_of_motion). It says: “In classical mechanics, Appell's equation of motion (a.k.a. the Gibbs–Appell equation of motion) is an alternative general formulation of classical mechanics described by Josiah Willard Gibbs in 1879 and Paul Émile Appell in 1900. The function S is defined as the mass-weighted sum of the particle accelerations squared”

**Sources:**

- P. Appell, Sur une forme générale des équations de la dynamique (1900)

### Moser coordinates turn Kepler orbits into great circles

**Remember:** Reading momentum p stereographically on Sⁿ maps negative-energy Kepler orbits to great circles through collision.

*Makes the theorem clean to state or prove.* Rank \#11184. MSC 70F16 (Collisions in celestial mechanics, regularization). arXiv physics.class-ph. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Moser coordinates for the Kepler Hamiltonian H = \|p\|²/2 − 1/\|q\| swap the roles of position and momentum. They read x = p as stereographic coordinates on the unit sphere and y = −q as a covector there. The new Hamiltonian K = \|y\|(1 + \|x\|²)/2 is the spherical length of that covector.

**Problem.** On the energy surface H = −1/2, Moser coordinates take Kepler orbits to unit covectors that trace great circles, up to a change of time. The great-circle flow continues through the pole that stereographic coordinates miss.

**How the definition helps.** The swap preserves the symplectic form, and K − 1 = \|q\|(H + 1/2) (our own). So on the level H = −1/2 the two Hamiltonian fields differ by the positive factor \|q\| (our own). The spherical length generates unit-speed great circles, which extend through the pole (our own).

**Wikipedia:** [Moser regularization](https://en.wikipedia.org/wiki/Moser_regularization). It says: “into a geodesic flow on the sphere using the Moser (regularization) map”

**Sources:**

- [Jürgen Moser, Regularization of Kepler’s problem and the averaging method on a manifold](https://doi.org/10.1002/cpa.3160230406)

### Levi-Civita squaring turns Kepler collisions into oscillators

**Remember:** Setting q = u² with clock dt = \|u\|² dτ cancels the 1/\|q\| singularity, turning planar Kepler paths into oscillators.

*Makes the theorem clean to state or prove.* Rank \#12083. MSC 70F16 (Collisions in celestial mechanics, regularization), 70F05. arXiv math.DS, physics.class-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Levi-Civita transformation writes the complex position q of planar Kepler motion as a square, q = u², with new momentum v = 2·conj(u)p. It also slows the clock near collision by dt/dτ = \|u\|². At fixed energy E, the new Hamiltonian is K = \|u\|²(H − E), with H = \|p\|²/2 − k/\|q\| and k &gt; 0.

**Problem.** Under the Levi-Civita transformation, the planar Kepler problem at negative energy becomes a harmonic oscillator. The oscillator trajectory extends smoothly through the collision point u = 0.

**How the definition helps.** Squaring and the clock change cancel both singular terms, leaving K = \|v\|²/8 − E\|u\|² − k (our own). For E &lt; 0 this is a harmonic oscillator, smooth even at u = 0 (our own). The remaining check is the momentum change and the clock relation on K = 0 (our own).

**Wikipedia:** [Levi-Civita regularization](https://en.wikipedia.org/wiki/Levi-Civita_regularization). It says: “is a method to transform the perturbed planar Kepler problem into a perturbed harmonic oscillator”

**Sources:**

- [Tullio Levi-Civita, Sur la régularisation du problème des trois corps (1920)](https://doi.org/10.1007/BF02404404)

### Horizontal symmetries conserve nonholonomic momentum

**Remember:** Requiring a symmetry direction to lie in the allowed velocity subspace kills reaction work and conserves momentum.

*Rules out counterexamples.* Rank \#13386. MSC 70F25 (Nonholonomic systems related to the dynamics of a system of particles), 70H33. arXiv physics.class-ph, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A symmetry is a smooth one-parameter group acting on configuration space that preserves the Lagrangian. Its direction at a position is the velocity of the group orbit there at parameter zero. The symmetry is horizontal if its direction at each position is an allowed velocity.

**Problem.** Suppose the allowed velocities form a vector space at each position and constraint forces do no work along those directions. For a horizontal symmetry, momentum evaluated on its direction stays constant.

**How the definition helps.** Since the symmetry direction is allowed, the constraint force does no work along it and adds nothing to the rate of change of the symmetry’s momentum (our own). Invariance of the Lagrangian removes the remaining term (our own). For a rolling disk, sideways translations are not allowed, and its linear momentum changes when its heading turns (our own).

**Paper or page:** [Affine generalizations of the nonholonomic problem of a convex body rolling without slipping on the plane](https://arxiv.org/abs/2409.08072v1). It says: “ξ is a horizontal symmetry), then Jξ\|𝒟 is a first integral of the nonholonomic system (L, Q, 𝒟).”

**Sources:**

- [Affine generalizations of the nonholonomic problem of a convex body rolling without slipping on the plane](https://arxiv.org/abs/2409.08072v1)

### Closed nondegenerate two-forms make symplectic manifolds locally canonical

**Remember:** Requiring ω to be closed (dω = 0) and nondegenerate guarantees unique Hamiltonian flows and local Darboux coordinates.

*True by definition.* Rank \#1068. MSC 70G45 (Differential geometric methods (tensors, connections, symplectic, Poisson, contact, Riemannian, nonholonomic, etc.) for problems in mechanics), 53D05. arXiv math.SG, math-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A symplectic manifold (M, ω) is a smooth even-dimensional manifold equipped with a differential 2-form ω that is closed (dω = 0) and nondegenerate at every point.

**Problem.** Every smooth Hamiltonian H on (M, ω) generates a unique flow preserving ω, and by Darboux's theorem every point has local canonical coordinates in which ω = ∑ dp<sub>i</sub> ∧ dq<sub>i</sub> with no local curvature invariants.

**How the definition helps.** Nondegeneracy makes ι<sub>X<sub>H</sub></sub> ω = dH uniquely invertible for the Hamiltonian vector field X<sub>H</sub>, while dω = 0 makes Cartan's magic formula give L<sub>X<sub>H</sub></sub> ω = d(dH) = 0 in one line (our own). Moser's deformation trick then uses dω = 0 to flatten ω locally into Darboux form (our own).

**Wikipedia:** [Symplectic manifold](https://en.wikipedia.org/wiki/Symplectic_manifold). It says: “In differential geometry, a symplectic manifold is a smooth manifold, M, equipped with a closed nondegenerate differential 2-form, ω, called the symplectic form. By Darboux's theorem, all symplectic manifolds of the same dimension are locally symplectomorphic.”

**Sources:**

- D. McDuff and D. Salamon, Introduction to Symplectic Topology (2017)

### Momentum maps package all symmetry charges into one map

**Remember:** Packaging every symmetry generator's charge into μ: M → g\* makes Noether conservation read μ(Φ<sub>t</sub>) = const.

*True by definition.* Rank \#1273. MSC 70G65 (Symmetries, Lie group and Lie algebra methods for problems in mechanics), 70H33. arXiv math.SG, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a Hamiltonian Lie group action of G on a symplectic manifold (M, ω), a momentum map μ: M → g\* assigns each Lie algebra generator ξ the Hamiltonian ⟨μ, ξ⟩ of its infinitesimal action.

**Problem.** If a Hamiltonian H is G-invariant, the entire vector-valued momentum map μ is conserved along the flow of H.

**How the definition helps.** By definition d⟨μ, ξ⟩ = ι<sub>ξ<sub>M</sub></sub>ω, so differentiating ⟨μ, ξ⟩ along X<sub>H</sub> gives ω(ξ<sub>M</sub>, X<sub>H</sub>) = −dH(ξ<sub>M</sub>) = 0 by G-invariance of H (our own). Equivariance further ensures momentum levels are preserved by the group action, enabling symplectic reduction (our own).

**Wikipedia:** [Momentum map](https://en.wikipedia.org/wiki/Momentum_map). It says: “the momentum map (or, by false etymology, moment map) is a tool associated with a Hamiltonian action of a Lie group on a symplectic manifold, used to construct conserved quantities for the action.”

**Sources:**

- Jean-Marie Souriau, Structure des systèmes dynamiques (1970)
- Jerrold E. Marsden and Alan Weinstein, Reduction of symplectic manifolds with symmetry, Reports on Mathematical Physics 5 (1974) 121–130

### Marsden–Weinstein quotients drop symmetry dimensions symplectically

**Remember:** Quotienting regular level μ⁻¹(0) by a free proper G-action mods out the kernel of ω, giving a symplectic quotient.

*True by definition.* Rank \#2493. MSC 70G65 (Symmetries, Lie group and Lie algebra methods for problems in mechanics), 70H33. arXiv math.SG, math-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given an equivariant momentum map μ: M → g\* with G acting freely and properly on μ⁻¹(0), the Marsden–Weinstein symplectic quotient is the orbit space M // G = μ⁻¹(0)/G.

**Problem.** The quotient μ⁻¹(0)/G is a smooth symplectic manifold of dimension dim M − 2 dim G carrying the reduced flow of any G-invariant Hamiltonian.

**How the definition helps.** On μ⁻¹(0), the kernel of the restricted two-form ω is precisely the tangent space to the G-orbits (our own). Quotienting by G mods out that exact kernel, so ω descends to a unique closed nondegenerate two-form on the smaller phase space (our own).

**Wikipedia:** [Momentum map](https://en.wikipedia.org/wiki/Momentum_map). It says: “The quotient inherits a symplectic form from M; that is, there is a unique symplectic form on the quotient whose pullback to μ⁻¹(0) equals the restriction of ω to μ⁻¹(0).”

**Sources:**

- Jerrold E. Marsden and Alan Weinstein, Reduction of symplectic manifolds with symmetry, Reports on Mathematical Physics 5 (1974) 121–130

### Poisson manifolds foliate degenerate phase spaces into symplectic leaves

**Remember:** Dropping nondegeneracy while keeping a Lie–Leibniz bracket {f, g} slices any reduced phase space into symplectic leaves.

*Makes the theorem clean to state or prove.* Rank \#2518. MSC 70G45 (Differential geometric methods (tensors, connections, symplectic, Poisson, contact, Riemannian, nonholonomic, etc.) for problems in mechanics), 53D17, 37J37. arXiv math.SG, math-ph. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A Poisson manifold is a smooth manifold M equipped with a skew-symmetric bilinear bracket {·, ·} on C<sup>∞</sup>(M) satisfying the Jacobi identity and the Leibniz derivation rule in each argument.

**Problem.** Every Poisson manifold decomposes canonically into immersed symplectic leaves on which all Hamiltonian flows stay tangent, unifying odd-dimensional reduced rigid-body spaces with symplectic phase spaces.

**How the definition helps.** Relaxing nondegeneracy allows nontrivial Casimir functions that bracket to zero with everything, yet the Jacobi identity ensures Hamiltonian vector fields form an integrable distribution by Weinstein's splitting theorem (our own). Its integral manifolds inherit exact nondegenerate symplectic forms (our own).

**Wikipedia:** [Poisson manifold](https://en.wikipedia.org/wiki/Poisson_manifold). It says: “A Poisson structure (or Poisson bracket) on a smooth manifold M is a function {⋅,⋅}: C∞(M)×C∞(M)→C∞(M) on the vector space C∞(M) of smooth functions on M, making it into a Lie algebra subject to a Leibniz rule. A Poisson manifold foliates. Each leaf of the foliation has a symplectic structure.”

**Sources:**

- A. Weinstein, The Local Structure of Poisson Manifolds, J. Diff. Geom. (1983)

### Morse indices tie configuration topology to mechanical equilibrium counts

**Remember:** Counting negative eigenvalues of a nondegenerate potential's Hessian bounds equilibrium counts by the Betti numbers of Q.

*Makes the theorem clean to state or prove.* Rank \#3112. MSC 70G40 (Topological and differential topological methods for problems in mechanics), 58E05. arXiv math.GT, math-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A smooth potential energy V on a compact configuration manifold Q is a Morse function if every critical point has a nondegenerate Hessian; its Morse index is the number of negative eigenvalues (unstable directions) of that Hessian.

**Problem.** Any Morse potential on a compact configuration manifold Q has at least b<sub>k</sub>(Q) equilibria of instability index k, and the alternating sum of equilibria equals the Euler characteristic χ(Q).

**How the definition helps.** As energy c crosses a nondegenerate critical value of index k, the sublevel set {V ≤ c} changes homotopy type by attaching a k-dimensional handle (our own). Building Q out of these handles forces the Morse inequalities relating critical points to Betti numbers directly (our own).

**Wikipedia:** [Morse theory](https://en.wikipedia.org/wiki/Morse_theory). It says: “According to the basic insights of Marston Morse, a typical differentiable function on a manifold will reflect the topology quite directly. Morse originally applied his theory to geodesics (critical points of the energy functional on the space of paths).”

**Sources:**

- J. Milnor, Morse Theory (1963)

### Lie–Poisson brackets on g\* make reduced Euler equations Hamiltonian

**Remember:** Lifting a Lie algebra bracket via {f, g}(μ) = ⟨μ, \[df, dg\]⟩ turns body-frame Euler equations into pure Poisson flows.

*True by definition.* Rank \#3147. MSC 70G65 (Symmetries, Lie group and Lie algebra methods for problems in mechanics), 70G45. arXiv math.SG, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** On the dual g\* of any Lie algebra (g, \[·, ·\]), the Lie–Poisson bracket of smooth functions f, g is {f, g}(μ) = ±⟨μ, \[d\_μ f, d\_μ g\]⟩, where differentials d\_μ f are identified with elements of g.

**Problem.** Reducing any left-invariant Hamiltonian on T\*G to g\* yields the Lie–Poisson equation μ̇ = {μ, h} = ±ad\*<sub>dh/dμ</sub> μ, immediately recovering Euler's rigid-body equations on so(3)\* and Kirchhoff's equations on e(3)\*.

**How the definition helps.** Evaluating the canonical Poisson bracket of T\*G on left-invariant functions depends only on their restriction to the fiber g\* at the identity, inheriting antisymmetry and Jacobi directly from \[·, ·\] (our own). The Casimir invariants of this bracket automatically carve out the coadjoint orbits (our own).

**Wikipedia:** [Poisson manifold](https://en.wikipedia.org/wiki/Poisson_manifold). It says: “The class of vector spaces with linear Poisson structures coincides actually with that of (dual of) Lie algebras. Indeed, the dual g\* of any finite-dimensional Lie algebra (g,\[⋅,⋅\]) carries a linear Poisson bracket, known in the literature under the names of Lie-Poisson, Kirillov-Poisson or KKS (Kostant-Kirillov-Souriau) structure”

**Sources:**

- J. E. Marsden and T. S. Ratiu, Introduction to Mechanics and Symmetry (1999)

### Tautological one-forms give every cotangent bundle a symplectic form

**Remember:** Defining θ<sub>p</sub>(v) = p(dπ(v)) intrinsically on T\*Q gives the canonical symplectic form ω = −dθ without coordinates.

*True by definition.* Rank \#3715. MSC 70G10 (Generalized coordinates; event, impulse-energy, configuration, state, or phase space for problems in mechanics), 70G45. arXiv math.SG, math-ph. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** On the cotangent bundle π: T\*Q → Q of a configuration manifold Q, the tautological (Liouville) one-form θ evaluates a tangent vector v at covector p by θ<sub>p</sub>(v) = p(dπ(v)), reading ∑ p<sub>i</sub> dq<sub>i</sub> in coordinates.

**Problem.** Every mechanical configuration manifold Q carries a canonical, coordinate-independent symplectic two-form ω = −dθ on its phase space T\*Q.

**How the definition helps.** Because θ is built solely from the bundle projection π and covector pairing, it needs no coordinates or metric (our own). Taking its exterior derivative yields a closed two-form −dθ = ∑ dq<sub>i</sub> ∧ dp<sub>i</sub> that is visibly nondegenerate in every chart (our own).

**Wikipedia:** [Tautological one-form](https://en.wikipedia.org/wiki/Tautological_one-form). It says: “the tautological one-form is a special 1-form defined on the cotangent bundle T\*Q of a manifold Q. ... The exterior derivative of this form defines a symplectic form, giving T\*Q the structure of a symplectic manifold.”

**Sources:**

- Ralph Abraham and Jerrold E. Marsden, Foundations of Mechanics (1978)
- V. I. Arnold, Mathematical Methods of Classical Mechanics (1978)

### Lyapunov exponents measure chaotic trajectory divergence intrinsically

**Remember:** Taking lim (1/t) ln(\|δz(t)\|/\|δz(0)\|) gives coordinate-invariant growth rates that pair as ±λ in Hamiltonian flows.

*True by definition.* Rank \#3747. MSC 70G60 (Dynamical systems methods for problems in mechanics), 37D25. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A Lyapunov characteristic exponent along a trajectory is the asymptotic exponential rate λ = lim<sub>t→∞</sub> (1/t) ln(\|δz(t)\|/\|δz(0)\|) at which an infinitesimal perturbation δz(t) grows or shrinks under the linearized flow.

**Problem.** On compact invariant sets, Lyapunov exponents are independent of coordinates and metric choice; in Hamiltonian systems they come in opposite pairs ±λ, and a positive maximal exponent diagnoses exponential sensitivity to initial conditions.

**How the definition helps.** Dividing the logarithm by t washes out any bounded distortion from smooth coordinate changes, making λ a true dynamical invariant (our own). Because symplectic linear maps satisfy Mᵀ J M = J, the singular values of the Jacobian occur in reciprocal pairs, forcing exponents into ±λ pairs (our own).

**Wikipedia:** [Lyapunov exponent](https://en.wikipedia.org/wiki/Lyapunov_exponent). It says: “In mathematics, the Lyapunov exponent or Lyapunov characteristic exponent of a dynamical system is a quantity that characterizes the exponential rate of separation of infinitesimally close trajectories.”

**Sources:**

- V. I. Oseledec, A Multiplicative Ergodic Theorem (1968)

### Lagrangian submanifolds unify canonical graphs, wavefronts, and tori

**Remember:** Defining maximal half-dimensional submanifolds where ω vanishes turns symplectomorphisms and HJ solutions into one object.

*True by definition.* Rank \#5094. MSC 70G45 (Differential geometric methods (tensors, connections, symplectic, Poisson, contact, Riemannian, nonholonomic, etc.) for problems in mechanics), 53D12. arXiv math.SG, math-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A submanifold L of a 2n-dimensional symplectic manifold (M, ω) is a Lagrangian submanifold if ω restricts to zero on L and dim L = n (the maximal possible isotropic dimension).

**Problem.** A diffeomorphism φ: M<sub>1</sub> → M<sub>2</sub> is symplectic if and only if its graph is Lagrangian in (M<sub>1</sub> × M<sub>2</sub>, ω<sub>1</sub> ⊖ ω<sub>2</sub>), a 1-form α on Q is closed iff its graph is Lagrangian in T\*Q, and regular Liouville tori are Lagrangian.

**How the definition helps.** Pulling back ω<sub>1</sub> ⊖ ω<sub>2</sub> to the graph of φ gives ω<sub>1</sub> − φ\*ω<sub>2</sub>, which vanishes identically iff φ is symplectic; similarly, pulling back d(p dq) to the graph of α gives dα = 0 (our own). Half-dimensionality prevents over- or under-constraining the equations (our own).

**Wikipedia:** [Symplectic manifold](https://en.wikipedia.org/wiki/Symplectic_manifold). It says: “Lagrangian iff it is both isotropic and coisotropic, i.e. ω\|N=0 and dim N = 1/2 dim M. By the nondegeneracy of ω, Lagrangian submanifolds are the maximal isotropic submanifolds and minimal coisotropic submanifolds.”

**Sources:**

- A. Weinstein, Symplectic Manifolds and Their Lagrangian Submanifolds (1971)

### Mountain pass minimax values construct unstable saddle orbits directly

**Remember:** Taking inf over paths linking two wells of max action captures a non-minimizing saddle orbit at the lowest pass.

*Makes the theorem clean to state or prove.* Rank \#5127. MSC 70G75 (Variational methods for problems in mechanics), 58E05. arXiv math.AP, math.DS. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a C¹ functional S separated between two low points u<sub>0</sub>, u<sub>1</sub> by a higher barrier, the mountain pass level is the minimax value c = inf<sub>γ</sub> max<sub>t ∈ \[0,1\]</sub> S(γ(t)) over all continuous paths γ joining u<sub>0</sub> to u<sub>1</sub>.

**Problem.** Whenever S satisfies the Palais–Smale condition and the mountain-pass geometry, c is a critical value attained at an unstable saddle solution (such as a nontrivial periodic orbit of a Hamiltonian system).

**How the definition helps.** If c were not a critical value, the negative-gradient deformation lemma would push the entire optimal path strictly below level c without moving its endpoints, contradicting the definition of the infimum (our own). This yields periodic orbits even when the Hamiltonian action is unbounded from below (our own).

**Wikipedia:** [Mountain pass theorem](https://en.wikipedia.org/wiki/Mountain_pass_theorem). It says: “The mountain pass theorem is an existence theorem from the calculus of variations, originally due to Antonio Ambrosetti and Paul Rabinowitz. Given certain conditions on a function, the theorem demonstrates the existence of a saddle point.”

**Sources:**

- A. Ambrosetti and P. H. Rabinowitz, Dual Variational Methods in Critical Point Theory (1973)

### The Maslov index counts Lagrangian crossings along Hamiltonian loops

**Remember:** Counting signed crossings of moving Lagrangian planes with the vertical fiber fixes caustic phase shifts and orbit indices.

*True by definition.* Rank \#6144. MSC 70G40 (Topological and differential topological methods for problems in mechanics), 53D12. arXiv math.SG, math-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Maslov index assigns a homotopy-invariant integer to any path or loop of Lagrangian subspaces in a symplectic vector space by counting signed intersections with the singular Maslov cycle of subspaces non-transverse to a reference Lagrangian.

**Problem.** The Maslov index supplies the exact half-integer shift μ/4 in Einstein–Brillouin–Keller (EBK) semiclassical quantization on invariant tori and coincides with the Morse conjugate-point index for mechanical extremals.

**How the definition helps.** Because the fundamental group of the Lagrangian Grassmannian Λ(n) is ℤ, every loop of tangent Lagrangian planes has an intrinsic winding number computed by counting caustic crossings (our own). Each caustic crossing adds a quarter-wavelength phase jump that the Maslov index records topologically (our own).

**Wikipedia:** [Maslov index](https://en.wikipedia.org/wiki/Maslov_index). It says: “Maslov index is an integer-valued invariant in symplectic geometry, microlocal analysis, and semiclassical analysis. It is associated most classically with a loop or path of Lagrangian subspaces in a symplectic vector space, and measures how that path meets a distinguished singular hypersurface known as the Maslov cycle.”

**Sources:**

- V. I. Arnold, Characteristic Class Entering in Quantization Conditions (1967)

### Ehresmann connections split symmetric motion into shape and geometric phase

**Remember:** Defining horizontal vectors orthogonal to symmetry orbits splits motion into shape change plus holonomy rotation.

*Makes the theorem clean to state or prove.* Rank \#7820. MSC 70G45 (Differential geometric methods (tensors, connections, symplectic, Poisson, contact, Riemannian, nonholonomic, etc.) for problems in mechanics), 70G65. arXiv math.DG, math-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An Ehresmann (principal) connection on a symmetric configuration bundle Q → Q/G splits every tangent space TQ into vertical symmetry directions and a G-equivariant horizontal complement (in mechanics, the zero-angular-momentum locked-inertia subspace).

**Problem.** A deformable body with zero total angular momentum (such as a falling cat) achieves net spatial rotation around a closed cycle of internal shapes given purely by the holonomy of the mechanical connection.

**How the definition helps.** Because zero angular momentum defines a G-invariant horizontal distribution inside TQ, lifting a closed loop in shape space Q/G back to Q uniquely determines the body's orientation trajectory (our own). Nonzero curvature of the connection produces a purely geometric net rotation independent of speed (our own).

**Wikipedia:** [Ehresmann connection](https://en.wikipedia.org/wiki/Ehresmann_connection). It says: “In differential geometry, an Ehresmann connection (after the French mathematician Charles Ehresmann who first formalized this concept) is a version of the notion of a connection, which makes sense on any smooth fiber bundle. Another important special case of Ehresmann connections are principal connections on principal bundles, which are required to be equivariant in the principal Lie group action.”

**Sources:**

- R. Montgomery, Gauge Theory of the Falling Cat (1993)
- J. E. Marsden, Lectures on Mechanics (1992)

### Jet bundles formulate time-dependent Lagrangians and variations intrinsically

**Remember:** Defining 1-jets as tangent equivalence classes of paths makes time-dependent Lagrangians coordinate-free geometric forms.

*Makes the theorem clean to state or prove.* Rank \#8560. MSC 70G10 (Generalized coordinates; event, impulse-energy, configuration, state, or phase space for problems in mechanics), 58A20. arXiv math.DG, math-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a configuration bundle π: E → ℝ over time, the first jet bundle J¹E is the smooth manifold of equivalence classes of local sections sharing the same position and velocity at a given instant.

**Problem.** Time-dependent Lagrangians, Poincaré–Cartan forms, and higher-order Euler–Lagrange operators become globally well-defined intrinsic differential forms on J<sup>k</sup> E independent of local coordinates or time splittings.

**How the definition helps.** Unlike TQ × ℝ, the jet bundle J¹E needs no global product splitting between space and time, so time-dependent coordinate changes act smoothly on jets by prolongation (our own). The Cartan contact ideal on J<sup>k</sup> E automatically enforces that velocity coordinates are derivatives of positions (our own).

**Wikipedia:** [Jet bundle](https://en.wikipedia.org/wiki/Jet_bundle). It says: “In differential topology, the jet bundle is a certain construction that makes a new smooth fiber bundle out of a given smooth fiber bundle. It makes it possible to write differential equations on sections of a fiber bundle in an invariant form. Jets may also be seen as the coordinate free versions of Taylor expansions.”

**Sources:**

- D. J. Saunders, The Geometry of Jet Bundles (1989)

### Contact Hamiltonians preserve the zero-energy set

**Remember:** Contact flow η(X) = −h, dη(X, ·) = dh − R(h)η yields X(h) = −R(h)h, keeping h = 0 and sign(h) invariant.

*True by definition.* Rank \#13336. MSC 70G45 (Differential geometric methods (tensors, connections, symplectic, Poisson, contact, Riemannian, nonholonomic, etc.) for problems in mechanics). arXiv math-ph, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A contact form η on a manifold of dimension 2n + 1 is a one-form with η ∧ (dη)ⁿ nowhere zero. Its Reeb field R is the vector field with η(R) = 1 and dη(R, ·) = 0. The contact Hamiltonian field X of a smooth function h is the field with η(X) = −h and dη(X, ·) = dh − R(h)η.

**Problem.** A smooth autonomous contact Hamiltonian h stays zero along any trajectory that starts at zero. Its sign stays fixed on every trajectory where it starts nonzero.

**How the definition helps.** Applying the second equation to X itself gives X(h) = −R(h)h, since dη(X, X) = 0 and η(X) = −h. So along a trajectory, h obeys the linear equation dh/dt = −R(h)h (our own). Hence h is its initial value times a positive exponential, which keeps zero at zero and keeps the sign fixed (our own).

**Paper or page:** [Geometry of Mechanics](https://arxiv.org/abs/2401.12650). It says: “ℒ(Xₕ)h = −(ℛ(h))h.”

**Sources:** none listed.

### Action-angle variables linearize integrable Hamiltonian flows

**Remember:** Loop actions I<sub>k</sub> = (2π)⁻¹ ∮ p·dq make H = H(I), linearizing integrable motion into constant rates θ̇ = ∂H/∂I.

*Makes the theorem clean to state or prove.* Rank \#1306. MSC 70H06 (Completely integrable systems and methods of integration for problems in Hamiltonian and Lagrangian mechanics). arXiv math.SG, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Near a compact connected regular torus of n commuting integrals, action variables I<sub>k</sub> = (2π)⁻¹ ∮<sub>γ<sub>k</sub></sub> p·dq integrate over a homology basis of cycles, paired with canonically conjugate torus angles θ<sub>k</sub>.

**Problem.** In action-angle coordinates, the Hamiltonian depends only on I, so actions stay constant and angles advance linearly at constant frequencies ω(I) = ∂H/∂I.

**How the definition helps.** Because the tori are level sets of the commuting integrals, H is constant on each torus and therefore independent of θ (our own). Hamilton's equations immediately collapse to İ = −∂H/∂θ = 0 and θ̇ = ∂H/∂I = ω(I), solving the system globally by quadrature (our own).

**Wikipedia:** [Action-angle coordinates](https://en.wikipedia.org/wiki/Action-angle_coordinates). It says: “Action-angle variables define a foliation by invariant Lagrangian tori because the flows induced by the Poisson commuting invariants remain within their joint level sets, while the compactness of the energy level set implies they are tori. The angle variables provide coordinates on the leaves in which the commuting flows are linear.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics (1978)

### Exterior powers preserve Hamiltonian volume

**Remember:** Defining Liouville volume as the n-fold wedge Ωⁿ makes symplectic flows preserve phase-space volume automatically.

*True by definition.* Rank \#2555. MSC 70H05 (Hamilton's equations), 37J06. arXiv math-ph, physics.class-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** On a symplectic manifold of dimension 2n with symplectic form Ω, the Liouville volume form is Ωⁿ, the exterior product of n copies of Ω.

**Problem.** Hamiltonian motion preserves Liouville volume.

**How the definition helps.** Hamiltonian flows preserve Ω, and pulling back respects exterior products, so they preserve Ωⁿ (our own). In canonical position and momentum coordinates, Ωⁿ is ordinary volume up to a constant (our own).

**Paper or page:** [Geometry of Mechanics](https://arxiv.org/abs/2401.12650v2). It says: “Let (M, Ω) be a symplectic manifold and Ωⁿ the Liouville volume form in M.”

**Sources:** none listed.

### Hamiltonian vector fields turn Poisson brackets into Lie commutators

**Remember:** Defining X<sub>f</sub> by ι<sub>X<sub>f</sub></sub> ω = df makes the map f ↦ X<sub>f</sub> a Lie-algebra homomorphism sending {f, g} to −\[X<sub>f</sub>, X<sub>g</sub>\].

*True by definition.* Rank \#3783. MSC 70H05 (Hamilton's equations), 53D05. arXiv math.SG, math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** On a symplectic manifold (M, ω), the Hamiltonian vector field X<sub>H</sub> of a smooth function H is the unique vector field satisfying ω(X<sub>H</sub>, Y) = dH(Y) for all vector fields Y.

**Problem.** The Lie bracket of two Hamiltonian vector fields is itself Hamiltonian with potential {f, g} (up to sign convention), so commuting conserved observables generate commuting flows.

**How the definition helps.** By Cartan's formula and dω = 0, contracting ω with \[X<sub>f</sub>, X<sub>g</sub>\] gives d(ω(X<sub>f</sub>, X<sub>g</sub>)) = d{f, g} in two lines (our own). Consequently, Poisson-commuting integrals {F<sub>i</sub>, F<sub>j</sub>} = 0 automatically produce commuting vector fields that span Arnold–Liouville tori (our own).

**Wikipedia:** [Hamiltonian vector field](https://en.wikipedia.org/wiki/Hamiltonian_vector_field). It says: “The Lie bracket of two Hamiltonian vector fields corresponding to functions f and g on the manifold is itself a Hamiltonian vector field, with the Hamiltonian given by the Poisson bracket of f and g.”

**Sources:**

- R. Abraham and J. E. Marsden, Foundations of Mechanics (1978)

### Dirac brackets freeze second-class constraints

**Remember:** Subtracting {f, φᵢ}(C⁻¹)ᵢⱼ{φⱼ, g} from {f, g} makes every second-class constraint commute with all observables.

*True by definition.* Rank \#4404. MSC 70H45 (Constrained dynamics, Dirac's theory of constraints), 53D17, 81S08. arXiv physics.class-ph, math.SG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** On a Poisson manifold, smooth constraints φ₁,…,φₖ are second class where their bracket matrix Cᵢⱼ = {φᵢ,φⱼ} is invertible. There the Dirac bracket subtracts from {f,g} the part that passes through the constraints: {f,g}ᴰ = {f,g} − ∑ᵢⱼ {f,φᵢ}(C⁻¹)ᵢⱼ{φⱼ,g}.

**Problem.** Each constraint has zero Dirac bracket with every smooth function wherever C is invertible.

**How the definition helps.** Put f = φₘ: the correction becomes ∑ⱼ (CC⁻¹)ₘⱼ{φⱼ,g} = {φₘ,g}, which cancels the ordinary bracket (our own). Checking the Jacobi identity for the new bracket is separate work (our own).

**Wikipedia:** [Dirac bracket](https://en.wikipedia.org/wiki/Dirac_bracket). It says: “vanishing for an argument which is a second-class constraint.”

**Sources:**

- [P. A. M. Dirac, Generalized Hamiltonian Dynamics (1950)](https://doi.org/10.4153/CJM-1950-012-1)

### Maximal commuting integrals confine integrable flows to invariant tori

**Remember:** Having n independent functions in involution {F<sub>i</sub>, F<sub>j</sub>} = 0 restricts 2nD dynamics to compact n-dimensional Liouville tori.

*True by definition.* Rank \#4442. MSC 70H06 (Completely integrable systems and methods of integration for problems in Hamiltonian and Lagrangian mechanics), 37J35. arXiv math.DS, nlin.SI. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A 2n-dimensional Hamiltonian system is Liouville completely integrable if it admits n functionally independent smooth first integrals F<sub>1</sub>, …, F<sub>n</sub> in mutual involution: {F<sub>i</sub>, F<sub>j</sub>} = 0 for all i, j.

**Problem.** Every compact connected regular joint level set {F<sub>1</sub> = c<sub>1</sub>, …, F<sub>n</sub> = c<sub>n</sub>} is diffeomorphic to an n-torus 𝕋<sup>n</sup> on which the flow is quasiperiodic and integrates by quadratures.

**How the definition helps.** Because {F<sub>i</sub>, F<sub>j</sub>} = 0, the n independent Hamiltonian vector fields X<sub>F<sub>i</sub></sub> commute and stay tangent to the n-dimensional joint level set, generating a transitive ℝ<sup>n</sup> action (our own). Any compact connected manifold with a locally free transitive ℝ<sup>n</sup> action is a quotient ℝ<sup>n</sup>/ℤ<sup>n</sup> ≅ 𝕋<sup>n</sup> (our own).

**Wikipedia:** [Integrable system](https://en.wikipedia.org/wiki/Integrable_system). It says: “an integrable system can be thought of as a dynamical system with sufficiently many conserved quantities, or first integrals, that its motion is confined to a submanifold of much smaller dimensionality than that of its phase space.”

**Sources:**

- V. I. Arnold, Mathematical Methods of Classical Mechanics (1978)

### Time averaging extracts autonomous slow drift from fast oscillations

**Remember:** Replacing ε f(x, t) by its period average ε f̄(x) cancels oscillatory zero-mean terms via one O(ε) shift over time O(1/ε).

*True by definition.* Rank \#5166. MSC 70H09 (Perturbation theories for problems in Hamiltonian and Lagrangian mechanics), 34C29, 93C73. arXiv math.DS, physics.class-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a slowly perturbed T-periodic system ẋ = ε f(x, t), the averaged vector field is the autonomous mean f̄(x) = (1/T) ∫<sub>0</sub><sup>T</sup> f(x, s) ds over one fast period.

**Problem.** Away from resonances, solutions of the averaged autonomous system ẏ = ε f̄(y) stay within O(ε) of the true oscillatory trajectories over the long slow-drift timescale t = O(1/ε).

**How the definition helps.** Splitting f = f̄ + f̃ into mean plus zero-mean oscillation lets a near-identity change of variables x = y + ε w(y, t) with ∂<sub>t</sub> w = f̃ kill the fast oscillation to order ε (our own). Gronwall's inequality then keeps the residual O(ε²) error within O(ε) up to t ∼ 1/ε (our own).

**Wikipedia:** [Method of averaging](https://en.wikipedia.org/wiki/Method_of_averaging). It says: “In mathematics, more specifically in dynamical systems, the method of averaging (also called averaging theory) exploits systems containing time-scales separation: a fast oscillation versus a slow drift. The averaging method yields an autonomous dynamical system ẏ=ε(1/T)∫0T f(y,s,0) ds which approximates the solution curves of ẋ inside a connected and compact region of the phase space and over time of 1/ε.”

**Sources:**

- J. A. Sanders, F. Verhulst, and J. Murdock, Averaging Methods in Nonlinear Dynamical Systems (2007)

### Hamiltonian matrix symmetry forces eigenvalues into ±λ, ±λ̄ quartets

**Remember:** Since A = JS satisfies J⁻¹ Aᵀ J = −A, eigenvalues pair into ±λ, ±λ̄ quartets, forbidding asymptotic stability.

*True by definition.* Rank \#5199. MSC 70H14 (Stability problems for problems in Hamiltonian and Lagrangian mechanics), 70H05, 15B30. arXiv math.DS, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A 2n × 2n real matrix A is a Hamiltonian matrix (the linearization of a Hamiltonian flow at an equilibrium) if JA is symmetric, equivalently A = JS with S = Sᵀ and J the standard skew symplectic matrix.

**Problem.** The eigenvalues of any real Hamiltonian matrix occur in symmetric quartets {λ, −λ, λ̄, −λ̄}, so no Hamiltonian equilibrium can be asymptotically stable and spectral stability requires every eigenvalue to lie on the imaginary axis.

**How the definition helps.** Using J⁻¹ = −J = Jᵀ gives J⁻¹ Aᵀ J = −S Jᵀ J = −J⁻¹(JS)J, showing A is similar to −Aᵀ and therefore shares the exact spectrum of −A (our own). Any decaying eigenvalue with Re(λ) &lt; 0 immediately brings a growing partner −λ with Re(−λ) &gt; 0 (our own).

**Wikipedia:** [Hamiltonian matrix](https://en.wikipedia.org/wiki/Hamiltonian_matrix). It says: “In mathematics, a Hamiltonian matrix is a 2n-by-2n matrix A such that JA is symmetric, where J is the skew-symmetric matrix. The characteristic polynomial of a real Hamiltonian matrix is even. Thus, if a Hamiltonian matrix has λ as an eigenvalue, then −λ, λ\* and −λ\* are also eigenvalues.”

**Sources:**

- K. R. Meyer, G. R. Hall, and D. Offin, Introduction to Hamiltonian Dynamical Systems (2009)

### Ostrogradsky variables expose linear energy instability in higher-order Lagrangians

**Remember:** Setting Q<sub>1</sub> = q, Q<sub>2</sub> = q̇ with momenta P<sub>1</sub>, P<sub>2</sub> leaves H linear in P<sub>1</sub>, making higher-derivative energy unbounded.

*True by definition.* Rank \#5237. MSC 70H50 (Higher-order theories for problems in Hamiltonian and Lagrangian mechanics), 70H05. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a nondegenerate higher-derivative Lagrangian L(q, q̇, q̈) with ∂²L/∂q̈² ≠ 0, Ostrogradsky's canonical coordinates are Q<sub>1</sub> = q, Q<sub>2</sub> = q̇ with conjugate momenta P<sub>1</sub> = ∂L/∂q̇ − d/dt(∂L/∂q̈) and P<sub>2</sub> = ∂L/∂q̈.

**Problem.** Every nondegenerate higher-order Lagrangian yields a canonical Hamiltonian H = P<sub>1</sub> Q<sub>2</sub> + P<sub>2</sub> a(Q<sub>1</sub>, Q<sub>2</sub>, P<sub>2</sub>) − L that is linear in P<sub>1</sub> and therefore unbounded both above and below, explaining why fundamental mechanics stays second-order.

**How the definition helps.** Only q̈ is inverted in terms of P<sub>2</sub>, so P<sub>1</sub> enters the Legendre transform solely through the single product P<sub>1</sub> Q<sub>2</sub> (our own). Varying P<sub>1</sub> arbitrarily while fixing (Q<sub>1</sub>, Q<sub>2</sub>, P<sub>2</sub>) drives H to ±∞, creating the Ostrogradsky ghost instability unless the Lagrangian is degenerate (our own).

**Wikipedia:** [Ostrogradsky instability](https://en.wikipedia.org/wiki/Ostrogradsky_instability). It says: “It is suggested by a theorem of Mikhail Ostrogradsky in classical mechanics according to which a non-degenerate Lagrangian dependent on time derivatives higher than the first corresponds to a Hamiltonian unbounded from below.”

**Sources:**

- M. Ostrogradsky, Mémoires sur les équations différentielles relatives au problème des isopérimètres (1850)

### Arnold diffusion allows action drift across resonances for three or more DOFs

**Remember:** For n ≥ 3 freedoms, n-dimensional KAM tori cannot wall off (2n−1)-D energy shells, allowing O(1) action drift along webs.

*Rules out counterexamples.* Rank \#6178. MSC 70H07 (Nonintegrable systems for problems in Hamiltonian and Lagrangian mechanics), 37J40. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Arnold diffusion is the global topological instability in nearly integrable Hamiltonian systems with n ≥ 3 degrees of freedom whereby arbitrarily small perturbations ε cause action variables I(t) to drift by an O(1) amount independent of ε.

**Problem.** Whereas 2-DOF KAM tori are 2-surfaces that permanently trap trajectories inside a 3D energy shell, for n ≥ 3 the surviving n-tori leave a connected resonant Arnold web permitting slow unbounded drift.

**How the definition helps.** Codimension n − 1 exceeds 1 as soon as n ≥ 3, so invariant n-tori no longer disconnect the (2n − 1)-dimensional energy manifold (our own). Arnold's transition chain of whiskered tori whose unstable and stable manifolds intersect transversely provides an explicit mechanism for O(1) drift (our own).

**Wikipedia:** [Arnold diffusion](https://en.wikipedia.org/wiki/Arnold_diffusion). It says: “Arnold diffusion refers to results asserting the existence of solutions to nearly-integrable Hamiltonian systems that exhibit a significant change in the action variables. It occurs in systems with more than N=2 degrees of freedom, since the N-dimensional invariant tori do not separate the 2N-1 dimensional phase space any more.”

**Sources:**

- V. I. Arnold, Instability of Dynamical Systems with Several Degrees of Freedom, Sov. Math. Dokl. (1964)

### Regular integral levels exclude singular equilibria

**Remember:** Requiring n commuting integrals to have independent differentials makes any compact connected level an n-torus.

*Rules out counterexamples.* Rank \#7037. MSC 70H06 (Completely integrable systems and methods of integration for problems in Hamiltonian and Lagrangian mechanics), 37J35. arXiv math.DS, math-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Commuting integrals are smooth functions, constant along the motion, each constant under the Hamiltonian flows of the others. A common level of n such integrals is regular if their differentials are linearly independent at every point of it.

**Problem.** Consider n commuting integrals on a symplectic phase space of dimension 2n. Each nonempty compact connected regular common level is an n-dimensional torus, a product of n circles.

**How the definition helps.** Regularity makes the n commuting flows move independently at each point of the level, so together they act transitively on a compact connected level (our own). The level is then Euclidean n-space modulo a lattice of periods, which is a torus (our own). At the pendulum’s upright rest point the energy derivative vanishes, and its level is two loops crossing there, not a circle (our own).

**Paper or page:** [Arnold diffusion and geodesic dynamics of blackholes](https://arxiv.org/abs/2012.03047v1). It says: “At each point of M𝐚, the n vectors DHᵢ, i = 1, …, n are linearly independent.”

**Sources:** none listed.

### First-class constraints identify the generators of gauge freedom

**Remember:** Constraints weakly commuting with all constraints generate flows tangent to the surface—the gauge symmetries.

*True by definition.* Rank \#7075. MSC 70H45 (Constrained dynamics, Dirac's theory of constraints), 70S15. arXiv math-ph, hep-th. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a constrained Hamiltonian system, a constraint φ is first class if its Poisson bracket with every constraint vanishes on the constraint surface.

**Problem.** The Hamiltonian vector fields of first-class constraints stay tangent to the constraint surface and generate unphysical gauge transformations linking physically identical states.

**How the definition helps.** Vanishing of {φ, ψ} on the surface means X\_φ(ψ) = 0 for every constraint ψ, so the flow of φ never leaves the constraint surface (our own). Its arbitrary Lagrange multiplier leaves the action unchanged on-shell, making X\_φ a gauge generator rather than a physical evolution (our own).

**Wikipedia:** [First-class constraint](https://en.wikipedia.org/wiki/First-class_constraint). It says: “In physics, a first-class constraint is a dynamical quantity in a constrained Hamiltonian system whose Poisson bracket with all the other constraints vanishes on the constraint surface in phase space”

**Sources:**

- P. A. M. Dirac, Lectures on Quantum Mechanics (1964)
- Marc Henneaux and Claudio Teitelboim, Quantization of Gauge Systems (1992)

### The Hannay angle captures geometric phase shift across adiabatic cycles

**Remember:** Integrating the parameter-space connection 1-form around an adiabatic loop yields an extra angle shift independent of speed.

*True by definition.* Rank \#7863. MSC 70H11 (Adiabatic invariants for problems in Hamiltonian and Lagrangian mechanics), 70G45. arXiv math-ph, physics.class-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For an integrable Hamiltonian H(I, θ; R) whose external parameters R(t) trace a slow closed loop C, the Hannay angle Δθ<sub>H</sub> is the extra shift in angle variable θ beyond the dynamic integral ∫ ω(I, R(t)) dt, equal to the surface integral of the Hannay curvature 2-form enclosed by C.

**Problem.** Slowly transporting a Foucault pendulum around a latitude circle or rotating an anisotropic oscillator produces a purely geometric phase shift Δθ<sub>H</sub> that depends only on the parameter loop C, not on how slowly it is traversed.

**How the definition helps.** Under slow parameter variation, canonical transformation to instantaneous action-angle coordinates adds an extra connection term ⟨p · ∂<sub>R</sub> q⟩\_θ · Ṙ to the Hamiltonian (our own). Integrating this 1-form around a closed loop cancels the duration T, leaving a pure area-flux holonomy (our own).

**Wikipedia:** [Hannay angle](https://en.wikipedia.org/wiki/Hannay_angle). It says: “In classical mechanics, the Hannay angle is a mechanics analogue of the geometric phase (or Berry phase). It was named after John Hannay of the University of Bristol, UK.”

**Sources:**

- J. H. Hannay, Angle Variable Holonomy in Adiabatic Excursion of an Integrable Hamiltonian, J. Phys. A (1985)

### Fixing energy makes the Poincaré return map symplectic

**Remember:** Crossing a regular energy surface transversally kills the flow kernel, making the return map symplectic.

*Rules out counterexamples. Confidence: medium.* Rank \#10508. MSC 70H12 (Periodic and almost periodic solutions for problems in Hamiltonian and Lagrangian mechanics), 37J11. arXiv math.DS, math-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Poincaré section is a hypersurface inside a regular energy surface, one where the energy derivative never vanishes, that crosses the flow transversally. The return map sends each point to its next crossing wherever the return time is smooth.

**Problem.** For an autonomous Hamiltonian flow, the return map preserves the symplectic form restricted to the section. That restricted form is nondegenerate.

**How the definition helps.** On a regular energy surface the restricted form has the flow direction as its kernel, and transversality removes that kernel on the section (our own). Different return times add only flow-direction terms to the derivative, which the form ignores, so symplecticity of the flow gives preservation (our own). Without fixing energy, a section of the whole phase space is odd-dimensional and carries no nondegenerate two-form (our own).

**Wikipedia:** [Poincaré map](https://en.wikipedia.org/wiki/Poincar%C3%A9_map). It says: “the Poincaré section, transversal to the flow of the system.”

**Sources:** none listed.

### Hamilton–Jacobi solutions give invariant Lagrangian graphs

**Remember:** Viewing dS as a Lagrangian graph where H is constant forces the Hamiltonian vector field to lie tangent to it.

*True by definition.* Rank \#11216. MSC 70H20 (Hamilton-Jacobi equations in mechanics), 37J35. arXiv math.DS, math.SG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A smooth function S on positions defines the graph of its differential, the points (q, dS(q)) of phase space. S solves the stationary Hamilton–Jacobi equation when the Hamiltonian H is locally constant on this graph.

**Problem.** A solution of the stationary Hamilton–Jacobi equation gives a graph that Hamiltonian trajectories stay on locally.

**How the definition helps.** The graph is Lagrangian: it has half the dimension and the symplectic form vanishes on it, by equality of mixed second derivatives (our own). So a vector is tangent to it exactly when it pairs to zero with every graph tangent (our own). The Hamiltonian field passes this test because H has zero derivative along the graph (our own).

**Paper or page:** [Geometry of Mechanics](https://arxiv.org/abs/2401.12650v2). It says: “which is invariant by Xₕ, and S is a local generating function of this Lagrangian submanifold.”

**Sources:** none listed.

### Discrete action symmetries conserve step-to-step momentum

**Remember:** Invariance of each discrete step Lagrangian makes adjacent boundary variations cancel, conserving momentum.

*True by definition.* Rank \#11244. MSC 70H33 (Symmetries and conservation laws, reverse symmetries, invariant manifolds and their bifurcations, reduction for problems in Hamiltonian and Lagrangian mechanics), 65P10. arXiv math-ph, physics.class-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A discrete Lagrangian gives each step between two positions an action. A motion is a sequence of positions whose total action is unchanged to first order when any one interior position moves. A step’s symmetry momentum is the derivative of its action as its final position moves along the symmetry.

**Problem.** Suppose a smooth one-parameter symmetry leaves every step’s action unchanged when applied to both positions together. Along a motion, all steps have the same symmetry momentum.

**How the definition helps.** Stationarity at a shared position makes one step’s final derivative equal minus the next step’s initial derivative (our own). Symmetry of the next step makes minus its initial derivative equal its final derivative, both taken along the symmetry (our own). Together these give adjacent steps the same symmetry momentum (our own).

**Paper or page:** [Energy and quadratic invariants preserving methods for Hamiltonian systems with holonomic constraints](https://arxiv.org/abs/2007.06338v1). It says: “p<sub>n+1</sub><sup>T</sup> a(q<sub>n+1</sub>)=p<sub>n</sub><sup>T</sup> a(q<sub>n</sub>)”

**Sources:**

- [Jerrold E. Marsden and Matthew West, Discrete Mechanics and Variational Integrators (2001)](https://doi.org/10.1017/S096249290100006X)

### Discrete actions automatically preserve the symplectic form

**Remember:** Defining a step by p = −∂L<sub>d</sub>/∂q and P = ∂L<sub>d</sub>/∂Q gives P·dQ − p·dq = dL<sub>d</sub>, whose exterior derivative preserves ω.

*True by definition.* Rank \#11742. MSC 70H15 (Canonical and symplectic transformations for problems in Hamiltonian and Lagrangian mechanics). arXiv physics.class-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A discrete Lagrangian is a smooth function L(q,Q) of two successive positions with invertible mixed derivative matrix. It defines a local time step (q,p) ↦ (Q,P) by p = −∂L/∂q and P = ∂L/∂Q.

**Problem.** The local time step preserves the canonical symplectic form, the skew pairing between position and momentum directions.

**How the definition helps.** The two rules say that P·dQ − p·dq = dL along the step (our own). Taking the exterior derivative gives dP ∧ dQ = dp ∧ dq, because d(dL) = 0 (our own).

**Wikipedia:** [Variational integrator](https://en.wikipedia.org/wiki/Variational_integrator). It says: “Variational integrators are momentum-preserving and symplectic.”

**Sources:**

- [Marsden and West, Discrete mechanics and variational integrators](https://doi.org/10.1017/S096249290100006X)

### Partial Legendre transforms eliminate cyclic velocities

**Remember:** The Routhian R = L − pv eliminates cyclic velocities while keeping Lagrange's equations for all other variables.

*True by definition.* Rank \#12302. MSC 70H33 (Symmetries and conservation laws, reverse symmetries, invariant manifolds and their bifurcations, reduction for problems in Hamiltonian and Lagrangian mechanics). arXiv physics.class-ph, math.SG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A cyclic coordinate is absent from the Lagrangian L, though its velocity v appears. Its momentum is p = ∂L/∂v. The reduced Lagrangian is L − pv, with v replaced by its solution in terms of p and the other variables.

**Problem.** When the cyclic velocity can be solved smoothly from its momentum, the reduced Lagrangian gives the equations for the remaining coordinates.

**How the definition helps.** Since ∂(L − pv)/∂v = ∂L/∂v − p = 0 at the solved velocity, substitution leaves no chain-rule terms (our own). The cyclic coordinate’s own equation keeps p constant, so p is a fixed parameter in the reduced equations (our own).

**Wikipedia:** [Routhian mechanics](https://en.wikipedia.org/wiki/Routhian_mechanics). It says: “The Routhian approach has the best of both approaches, because cyclic coordinates can be split off to the Hamiltonian equations and eliminated”

**Sources:** none listed.

### Type-one generating functions exclude the identity canonical map

**Remember:** Parametrizing a canonical graph by old and new positions (q, Q) forbids Q = q, forcing mixed generators.

*Rules out counterexamples.* Rank \#12846. MSC 70H15 (Canonical and symplectic transformations for problems in Hamiltonian and Lagrangian mechanics), 37J11. arXiv math-ph, physics.class-ph. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A canonical transformation preserves the canonical symplectic form. Suppose old positions q and new positions Q give coordinates on its graph. A type-one generating function S(q,Q) satisfies p = ∂S/∂q and P = −∂S/∂Q there.

**Problem.** A canonical transformation has a local type-one generating function where the old and new positions give coordinates on its graph. The identity has no such function on any open set.

**How the definition helps.** The identity has Q = q on its graph, so old and new positions are never independent coordinates there (our own). Where they are, preservation of the symplectic form makes p·dq − P·dQ closed on the graph, so it has a local primitive S with the required derivatives (our own).

**nLab:** [generating function in classical mechanics](https://ncatlab.org/nlab/show/generating+function+in+classical+mechanics). It says: “the difference must be a (variation of the integral of the) total differential of a function, which can be chosen as a function of some set of old and new coordinates in a consistent way.”

**Sources:** none listed.

### Augmented energy detects steady symmetry motion

**Remember:** Subtracting the symmetry momentum J from H makes relative equilibria exactly the critical points of H − J.

*True by definition.* Rank \#12964. MSC 70H33 (Symmetries and conservation laws, reverse symmetries, invariant manifolds and their bifurcations, reduction for problems in Hamiltonian and Lagrangian mechanics), 70E17. arXiv math.DS, math-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A relative equilibrium is a trajectory that follows a one-parameter symmetry motion. Let J be a momentum function, one whose Hamiltonian field is the symmetry’s velocity field. The augmented energy is H − J, where H is the Hamiltonian.

**Problem.** Suppose the symmetry preserves H. A point lies on a relative equilibrium of the chosen symmetry exactly when the derivative of the augmented energy vanishes there.

**How the definition helps.** The Hamiltonian field of H − J is the field of the true motion minus the symmetry’s field, so it vanishes exactly where the two fields agree (our own). A nondegenerate symplectic form makes this the same as d(H − J) = 0 (our own). Because the symmetry preserves H, equality at the initial point persists along the symmetry orbit (our own).

**Paper or page:** [Nonlinear Stability of Relative Equilibria and Isomorphic Vector Fields](https://arxiv.org/abs/1707.02828v4). It says: “the point $m\\in M$ is a critical point of the function $h<sup>\\xi</sup> :=h-\\langle \\Phi ,\\xi \\rangle $.”

**Sources:** none listed.

### Reduced Jacobi brackets carry symmetry-invariant flows onto quotients

**Remember:** Defining {f, g} ∘ π = {f ∘ π, g ∘ π} makes quotient projection intertwine symmetric Hamiltonian flows.

*True by definition.* Rank \#12970. MSC 70H33 (Symmetries and conservation laws, reverse symmetries, invariant manifolds and their bifurcations, reduction for problems in Hamiltonian and Lagrangian mechanics). arXiv math-ph, math.DG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A Jacobi bracket is a Lie bracket on smooth functions that is a differential operator of order at most one in each argument. Let a Lie group preserve it, with orbit projection π a submersion onto a smooth quotient. The reduced bracket of smooth quotient functions f and g satisfies {f,g} ∘ π = {f ∘ π, g ∘ π}.

**Problem.** For a symmetry that preserves the Jacobi bracket and the Hamiltonian, the flow projects to the flow of the reduced Hamiltonian under the reduced bracket.

**How the definition helps.** The defining rule makes pullback by π preserve brackets, so the two flows can be compared on functions without coordinates on the quotient (our own). The Jacobi evolution uses the bracket with the Hamiltonian and a term with the constant function one, and pullback preserves both (our own). Existence requires that brackets of invariant functions descend to smooth quotient functions (our own).

**Paper or page:** [Reduction by symmetries of contact mechanical systems on Lie groups](https://arxiv.org/abs/2306.07028). It says: “called the reduced Jacobi bracket such that π is a Jacobi map.”

**Sources:**

- [Reduction by symmetries of contact mechanical systems on Lie groups](https://arxiv.org/abs/2306.07028)

### Characteristic lines determine Hamiltonian orbits

**Remember:** The symplectic orthogonal to a hypersurface is 1D, so any two Hamiltonians sharing it trace the same orbits.

*True by definition.* Rank \#13088. MSC 70H05 (Hamilton's equations). arXiv math.DS, math.DG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Take a hypersurface in a symplectic manifold, a manifold with a closed nondegenerate two-form ω. Its characteristic line at a point is the set of vectors v with ω(v, w) = 0 for every w tangent to the hypersurface there.

**Problem.** Two Hamiltonians with the same regular energy surface trace the same local paths there, up to time change and possible reversal.

**How the definition helps.** If H defines the surface regularly, its Hamiltonian field X is nonzero and satisfies ω(X, w) = dH(w) = 0 for each tangent w (our own). So X spans the characteristic line, which depends only on the hypersurface and not on H (our own). Two such Hamiltonians therefore have parallel fields on the surface, so their orbits agree up to time change and reversal (our own).

**Paper or page:** [The Kepler Cone, Maclaurin Duality and Jacobi-Maupertuis metrics](https://arxiv.org/abs/2312.08173). It says: “If two different functions on phase space share the same non-degenerate level set, then their Hamiltonian vector fields are parallel along this level set.”

**Sources:**

- [The Kepler Cone, Maclaurin Duality and Jacobi-Maupertuis metrics](https://arxiv.org/abs/2312.08173)

### Hyperregularity makes Hamiltonians single-valued globally

**Remember:** Requiring v ↦ ∂L/∂v to have a global smooth inverse makes H = p·v − L single-valued on all of T\*Q.

*Rules out counterexamples.* Rank \#13220. MSC 70H05 (Hamilton's equations), 70H03. arXiv physics.class-ph, math.DS. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The Legendre map of a smooth Lagrangian L sends position and velocity v to position and momentum ∂L/∂v. L is hyperregular when this map has a smooth inverse on the whole cotangent bundle, the space of all positions and momenta. Regularity asks only that the map’s derivative be invertible.

**Problem.** For a hyperregular Lagrangian, its energy p·v − L gives a unique smooth Hamiltonian on the entire cotangent bundle.

**How the definition helps.** The global inverse picks one velocity for each position and momentum, so p·v − L becomes a single smooth function (our own). Take L = eᵃ cos b, where a and b are the two velocity components. Its velocity Hessian has determinant −e²ᵃ, so L is regular (our own). But b and b + 2π give the same momenta, and energies that differ by 2π times the second momentum (our own).

**Paper or page:** [Geometry of Mechanics](https://arxiv.org/abs/2401.12650v2). It says: “Then there exists a unique function h ∈ C∞(T\*Q)”

**Sources:** none listed.

### Invariant primitives give symmetry momentum directly

**Remember:** When a symmetry preserves the primitive Θ of Ω = dΘ, Cartan's formula makes J = −Θ(Y) an explicit momentum.

*True by definition.* Rank \#13288. MSC 70H33 (Symmetries and conservation laws, reverse symmetries, invariant manifolds and their bifurcations, reduction for problems in Hamiltonian and Lagrangian mechanics), 53D20. arXiv math-ph. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** An exact symplectic form Ω = dΘ comes with a primitive one-form Θ, and an exact symmetry action preserves Θ. For a one-parameter symmetry with velocity field Y, the candidate momentum is J = −Θ(Y), the one-form evaluated on Y with a minus sign (our own).

**Problem.** For each Y, the function J = −Θ(Y) has Hamiltonian field Y. This uses the convention Ω(Y, ·) = dJ.

**How the definition helps.** Cartan’s formula and the invariance of Θ give 0 = d(Θ(Y)) + Ω(Y, ·), so dJ = Ω(Y, ·) (our own). Thus the invariant primitive writes down the momentum function directly, with no equation for J to solve (our own).

**Paper or page:** [Geometry of Mechanics](https://arxiv.org/abs/2401.12650v2). It says: “If (M, Ω) is an exact symplectic manifold and the action of G on M is exact, then a momentum map exists.”

**Sources:** none listed.

### Hill's periodic equation reduces parametric stability to a monodromy trace

**Remember:** Since Hill's Wronskian fixes det Φ(π) = 1, the single trace bound \|tr Φ(π)\| &lt; 2 guarantees bounded parametric motion.

*True by definition.* Rank \#5276. MSC 70J40 (Parametric resonances in linear vibration theory), 34B30. arXiv math.CA, math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Hill's differential equation is the general second-order linear periodic oscillator y'' + f(t) y = 0 with periodic coefficient f(t + π) = f(t); its Hill discriminant is Δ = tr Φ(π), the trace of its one-period monodromy matrix.

**Problem.** All solutions of Hill's equation remain bounded for all time if \|Δ\| &lt; 2, whereas an exponentially growing parametric resonance exists whenever \|Δ\| &gt; 2.

**How the definition helps.** Because the y' term is absent, Liouville's Wronskian formula forces det Φ(π) = 1 identically, so the characteristic polynomial of the monodromy matrix is simply λ² − Δ λ + 1 = 0 (our own). Its two roots lie on the unit circle and are distinct precisely when \|Δ\| &lt; 2 (our own).

**Wikipedia:** [Hill differential equation](https://en.wikipedia.org/wiki/Hill_differential_equation). It says: “In mathematics, the Hill equation or Hill differential equation is the second-order linear ordinary differential equation d2y/dt2+f(t)y=0, where f(t) is a periodic function with minimal period π. Depending on the exact shape of f(t), solutions may stay bounded for all time, or the amplitude of the oscillations in solutions may grow exponentially.”

**Sources:**

- W. Magnus and S. Winkler, Hill's Equation (1966)

### Mathieu's periodic-stiffness equation maps parametric stability tongues exactly

**Remember:** Normalizing harmonic stiffness modulation to y'' + (a − 2q cos 2t)y = 0 fixes instability tongues emerging from a = n².

*Makes the theorem clean to state or prove.* Rank \#6210. MSC 70J40 (Parametric resonances in linear vibration theory), 33E10. arXiv math.CA, physics.class-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Mathieu's differential equation is the canonical sinusoidally modulated linear oscillator y'' + (a − 2q cos 2t) y = 0 with natural-frequency parameter a and modulation depth q.

**Problem.** In the (a, q) parameter plane, unstable exponentially growing solutions occupy Arnold-like tongues emanating from a = n² (n = 1, 2, …), separated from bounded regions by periodic Mathieu-function boundaries—and for a &lt; 0 the inverted pendulum stabilizes above a critical q.

**How the definition helps.** By Floquet theory, transitions between bounded and unbounded solutions occur strictly when the equation has a π- or 2π-periodic solution (the characteristic Mathieu curves a<sub>n</sub>(q), b<sub>n</sub>(q)) (our own). Perturbing around q = 0 immediately locates every resonance tongue tip at a = n² (our own).

**Wikipedia:** [Mathieu function](https://en.wikipedia.org/wiki/Mathieu_function). It says: “In mathematics, Mathieu functions, sometimes called angular Mathieu functions, are solutions of Mathieu's differential equation d2y/dx2+(a−2q cos(2x))y=0, where a, q are real-valued parameters.”

**Sources:**

- N. W. McLachlan, Theory and Application of Mathieu Functions (1947)

### Guyan condensation eliminates unloaded structural DOFs while preserving stiffness

**Remember:** Dropping slave inertia sets q<sub>s</sub> = −K<sub>ss</sub>⁻¹ K<sub>sm</sub> q<sub>m</sub>, shrinking structural models while keeping static stiffness exact.

*True by definition.* Rank \#8592. MSC 70J50 (Systems arising from the discretization of structural vibration problems), 65F50. arXiv math.NA, cs.CE. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Guyan (static) condensation partitions a discretized structure's degrees of freedom into retained master DOFs q<sub>m</sub> and eliminated slave DOFs q<sub>s</sub>, neglecting slave inertia to express q<sub>s</sub> = −K<sub>ss</sub>⁻¹ K<sub>sm</sub> q<sub>m</sub> and projecting M and K onto q<sub>m</sub>.

**Problem.** Guyan reduction collapses large finite-element vibration models to small master coordinates while preserving exact static deflections and providing accurate upper-bound approximations to the lowest structural frequencies.

**How the definition helps.** Setting the static slave equilibrium block K<sub>sm</sub> q<sub>m</sub> + K<sub>ss</sub> q<sub>s</sub> = 0 defines a linear static transformation T = \[I; −K<sub>ss</sub>⁻¹ K<sub>sm</sub>\] whose Schur-complement stiffness Tᵀ K T = K<sub>mm</sub> − K<sub>ms</sub> K<sub>ss</sub>⁻¹ K<sub>sm</sub> is statically exact (our own). Treating T as a Ritz subspace automatically keeps the reduced low frequencies as upper bounds (our own).

**Wikipedia:** [Guyan reduction](https://en.wikipedia.org/wiki/Guyan_reduction). It says: “In computational mechanics, Guyan reduction, is a dimensionality reduction method which reduces the number of degrees of freedom by ignoring the inertial terms of the equilibrium equations and expressing the unloaded degrees of freedom in terms of the loaded degrees of freedom.”

**Sources:**

- R. J. Guyan, Reduction of Stiffness and Mass Matrices, AIAA J. (1965)

### Semisimple Floquet multipliers exclude secular growth

**Remember:** Requiring unit-modulus eigenvalues of the period map to be semisimple rules out Jordan growth in linear vibrations.

*Rules out counterexamples.* Rank \#12310. MSC 70J25 (Stability for problems in linear vibration theory), 34D20. arXiv physics.class-ph, math.DS. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Take a homogeneous linear vibration equation with continuous periodic coefficients. Its multipliers are the eigenvalues of the matrix sending each state to the state one period later. A multiplier is semisimple when its eigenspace dimension equals its algebraic multiplicity, so all its Jordan blocks have size one (our own).

**Problem.** All solutions stay bounded for forward time exactly when every multiplier has modulus at most one and every multiplier of modulus one is semisimple.

**How the definition helps.** Powers of the one-period matrix stay bounded exactly when all multipliers have modulus at most one and those of modulus one are semisimple (our own). Continuity bounds the motion within one period, so bounded powers give bounded solutions (our own). A free mass has a repeated multiplier 1 without a second eigenvector, and its position grows linearly (our own).

**Wikipedia:** [Floquet theory](https://en.wikipedia.org/wiki/Floquet_theory). It says: “the Floquet multipliers of modulus 1 are semisimple (equivalently, their algebraic and geometric multiplicities agree)”

**Sources:** none listed.

### Stable and unstable manifolds organize global phase flow around saddles

**Remember:** Orbits converging to a saddle as t → ±∞ build invariant manifolds whose intersections govern transport.

*Makes the theorem clean to state or prove.* Rank \#2588. MSC 70K44 (Homoclinic and heteroclinic trajectories for nonlinear problems in mechanics), 37D10, 70G60. arXiv math.DS, physics.class-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The stable (unstable) manifold W<sup>s</sup>(p) (W<sup>u</sup>(p)) of a hyperbolic equilibrium or periodic orbit p is the set of all phase-space points converging to p as t → +∞ (t → −∞).

**Problem.** By the stable manifold theorem, W<sup>s</sup>(p) and W<sup>u</sup>(p) are smooth immersed invariant submanifolds tangent to the contracting and expanding linear eigenspaces, acting as global phase-space transport barriers.

**How the definition helps.** Extending local linear eigenspaces nonlinearly under the flow turns global asymptotics into manifold geometry (our own). Where W<sup>s</sup> and W<sup>u</sup> meet or miss determines escape channels, capture lobes, and chaotic tangles across mechanics (our own).

**Wikipedia:** [Stable manifold](https://en.wikipedia.org/wiki/Stable_manifold). It says: “the idea of stable and unstable sets or stable and unstable manifolds give a formal mathematical definition to the general notions embodied in the idea of an attractor or repellor.”

**Sources:**

- M. W. Hirsch, C. C. Pugh, and M. Shub, Invariant Manifolds (1977)

### Smale horseshoes conjugate folded chaos to symbolic Bernoulli shifts

**Remember:** Coding strip visits as bi-infinite binary strings conjugates horseshoe folding to the Bernoulli shift.

*Makes the theorem clean to state or prove.* Rank \#2621. MSC 70K55 (Transition to stochasticity (chaotic behavior) for nonlinear problems in mechanics), 37D20. arXiv math.DS, nlin.CD. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Smale horseshoe map stretches a square uniformly in one direction, contracts it in the other, and folds it back over itself so its invariant Cantor set is indexed by bi-infinite binary itineraries.

**Problem.** Conjugacy to the two-sided Bernoulli shift immediately proves the horseshoe has countably infinitely many periodic orbits of all periods, uncountably many aperiodic orbits, a dense orbit, and topological entropy ln 2.

**How the definition helps.** Encoding each point by which vertical strip its forward and backward iterates visit turns geometric stretching and folding into shifting a string one digit left (our own). Proving existence of periodic or dense chaotic trajectories reduces to writing down repeating or Champernowne binary sequences (our own).

**Wikipedia:** [Horseshoe map](https://en.wikipedia.org/wiki/Horseshoe_map). It says: “The action of the map is defined geometrically by squishing the square, then stretching the result into a long strip, and finally folding the strip into the shape of a horseshoe.”

**Sources:**

- S. Smale, Differentiable dynamical systems, Bull. Amer. Math. Soc. 73 (1967) 747–817

### Resonant normal forms erase all non-resonant nonlinear terms near equilibria

**Remember:** Near-identity polynomial changes kill all non-resonant monomials, leaving one minimal normal form.

*Makes the theorem clean to state or prove.* Rank \#3177. MSC 70K45 (Normal forms for nonlinear problems in mechanics), 34C20. arXiv math.DS, physics.class-ph. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The normal form of a nonlinear vector field near an equilibrium is the simplest polynomial representation obtained by near-identity coordinate transformations that eliminate all non-resonant higher-order terms.

**Problem.** By the Poincaré–Dulac theorem, any smooth system near an equilibrium can be formally reduced to its linear part plus only resonant monomials satisfying λ<sub>i</sub> = ∑ m<sub>j</sub> λ<sub>j</sub>, classifying all local bifurcations universally.

**How the definition helps.** Each degree-k near-identity change acts by the linear homological operator ad<sub>A</sub>, which is invertible on every non-resonant monomial subspace (our own). Only resonant terms survive, collapsing huge families of mechanical equations onto a handful of canonical normal forms (our own).

**Wikipedia:** [Normal form (dynamical systems)](https://en.wikipedia.org/wiki/Normal_form_%28dynamical_systems%29). It says: “In mathematics, the normal form of a dynamical system is a simplified form that can be useful in determining the system's behavior. Normal forms are often used for determining local bifurcations in a system.”

**Sources:**

- V. I. Arnold, Geometrical Methods in the Theory of Ordinary Differential Equations (1988)

### Structural stability isolates bifurcations as boundaries of robust portraits

**Remember:** Demanding topological equivalence under C¹ perturbations partitions parameter space into stable cells and walls.

*Makes the theorem clean to state or prove.* Rank \#3815. MSC 70K50 (Bifurcations and instability for nonlinear problems in mechanics), 37C20. arXiv math.DS, physics.class-ph. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A dynamical system is structurally stable if every sufficiently C¹-close perturbation produces a topologically equivalent phase portrait (preserving qualitative orbit structure up to homeomorphism).

**Problem.** By the Andronov–Pontryagin criterion, structurally stable planar systems form an open dense set characterized by hyperbolic equilibria, hyperbolic cycles, and no saddle connections, so bifurcations occur precisely on their complement.

**How the definition helps.** Relaxing exact quantitative agreement to topological orbit equivalence makes qualitative behavior robust across open parameter cells (our own). Bifurcation theory then reduces to classifying how codimension-1 walls cross between structurally stable regimes (our own).

**Wikipedia:** [Structural stability](https://en.wikipedia.org/wiki/Structural_stability). It says: “structural stability is a fundamental property of a dynamical system which means that the qualitative behavior of the trajectories is unaffected by small perturbations (to be exact C1-small perturbations).”

**Sources:**

- A. A. Andronov and L. S. Pontryagin, Systèmes grossiers, Dokl. Akad. Nauk SSSR 14 (1937) 247–250

### Rotation numbers classify circle dynamics into phase-locking and drift

**Remember:** Asymptotic winding rate ρ = lim (Fⁿ(x) − x)/n separates rational phase-locking from quasi-periodic drift.

*True by definition.* Rank \#4481. MSC 70K30 (Nonlinear resonances for nonlinear problems in mechanics), 37E10. arXiv math.DS, physics.class-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For an orientation-preserving circle homeomorphism with lift F: ℝ → ℝ, the rotation number is ρ(F) = lim<sub>n→∞</sub> (Fⁿ(x) − x)/n mod 1, which is independent of x.

**Problem.** Poincaré's classification theorem proves ρ is rational p/q if and only if the map has a periodic orbit of period q, while irrational ρ implies quasi-periodic recurrence (and Denjoy conjugacy to rigid rotation when smooth).

**How the definition helps.** Averaging lifted displacement over long iterates quotients out local angular distortions and reduces global phase dynamics to one topological conjugacy invariant (our own). Checking rationality of a single real number then decides whether coupled oscillators lock in phase or drift quasi-periodically (our own).

**Wikipedia:** [Rotation number](https://en.wikipedia.org/wiki/Rotation_number). It says: “In mathematics, the rotation number is an invariant of homeomorphisms of the circle.”

**Sources:**

- A. Katok and B. Hasselblatt, Introduction to the Modern Theory of Dynamical Systems (1995)

### Krylov–Bogoliubov averaging replaces fast forcing with autonomous slow drift

**Remember:** Averaging εf(x, t) over one fast period yields an autonomous slow ODE staying O(ε)-close over O(1/ε) time scales.

*Makes the theorem clean to state or prove.* Rank \#5311. MSC 70K65 (Averaging of perturbations for nonlinear problems in mechanics), 34C29, 74H10. arXiv math.DS, physics.class-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a rapidly oscillating perturbation ẋ = εf(x, t) with T-periodic f, the Krylov–Bogoliubov averaged vector field is f̄(x) = (1/T)∫₀ᵀ f(x, t) dt.

**Problem.** By the Krylov–Bogoliubov averaging theorem, solutions of the autonomous averaged system ẏ = εf̄(y) stay within O(ε) of the exact flow over times of order O(1/ε), and hyperbolic equilibria of f̄ correspond to periodic orbits of the full system.

**How the definition helps.** A near-identity time-periodic change of variables x = y + εu(y, t) cancels the zero-mean oscillatory part f − f̄ to O(ε²) (our own). Eliminating explicit time dependence turns nonautonomous perturbations into tractable autonomous phase portraits (our own).

**Wikipedia:** [Krylov–Bogoliubov averaging method](https://en.wikipedia.org/wiki/Krylov%E2%80%93Bogoliubov_averaging_method). It says: “The method is based on the averaging principle when the exact differential equation of the motion is replaced by its averaged version.”

**Sources:**

- N. N. Bogoliubov and Yu. A. Mitropolsky, Asymptotic Methods in the Theory of Non-Linear Oscillations (1961)

### Chirikov resonance overlap predicts the onset of global Hamiltonian chaos

**Remember:** When adjacent resonance half-widths exceed their spacing, KAM tori break and global chaos begins.

*Makes the theorem clean to state or prove.* Rank \#9618. MSC 70K55 (Transition to stochasticity (chaotic behavior) for nonlinear problems in mechanics), 70K30. arXiv nlin.CD, physics.class-ph. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Chirikov resonance-overlap parameter K<sub>ov</sub> = (ΔI₁ + ΔI₂)/δI compares the sum of the half-widths of two neighboring unperturbed nonlinear resonances to their action-space separation.

**Problem.** Global chaotic diffusion across phase space sets in approximately when K<sub>ov</sub> ≥ 1, giving an immediate analytic threshold for the destruction of the last separating KAM torus.

**How the definition helps.** Isolating each primary resonance as a 1D pendulum makes its separatrix half-width computable in closed form from Fourier amplitudes (our own). Comparing those widths to resonance spacing bypasses high-order perturbation theory to locate the chaos threshold (our own).

**Wikipedia:** [Chirikov criterion](https://en.wikipedia.org/wiki/Chirikov_criterion). It says: “Back in 1959, he published a seminal article, where he introduced the very first physical criterion for the onset of chaotic motion in deterministic Hamiltonian systems.”

**Sources:**

- B. V. Chirikov, A universal instability of many-dimensional oscillator systems, Phys. Rep. 52 (1979) 263–379

### Time-reversal involutions force symmetric periodic families in mechanics

**Remember:** A reversing involution R(q, p) = (q, −p) closes any orbit hitting Fix(R) twice into a symmetric periodic cycle.

*Makes the theorem clean to state or prove.* Rank \#11266. MSC 70K25 (Free motions for nonlinear problems in mechanics), 70G65. arXiv math.DS, physics.class-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A mechanical flow is time-reversible if there is an involution R on phase space (typically flipping momenta, R(q, p) = (q, −p)) that maps every forward trajectory to a backward trajectory.

**Problem.** Any trajectory of a time-reversible system that intersects the fixed-point subspace Fix(R) at two distinct times is automatically a symmetric periodic orbit, even without a Hamiltonian structure.

**How the definition helps.** Reflecting the arc between two crossings of Fix(R) via R reverses time and matches endpoints smoothly, closing the loop in one step (our own). This explains why non-Hamiltonian reversible mechanical systems still exhibit conservative-like families of periodic orbits and KAM tori (our own).

**Wikipedia:** [Time reversibility](https://en.wikipedia.org/wiki/Time_reversibility). It says: “A deterministic process is time-reversible if the time-reversed process satisfies the same dynamic equations as the original process; in other words, the equations are invariant or symmetrical under a change in the sign of time.”

**Sources:**

- J. S. W. Lamb and J. A. G. Roberts, Time-reversal symmetry in dynamical systems: a survey, Physica D 112 (1998) 1–39

### Isochrons assign asymptotic phase across an orbitally stable cycle's basin

**Remember:** Foliating a limit cycle's basin by identical-phase isochrons reduces weak forcing to a 1D phase equation.

*Makes the theorem clean to state or prove.* Rank \#11286. MSC 70K42 (Equilibria and periodic trajectories for nonlinear problems in mechanics), 37C27. arXiv math.DS, physics.class-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For an attracting periodic orbit (which is orbitally stable up to phase shifts), an isochron is the set of initial states in its basin that converge asymptotically to the same phase point on the cycle.

**Problem.** Because perturbations along an autonomous limit cycle never decay, orbital stability replaces pointwise Lyapunov stability, and the isochron foliation reduces weakly coupled or forced oscillators to a 1D phase-response ODE.

**How the definition helps.** Quotienting out transverse amplitude decay by grouping all points sharing the same long-time phase defines a smooth phase coordinate θ(x) everywhere in the basin (our own). Differentiating θ(x) along weak forcing yields the phase-response curve directly (our own).

**Wikipedia:** [Isochron](https://en.wikipedia.org/wiki/Isochron), [Orbital stability](https://en.wikipedia.org/wiki/Orbital_stability). It says: “In the mathematical theory of dynamical systems, an isochron is a set of initial conditions for the system that all lead to the same long-term behaviour.”

**Sources:**

- J. Guckenheimer, Isochrons and phaseless sets, J. Math. Biol. 1 (1975) 259–273

### Discrete breathers localize periodic energy permanently on nonlinear lattices

**Remember:** Continuing one uncoupled oscillator from the anti-continuous limit proves localized nonlinear lattice modes exist.

*Makes the theorem clean to state or prove.* Rank \#11305. MSC 70K75 (Nonlinear modes), 37K60. arXiv nlin.PS, cond-mat.other. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A discrete breather (intrinsic localized mode) is a time-periodic, spatially exponentially localized oscillation on a translation-invariant lattice of coupled nonlinear oscillators.

**Problem.** By the MacKay–Aubry theorem, whenever the breather frequency and all its harmonics avoid the linear phonon band, localized nonlinear modes persist without radiating energy across the lattice.

**How the definition helps.** Starting from the anti-continuous limit of zero inter-site coupling makes a single-site periodic orbit trivial, and non-resonance with the linear spectrum guarantees the implicit function theorem continues it smoothly to nonzero coupling (our own). Nonlinearity thus enables energy localization even in perfectly ordered crystals (our own).

**Wikipedia:** [Breather](https://en.wikipedia.org/wiki/Breather). It says: “In physics, a breather is a nonlinear wave in which energy concentrates in a localized and oscillatory fashion. This contradicts with the expectations derived from the corresponding linear system for infinitesimal amplitudes, which tends towards an even distribution of initially localized energy. A discrete breather is a breather solution on a nonlinear lattice.”

**Sources:**

- R. S. MacKay and S. Aubry, Proof of existence of breathers for time-reversible or Hamiltonian networks of weakly coupled oscillators, Nonlinearity 7 (1994) 1623–1643

### Chetaev sector functions prove nonlinear instability on a single wedge

**Remember:** One sector G bordering equilibrium with V &gt; 0 and V̇ &gt; 0 forces nearby orbits out, proving instability.

*True by definition.* Rank \#11766. MSC 70K20 (Stability for nonlinear problems in mechanics), 34D20. arXiv math.DS, physics.class-ph. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Chetaev function at an equilibrium x\* is a smooth function V for which x\* lies on the boundary of G = {x : V(x) &gt; 0} and V̇(x) &gt; 0 throughout G near x\*.

**Problem.** If a Chetaev function exists, then x\* is an unstable equilibrium even when other directions around x\* are stable or neutral.

**How the definition helps.** Any trajectory starting arbitrarily close to x\* inside G has strictly increasing V, so it cannot cross the zero boundary V = 0 and must exit the neighborhood in finite time (our own). Requiring sign control only on one unstable wedge avoids constructing a full-neighborhood witness (our own).

**Wikipedia:** [Chetaev instability theorem](https://en.wikipedia.org/wiki/Chetaev_instability_theorem). It says: “This theorem is somewhat less restrictive than the Lyapunov instability theorems, since a complete sphere (circle) around the origin for which V and V˙ both are of the same sign does not have to be produced.”

**Sources:**

- N. G. Chetaev, The Stability of Motion (1961)

### Hill's infinite determinant computes Floquet exponents for periodic stiffness

**Remember:** Expanding Hill's periodic-stiffness ODE in Fourier modes gives an infinite determinant fixing Floquet exponents.

*Makes the theorem clean to state or prove.* Rank \#11783. MSC 70K28 (Parametric resonances for nonlinear problems in mechanics), 34C25. arXiv math.CA, physics.class-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Expanding the π-periodic stiffness f(t) = θ₀ + 2∑ θ<sub>n</sub> cos(2nt) of Hill's equation y″ + f(t)y = 0 in a Floquet–Fourier series produces an infinite normalized determinant Δ(iμ).

**Problem.** The characteristic exponent μ obeys Hill's exact algebraic formula sin²(πμ/2) = Δ(0) sin²(π√θ₀/2), determining parametric stability directly from Δ(0).

**How the definition helps.** Normalizing each Fourier-balance row by (θ₀ − (2n + μ)²) makes the infinite determinant converge absolutely and defines a meromorphic function of μ whose poles cancel explicitly via sin²(πμ/2) (our own). Evaluating one determinant Δ(0) therefore replaces integrating a full monodromy matrix (our own).

**Wikipedia:** [Hill differential equation](https://en.wikipedia.org/wiki/Hill_differential_equation). It says: “Important special cases of Hill's equation include the Mathieu equation (in which only the terms corresponding to n = 0, 1 are included) and the Meissner equation.”

**Sources:**

- W. Magnus and S. Winkler, Hill's Equation (1966)

### Fokker–Planck operators lift noisy mechanics to deterministic density PDEs

**Remember:** Evolving phase-space density p(q, v, t) by a linear drift-diffusion PDE solves stationary laws explicitly.

*Makes the theorem clean to state or prove.* Rank \#1703. MSC 70L05 (Random vibrations in mechanics of particles and systems), 60J60. arXiv cond-mat.stat-mech, math.PR. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The Fokker–Planck (Kolmogorov forward) equation is the linear second-order PDE ∂p/∂t = −∇·(Jp) governing the time evolution of the probability density p(x, t) of a particle driven by deterministic drift and diffusive noise.

**Problem.** Setting the stationary probability flux to zero (or divergence-free) yields exact invariant distributions—such as the Maxwell–Boltzmann law for nonlinear oscillators—even when individual SDE trajectories cannot be solved.

**How the definition helps.** Replacing irregular random sample paths with a smooth deterministic density converts nonlinear stochastic ODEs into a linear PDE (our own). In potential wells with detailed balance, the stationary density integrates in one line as p<sub>st</sub> ∝ exp(−H/k<sub>B</sub> T) (our own).

**Wikipedia:** [Fokker–Planck equation](https://en.wikipedia.org/wiki/Fokker%E2%80%93Planck_equation). It says: “the Fokker–Planck equation is a partial differential equation that describes the time evolution of the probability density function of the position or velocity of a particle under the influence of drag forces and random forces, as in Brownian motion.”

**Sources:**

- H. Risken, The Fokker–Planck Equation (1989)

### Langevin splitting ties mechanical damping to thermal noise

**Remember:** Splitting bath forces into drag −γv plus noise η(t) locks friction to thermal variance by detailed balance.

*Makes the theorem clean to state or prove.* Rank \#7113. MSC 70L05 (Random vibrations in mechanics of particles and systems). arXiv cond-mat.stat-mech, math-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A Langevin equation adds a deterministic linear drag −γv and a zero-mean fast random force η(t) to Newton's equation for a slow macroscopic degree of freedom.

**Problem.** Detailed balance in thermal equilibrium locks the noise strength to the damping coefficient (fluctuation–dissipation relation), predicting spontaneous fluctuations directly from mechanical response.

**How the definition helps.** Because the same microscopic bath causes both drag and random kicks, requiring the stationary mean kinetic energy to equal ½ k<sub>B</sub> T fixes the noise autocorrelation uniquely in terms of γ and T (our own). Thus measuring deterministic friction determines equilibrium fluctuation spectra automatically (our own).

**Wikipedia:** [Langevin equation](https://en.wikipedia.org/wiki/Langevin_equation), [Fluctuation–dissipation theorem](https://en.wikipedia.org/wiki/Fluctuation%E2%80%93dissipation_theorem). It says: “a Langevin equation (named after Paul Langevin) is a stochastic differential equation describing how a system evolves when subjected to a combination of deterministic and fluctuating ("random") forces.”

**Sources:**

- Paul Langevin, Sur la théorie du mouvement brownien, C. R. Acad. Sci. Paris 146 (1908) 530–533
- Ryogo Kubo, The fluctuation-dissipation theorem, Rep. Prog. Phys. 29 (1966) 255–284

### Kramers–Moyal jump moments isolate diffusion via Pawula's truncation theorem

**Remember:** Expanding the master equation in jump moments proves valid truncations stop at order 2 or need ∞ terms.

*Rules out counterexamples.* Rank \#11331. MSC 70L05 (Random vibrations in mechanics of particles and systems), 60J74. arXiv cond-mat.stat-mech, math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Kramers–Moyal expansion expresses a Markov master equation as an infinite differential series ∑ (−∂/∂x)ⁿ \[D⁽ⁿ⁾(x)p\] weighted by the n-th infinitesimal jump-moment coefficients D⁽ⁿ⁾.

**Problem.** By Pawula's theorem, positivity of the probability density forces any finite truncation of the Kramers–Moyal expansion to terminate at order 1 (deterministic) or order 2 (Fokker–Planck diffusion); higher finite truncations violate positivity.

**How the definition helps.** Organizing transition kernels by jump moments separates drift D⁽¹⁾ and diffusion D⁽²⁾ cleanly from genuine jump processes (our own). Cauchy–Schwarz inequalities on even moments then rule out any consistent 3rd- or higher finite-order PDE approximation automatically (our own).

**Wikipedia:** [Kramers–Moyal expansion](https://en.wikipedia.org/wiki/Kramers%E2%80%93Moyal_expansion). It says: “In stochastic processes, the Kramers–Moyal expansion refers to a Taylor series expansion of the master equation, and is named after Hans Kramers and José Enrique Moyal.”

**Sources:**

- R. F. Pawula, Approximation of the linear Boltzmann equation by the Fokker–Planck equation, Phys. Rev. 162 (1967) 186–188

### Kozai–Lidov vertical angular momentum couples inclination and eccentricity

**Remember:** Conserving L<sub>z</sub> = √(1 − e²) cos i forces inclined orbits to trade inclination for high eccentricity.

*Makes the theorem clean to state or prove.* Rank \#9646. MSC 70M20 (Orbital mechanics), 70F15, 85A05. arXiv astro-ph.EP, math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a hierarchical three-body system doubly averaged over both orbits, axial symmetry of the quadrupole potential conserves the Kozai–Lidov integral L<sub>z</sub> = √(1 − e²) cos i alongside the secular Hamiltonian.

**Problem.** Whenever initial mutual inclination exceeds the critical angle arccos√(3/5) ≈ 39.2°, circular orbits become unstable and undergo large periodic exchanges between inclination i and eccentricity e.

**How the definition helps.** Doubly averaging out both fast orbital phases reduces a three-body problem to an integrable 1-DOF system in (e, ω) parametrized by the single constant L<sub>z</sub> (our own). Conservation of √(1 − e²) cos i immediately forces e to surge whenever i drops (our own).

**Wikipedia:** [Kozai mechanism](https://en.wikipedia.org/wiki/Kozai_mechanism). It says: “This effect causes the orbit's argument of pericenter to oscillate about a constant value, which in turn leads to a periodic exchange between its eccentricity and inclination.”

**Sources:**

- Y. Kozai, Secular perturbations of asteroids with high inclination and eccentricity, Astron. J. 67 (1962) 591–598

### Singular-arc switching solves Goddard's optimal vertical rocket ascent in drag

**Remember:** Pontryagin's switching function splits Goddard's drag-gravity ascent into max thrust, singular arc, and coast.

*Makes the theorem clean to state or prove.* Rank \#12098. MSC 70P05 (Variable mass, rockets), 49K15. arXiv math.OC, physics.space-ph. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Goddard problem seeks the bounded thrust profile T(t) ∈ \[0, T<sub>max</sub>\] maximizing the peak vertical altitude of a variable-mass rocket climbing through gravity and velocity-dependent atmospheric drag.

**Problem.** Applying Pontryagin's maximum principle reveals that full-thrust-then-coast is suboptimal in dense atmosphere; the optimal trajectory follows a bang–singular–bang thrust law whose singular arc balances drag against gravity.

**How the definition helps.** Because thrust enters the dynamics linearly, the costate Hamiltonian defines a switching function whose vanishing over a time interval determines the singular thrust feedback algebraically by differentiating twice (our own). This turns an infinite-dimensional trajectory search into a three-phase boundary-value solve (our own).

**Wikipedia:** [Goddard problem](https://en.wikipedia.org/wiki/Goddard_problem). It says: “In rocketry, the Goddard problem is to optimize the peak altitude of a rocket, ascending vertically, and taking into account atmospheric drag and the gravitational field.”

**Sources:**

- A. E. Bryson and Y.-C. Ho, Applied Optimal Control (1975)

### Pontryagin costate Hamiltonians turn optimal steering into boundary-value flows

**Remember:** Lifting control to cotangent Hamiltonian H(x, p, u) makes optimal controls maximize H along Hamiltonian flow.

*Makes the theorem clean to state or prove.* Rank \#1340. MSC 70Q05 (Control of mechanical systems), 49K15, 37N35. arXiv math.OC, physics.class-ph. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a controlled system ẋ = f(x, u) minimizing ∫ L(x, u) dt over bounded controls u ∈ U, the Pontryagin Hamiltonian is H(x, p, u) = p · f(x, u) − p₀ L(x, u) on the cotangent bundle of states and costates.

**Problem.** By Pontryagin's maximum principle, every optimal mechanical trajectory solves Hamilton's equations for (x, p) with u\*(t) maximizing H(x(t), p(t), u) pointwise over U, capturing bang-bang thrust and torque bounds seamlessly.

**How the definition helps.** Classical Euler–Lagrange variations break at control boundary limits, whereas maximizing H over U handles closed control sets without differentiating in u (our own). Lifting to costates converts infinite-dimensional optimal control into a finite-dimensional two-point boundary value ODE (our own).

**Wikipedia:** [Pontryagin's maximum principle](https://en.wikipedia.org/wiki/Pontryagin%27s_maximum_principle), [Optimal control](https://en.wikipedia.org/wiki/Optimal_control). It says: “It states that it is necessary for any optimal control along with the optimal state trajectory to solve the so-called Hamiltonian system, which is a two-point boundary value problem, plus a maximum condition of the control Hamiltonian.”

**Sources:**

- L. S. Pontryagin et al., The Mathematical Theory of Optimal Processes (1962)

### Passivity storage functions keep interconnected mechanical systems stable

**Remember:** A nonnegative storage function H with Ḣ ≤ uᵀy makes negative-feedback interconnections automatically stable.

*True by definition.* Rank \#5347. MSC 70Q05 (Control of mechanical systems), 93D20. arXiv math.OC, cs.RO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A controlled mechanical system with input force u and collocated velocity output y is passive if there exists a nonnegative storage function H(x) satisfying the dissipation inequality Ḣ ≤ uᵀy.

**Problem.** Any parallel or negative-feedback interconnection of passive mechanical subsystems and passive controllers is automatically passive and Lyapunov stable, regardless of nonlinear stiffness or inertia complexity.

**How the definition helps.** Summing storage functions H₁ + H₂ cancels the power exchange u₁ᵀy₁ + u₂ᵀy₂ = 0 across a power-conserving negative-feedback port identically (our own). Total stored energy therefore serves as a ready-made Lyapunov function for the coupled system without linearizing (our own).

**Wikipedia:** [Passivity (engineering)](https://en.wikipedia.org/wiki/Passivity_%28engineering%29). It says: “control systems engineers will use passivity to refer to thermodynamically passive ones, which consume, but do not produce, energy.”

**Sources:**

- A. van der Schaft, L₂-Gain and Passivity Techniques in Nonlinear Control (2000)

### Shape-space geometric phases let zero-momentum bodies reorient via holonomy

**Remember:** Zero angular momentum defines a shape-space connection whose loop holonomy rotates a falling cat or satellite.

*Makes the theorem clean to state or prove.* Rank \#6241. MSC 70Q05 (Control of mechanical systems), 70G45. arXiv math.DG, physics.class-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a deformable body or multi-link spacecraft at zero angular momentum, the locked-inertia splitting defines a principal connection on configuration space over internal shape space, whose loop holonomy is a classical geometric phase.

**Problem.** Even with angular momentum fixed identically at zero, executing a closed cyclic deformation in shape space generates a net rigid-body rotation equal to the curvature holonomy of the loop (resolving the falling cat problem).

**How the definition helps.** Conservation of angular momentum imposes a non-integrable linear relation between body angular velocity and shape velocity, exactly defining horizontal lift for a connection (our own). Nonzero curvature of that connection turns cyclic internal shape controls into arbitrary 3D attitude reorientation (our own).

**Wikipedia:** [Falling cat problem](https://en.wikipedia.org/wiki/Falling_cat_problem), [Geometric phase](https://en.wikipedia.org/wiki/Geometric_phase), [Holonomy](https://en.wikipedia.org/wiki/Holonomy). It says: “The apparent contradiction with the law of conservation of angular momentum is resolved because the cat is not a rigid body, but instead is permitted to change its shape during the fall”

**Sources:**

- R. Montgomery, Gauge theory of the falling cat, Fields Inst. Commun. 1 (1993) 193–218

### Zero dynamics test whether hidden internal modes stay stable under tracking

**Remember:** Restricting to the output-zeroing manifold y ≡ 0 tests whether hidden internal mechanical modes stay stable.

*Rules out counterexamples.* Rank \#9675. MSC 70Q05 (Control of mechanical systems), 93C10. arXiv math.OC, cs.SY. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The zero dynamics of a nonlinear input-output system are the autonomous internal dynamics obtained by constraining the output identically to zero, y(t) ≡ 0, using the unique matching control input.

**Problem.** Input-output feedback linearization stabilizes the full mechanical system if and only if its zero dynamics are asymptotically stable (the nonlinear minimum-phase condition), ruling out hidden blow-up in flexible links or inverted pendula.

**How the definition helps.** Forcing y ≡ 0 isolates the unobserved state coordinates cleanly from the linearized output chain (our own). Inspecting this lower-dimensional autonomous manifold detects non-minimum-phase instability before deploying any tracking controller (our own).

**Wikipedia:** [Zero dynamics](https://en.wikipedia.org/wiki/Zero_dynamics). It says: “In mathematics and control theory, zero dynamics describes the internal behavior of a dynamic system when its outputs are constrained to zero through control inputs”

**Sources:**

- A. Isidori, Nonlinear Control Systems (1995)

### Recursive backstepping stabilizes strict-feedback mechanical chains step by step

**Remember:** Using each state as a virtual control extends a Lyapunov function one integrator at a time to torque.

*Makes the theorem clean to state or prove.* Rank \#9711. MSC 70Q05 (Control of mechanical systems), 93D15. arXiv math.OC, cs.SY. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Backstepping is a recursive design method for cascaded strict-feedback systems that stabilizes an inner subsystem using a virtual control and iteratively backs out a Lyapunov function and feedback law across each added integrator.

**Problem.** For actuated mechanical chains (such as motor-current-driven robots or aircraft attitude cascades), backstepping produces global stabilizing feedback without canceling useful stabilizing nonlinearities.

**How the definition helps.** At each integrator layer, adding ½(z<sub>i</sub> − α<sub>i</sub>)² to the previous Lyapunov function cancels cross terms cleanly with the next virtual control (our own). Global stabilization of a high-order nonlinear cascade reduces to elementary single-step algebra (our own).

**Wikipedia:** [Backstepping](https://en.wikipedia.org/wiki/Backstepping). It says: “Because of this recursive structure, the designer can start the design process at the known-stable system and "back out" new controllers that progressively stabilize each outer subsystem.”

**Sources:**

- M. Krstić, I. Kanellakopoulos, and P. Kokotović, Nonlinear and Adaptive Control Design (1995)

### Flat outputs turn nonlinear trajectory planning into algebra

**Remember:** Flat outputs express all states and inputs by derivatives alone, turning nonlinear path planning into algebra.

*Makes the theorem clean to state or prove.* Rank \#12522. MSC 70Q05 (Control of mechanical systems), 70B15. arXiv math.OC, cs.RO. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A nonlinear control system is differentially flat if there exists a flat output y such that every state and control input is an explicit algebraic function of y and finitely many of its time derivatives.

**Problem.** For a flat mechanical system (such as a wheeled robot, crane, or quadrotor), steering between arbitrary boundary states reduces to picking any smooth curve y(t) matching endpoint derivatives.

**How the definition helps.** Because the map from flat-output jets to states and inputs requires differentiation rather than integration, every sufficiently smooth curve y(t) automatically satisfies the nonlinear dynamics (our own). Boundary conditions on states become simple endpoint derivative constraints on a polynomial spline for y(t) (our own).

**Wikipedia:** [Flatness (systems theory)](https://en.wikipedia.org/wiki/Flatness_%28systems_theory%29). It says: “Flat systems have a (fictitious) flat output, which can be used to explicitly express all states and inputs in terms of the flat output and a finite number of its derivatives.”

**Sources:**

- Michel Fliess, Jean Lévine, Philippe Martin, and Pierre Rouchon, Flatness and defect of non-linear systems, Int. J. Control 61 (1995) 1327–1361

### Gauge covariant derivatives make local symmetry survive differentiation

**Remember:** Replacing ∂\_μ by D\_μ = ∂\_μ + A\_μ cancels local gauge derivatives so field Lagrangians stay gauge-invariant.

*True by definition.* Rank \#2020. MSC 70S15 (Yang-Mills and other gauge theories in mechanics of particles and systems). arXiv math-ph, hep-th. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A gauge covariant derivative D\_μ = ∂\_μ + A\_μ adds a connection field A\_μ whose gauge transformation cancels the derivative of the local gauge parameter, ensuring D\_μ φ transforms just like φ.

**Problem.** Replacing ordinary derivatives with D\_μ promotes any globally symmetric field Lagrangian to a locally gauge-invariant theory, and the commutator \[D\_μ, D\_ν\] yields a covariant field strength F<sub>μν</sub>.

**How the definition helps.** Ordinary differentiation of a locally transformed field g(x)φ(x) produces an unwanted term (∂\_μ g)φ (our own). Defining A\_μ to transform inhomogeneously cancels that derivative identically, so D\_μ φ transforms homogeneously and \[D\_μ, D\_ν\] acts algebraically as curvature (our own).

**Wikipedia:** [Gauge covariant derivative](https://en.wikipedia.org/wiki/Gauge_covariant_derivative). It says: “Ordinary differentiation of field components is not invariant under such gauge transformations, because they depend on the local frame. However, when gauge transformations act on fields and the gauge covariant derivative simultaneously, they preserve properties of theories that do not depend on frame choice”

**Sources:**

- C. N. Yang and R. L. Mills, Conservation of isotopic spin and isotopic gauge invariance, Phys. Rev. 96 (1954) 191–195

### Self-dual Yang–Mills instantons minimize Euclidean action in each sector

**Remember:** Splitting ∫\|F\|² into ½∫\|F ∓ \*F\|² ± 8π²\|k\| proves first-order self-dual instantons minimize action globally.

*Makes the theorem clean to state or prove.* Rank \#2651. MSC 70S15 (Yang-Mills and other gauge theories in mechanics of particles and systems), 53C07, 81T13. arXiv math-ph, hep-th. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Yang–Mills instanton is a finite-action classical solution of the four-dimensional Euclidean Yang–Mills equations whose curvature satisfies the first-order self-duality (or anti-self-duality) equation F = ±\*F.

**Problem.** Every self-dual connection automatically solves the second-order Yang–Mills equations and attains the absolute minimum action 8π²\|k\|/g² within its Pontryagin topological sector k.

**How the definition helps.** Completing the square rewrites the quadratic action as ∫\|F ∓ \*F\|² plus a topological Chern–Weil boundary term fixed solely by k (our own). Setting the square to zero immediately satisfies the variational minimum and cuts PDE order from second to first (our own).

**Wikipedia:** [Instanton](https://en.wikipedia.org/wiki/Instanton), [Yang–Mills theory](https://en.wikipedia.org/wiki/Yang%E2%80%93Mills_theory). It says: “An instanton is a classical solution to equations of motion with a finite, non-zero action, either in quantum mechanics or in quantum field theory. More precisely, it is a solution to the equations of motion of the classical field theory on a Euclidean spacetime.”

**Sources:**

- A. A. Belavin, A. M. Polyakov, A. S. Schwartz, and Yu. S. Tyupkin, Pseudoparticle solutions of the Yang–Mills equations, Phys. Lett. B 59 (1975) 85–87

### Topological charges conserve homotopy winding without continuous symmetry

**Remember:** Discrete homotopy degree Q ∈ ℤ of finite-energy fields stays conserved without any continuous symmetry.

*True by definition.* Rank \#3855. MSC 70S10 (Symmetries and conservation laws in mechanics of particles and systems), 70S20. arXiv math-ph, hep-th. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A topological charge (topological quantum number) is a discrete integer invariant—typically a winding number, degree, or Chern class—determined by the homotopy class of a finite-energy field's boundary values.

**Problem.** Because continuous finite-energy time evolution cannot jump between disconnected homotopy sectors, topological solitons (kinks, vortices, monopoles, skyrmions) are strictly conserved and stable without needing any continuous Lagrangian symmetry.

**How the definition helps.** Discreteness of homotopy invariants makes conservation a one-line consequence of continuity in time: an integer-valued continuous function of t must be constant (our own). Computing energy bounds in each sector then reduces stability to topology (our own).

**Wikipedia:** [Topological quantum number](https://en.wikipedia.org/wiki/Topological_quantum_number). It says: “a topological quantum number (also called topological charge) is any quantity, in a physical theory, that takes on only one of a discrete set of values, due to topological considerations.”

**Sources:**

- N. Manton and P. Sutcliffe, Topological Solitons (2004)

### Bogomolny energy completion reduces static soliton equations to first order

**Remember:** Completing static energy into a square plus topological charge Q cuts soliton PDEs from second to first order.

*Makes the theorem clean to state or prove.* Rank \#3905. MSC 70S20 (More general nonquantum field theories in mechanics of particles and systems), 70S15, 35Q56. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Bogomol'nyi–Prasad–Sommerfield (BPS) bound rewrites a static classical field energy functional as E = ∫ \|DΦ\|² + c\|Q\|, bounding energy from below by the topological charge Q.

**Problem.** Configurations saturating E = c\|Q\| obey first-order Bogomolny equations, automatically solve the full second-order Euler–Lagrange equations, and form stable multi-soliton moduli spaces with zero static inter-soliton force.

**How the definition helps.** Completing the square transfers the cross term into an exact total divergence whose integral depends only on boundary topology Q (our own). Vanishing of the remaining square then certifies a global energy minimum and halves the differential order of the field equations (our own).

**Wikipedia:** [Bogomol'nyi–Prasad–Sommerfield bound](https://en.wikipedia.org/wiki/Bogomol%27nyi%E2%80%93Prasad%E2%80%93Sommerfield_bound). It says: “Saturating this bound, meaning the energy of the configuration equals the bound, leads to a simplified set of first-order partial differential equations known as the Bogomolny equations.”

**Sources:**

- E. B. Bogomol'nyi, The stability of classical solutions, Sov. J. Nucl. Phys. 24 (1976) 449–454

### Jet bundles and variational bicomplexes make field variations algebraic

**Remember:** Lifting fields to jet coordinates splits d = d<sub>H</sub> + d<sub>V</sub>, turning Euler–Lagrange and Noether into cohomology.

*Makes the theorem clean to state or prove.* Rank \#4522. MSC 70S05 (Lagrangian formalism and Hamiltonian formalism in mechanics of particles and systems), 58A20. arXiv math-ph, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The k-th jet bundle JᵏE promotes field values and partial derivatives up to order k to independent fiber coordinates, on which exterior forms split into horizontal spacetime and vertical field differentials (the variational bicomplex).

**Problem.** In the variational bicomplex, the global first variation formula, Euler–Lagrange operator, inverse variational problem, and Noether's theorem become exact coordinate-free cohomological identities.

**How the definition helps.** Treating partial derivatives as independent coordinates converts nonlinear PDEs into finite-dimensional submanifolds of JᵏE and turns integration by parts into exactness of horizontal differentials d<sub>H</sub> (our own). Global topological obstructions to Lagrangians then read off directly from bicomplex cohomology (our own).

**Wikipedia:** [Variational bicomplex](https://en.wikipedia.org/wiki/Variational_bicomplex), [Jet bundle](https://en.wikipedia.org/wiki/Jet_bundle). It says: “The variational bicomplex is a cochain complex of the differential graded algebra of exterior forms on jet manifolds of sections of a fiber bundle. Lagrangians and Euler–Lagrange operators on a fiber bundle are defined as elements of this bicomplex.”

**Sources:**

- I. M. Anderson, Introduction to the variational bicomplex, Contemp. Math. 132 (1992) 51–73

### Target-manifold sigma models encode nonlinear field constraints geometrically

**Remember:** Fields taking values in a curved target manifold encode nonlinear constraints and symmetries as harmonic maps.

*Makes the theorem clean to state or prove.* Rank \#5389. MSC 70S20 (More general nonquantum field theories in mechanics of particles and systems), 58E20. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A classical sigma model defines a field as a map φ: M → (N, h) from spacetime into a fixed Riemannian target manifold N (such as a sphere or Lie group) with Dirichlet action ½ ∫ h<sub>ab</sub>(φ) ∂\_μφᵃ ∂<sup>μφᵇ</sup> dⁿx.

**Problem.** Field equations become the intrinsic harmonic-map (wave-map) equations whose symmetries and topological solitons are determined directly by the isometries and homotopy groups of the target manifold N.

**How the definition helps.** Encoding algebraic constraints like \|n(x)\|² = 1 intrinsically as a curved target sphere eliminates Lagrange multipliers and preserves global symmetry transparently (our own). Target curvature then drives all nonlinear self-interactions geometrically (our own).

**Wikipedia:** [Sigma model](https://en.wikipedia.org/wiki/Sigma_model), [Non-linear sigma model](https://en.wikipedia.org/wiki/Non-linear_sigma_model). It says: “In physics, a sigma model is a field theory that describes the field as a point particle confined to move on a fixed manifold. This manifold can be taken to be any Riemannian manifold, although it is most commonly taken to be either a Lie group or a symmetric space.”

**Sources:**

- W. J. Zakrzewski, Low Dimensional Sigma Models (1989)

### Derrick scaling rules out pure scalar 3D solitons and motivates Skyrme terms

**Remember:** Dilation x → λx forbids 3D scalar solitons by Derrick's theorem unless a quartic Skyrme term balances scaling.

*Rules out counterexamples.* Rank \#7153. MSC 70S20 (More general nonquantum field theories in mechanics of particles and systems), 35Q51. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Derrick's scaling test evaluates static energy E(λ) = E₂(λ) + E₀(λ) under spatial dilation φ\_λ(x) = φ(λx), while the Skyrme model adds a four-derivative stabilizer E₄ scaling as λ<sup>4−d</sup>.

**Problem.** By Derrick's theorem, no nontrivial stationary localized soliton exists for standard quadratic scalar fields in d ≥ 3 spatial dimensions, whereas adding the quartic Skyrme term balances λ⁻¹ against λ⁺¹ in d = 3 to stabilize topological skyrmions.

**How the definition helps.** Stationarity under spatial rescaling requires dE/dλ\|<sub>λ=1</sub> = (2 − d)E₂ − d E₀ = 0, which has no positive solution when d ≥ 3 (our own). Including a four-derivative term with positive scaling exponent (+1 in 3D) restores a stable energy minimum at finite soliton radius (our own).

**Wikipedia:** [Derrick's theorem](https://en.wikipedia.org/wiki/Derrick%27s_theorem), [Skyrmion](https://en.wikipedia.org/wiki/Skyrmion). It says: “Derrick's theorem is an argument by physicist G. H. Derrick which shows that stationary localized solutions to a nonlinear wave equation or nonlinear Klein–Gordon equation in spatial dimensions three and higher are unstable.”

**Sources:**

- G. H. Derrick, Comments on nonlinear wave equations as models for elementary particles, J. Math. Phys. 5 (1964) 1252–1254

### Metric variation makes the Hilbert stress tensor symmetric

**Remember:** Defining T<sub>ab</sub> by varying matter action in symmetric g<sup>ab</sup> makes T automatically symmetric and gauge-invariant.

*True by definition. Confidence: medium.* Rank \#8627. MSC 70S05 (Lagrangian formalism and Hamiltonian formalism in mechanics of particles and systems), 83C40, 81T13. arXiv gr-qc, hep-th. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Hilbert stress tensor T is the derivative of the matter action S with respect to the metric, with matter fields fixed. It is the symmetric tensor with δS = −½∫Tₐᵦ δgᵃᵇ dvol<sub>g</sub> for every compactly supported symmetric variation δgᵃᵇ of the inverse metric.

**Problem.** The Hilbert stress tensor is symmetric. If the matter action is gauge invariant for every metric and gauge transformations do not involve the metric, the tensor is also gauge invariant.

**How the definition helps.** Symmetry holds by construction, because the derivative acts only on symmetric variations (our own). Gauge-related fields give equal actions for every metric, and differentiating this identity in the metric gives equal stress tensors (our own).

**Wikipedia:** [Stress–energy tensor](https://en.wikipedia.org/wiki/Stress%E2%80%93energy_tensor). It says: “This is symmetric and gauge-invariant.”

**Sources:** none listed.

### Belinfante–Rosenfeld superpotentials symmetrize canonical stress tensors cleanly

**Remember:** Adding a superpotential divergence ∂\_λ B<sup>λμν</sup> symmetrizes Noether's stress tensor while keeping all charges.

*Makes the theorem clean to state or prove.* Rank \#8672. MSC 70S10 (Symmetries and conservation laws in mechanics of particles and systems), 70S05. arXiv math-ph, hep-th. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Belinfante–Rosenfeld tensor modifies the canonical Noether stress–energy tensor T<sup>μν</sup> by adding ½ ∂\_λ(S<sup>μνλ</sup> + S<sup>νμλ</sup> − S<sup>λνμ</sup>), where S<sup>μνλ</sup> is the intrinsic spin current.

**Problem.** The improved tensor T<sub>B</sub><sup>μν</sup> is simultaneously symmetric, locally conserved (∂\_μ T<sub>B</sub><sup>μν</sup> = 0), yields the exact same total energy-momentum and angular-momentum charges, and matches the metric Hilbert stress tensor.

**How the definition helps.** Because the added superpotential is antisymmetric in its first two indices, its divergence ∂\_μ ∂\_λ B<sup>λμν</sup> vanishes identically and its spatial integral reduces to a vanishing surface term (our own). Meanwhile its antisymmetric part cancels T<sup>νμ</sup> − T<sup>μν</sup> = ∂\_λ S<sup>λμν</sup> identically (our own).

**Wikipedia:** [Belinfante–Rosenfeld stress–energy tensor](https://en.wikipedia.org/wiki/Belinfante%E2%80%93Rosenfeld_stress%E2%80%93energy_tensor). It says: “the Belinfante–Rosenfeld tensor is a modification of the stress–energy tensor that is constructed from the canonical stress–energy tensor and the spin current so as to be symmetric yet still conserved.”

**Sources:**

- F. J. Belinfante, On the current and the density of the electric charge, the energy, the linear momentum and the angular momentum of arbitrary fields, Physica 7 (1940) 449–474

### Conformally symplectic rescaling gives Chaplygin volume

**Remember:** If exp(φ)Ω is closed on a 2m-D Chaplygin space, rescaling time makes it Hamiltonian and preserves exp((m−1)φ)Ωᵐ.

*Makes the theorem clean to state or prove.* Rank \#13527. MSC 70F25 (Nonholonomic systems related to the dynamics of a system of particles), 37J60. arXiv math-ph, math.DS. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The reduced phase space of a Chaplygin system, a nonholonomic system with symmetry, carries a nondegenerate two-form Ω. The dynamics X satisfies Ω(X, ·) = dH for the energy H. A function φ of position makes Ω conformally symplectic if exp(φ)Ω is closed.

**Problem.** If φ makes Ω conformally symplectic in dimension 2m, the reduced flow preserves exp((m − 1)φ)Ωᵐ. Here Ωᵐ is the exterior product of m copies of Ω.

**How the definition helps.** Since exp(φ)Ω is closed and nondegenerate, it is symplectic, and exp(−φ)X is its Hamiltonian field for H (our own). That field preserves the Liouville volume exp(mφ)Ωᵐ of exp(φ)Ω (our own). Multiplying a field by the positive function exp(φ) divides its invariant density by exp(φ), giving the stated volume (our own). The paper’s φ-simplicity condition makes exp(φ)Ω closed (our own).

**Paper or page:** [Projective geodesic extensions by conformal modifications in nonholonomic mechanics](https://arxiv.org/abs/2509.15863v1). It says: “If the system is φ-simple, the reduced Chaplygin equations have an invariant volume form”

**Sources:**

- [Projective geodesic extensions by conformal modifications in nonholonomic mechanics](https://arxiv.org/abs/2509.15863v1)

### Hitchin spectral curves linearize integrable mechanics on Jacobians

**Remember:** Encoding a Lax matrix's eigenvalues in an algebraic spectral curve linearizes integrable flows on its Jacobian.

*Makes the theorem clean to state or prove.* Rank \#6582. MSC 70G55 (Algebraic geometry methods for problems in mechanics), 14H70. arXiv math.AG, nlin.SI. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** In a Hitchin integrable system on the cotangent bundle of the moduli space of principal bundles over a Riemann surface, the spectral curve is the algebraic characteristic curve det(Φ − λ I) = 0 of the Higgs field Φ.

**Problem.** The coefficients of the spectral curve form a complete commuting set of algebraic Hamiltonians, and each regular fiber is an Abelian variety (the curve's Jacobian or Prym variety) on which the flows move linearly.

**How the definition helps.** Reinterpreting the eigenspace of the parameter-dependent Lax matrix as a line bundle over the spectral curve identifies the phase-space fiber with a Jacobian torus (our own). Almost all classical algebraic integrable tops and Calogero–Moser models arise as special or degenerate Hitchin systems (our own).

**Wikipedia:** [Hitchin system](https://en.wikipedia.org/wiki/Hitchin_system). It says: “In mathematics, the Hitchin integrable system is an integrable system depending on the choice of a complex reductive group and a compact Riemann surface, introduced by Nigel Hitchin in 1987. Almost all integrable systems of classical mechanics can be obtained as particular cases of the Hitchin system”

**Sources:**

- N. Hitchin, Stable Bundles and Integrable Systems, Duke Math. J. (1987)

### The Painlevé property screens mechanical ODEs for algebraic integrability

**Remember:** Demanding that all movable complex-time singularities are poles excludes branch-point chaos and singles out integrable tops.

*Rules out counterexamples.* Rank \#8977. MSC 70G55 (Algebraic geometry methods for problems in mechanics), 34M55. arXiv nlin.SI, math.CA. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An analytic differential equation has the Painlevé property if every movable singularity (whose location depends on initial conditions) of its complex-time solutions is an isolated pole, with no movable branch points or essential singularities.

**Problem.** Testing for formal Laurent series with integer resonances immediately eliminates generic chaotic mechanical parameters and identifies algebraically integrable cases such as the Kovalevskaya top.

**How the definition helps.** Complexified solutions of algebraically completely integrable systems are meromorphic functions on Abelian varieties, so their only movable singularities are poles (our own). Conversely, finding logarithmic or fractional movable branch points in a formal series expansion signals obstruction to algebraic integrability (our own).

**Wikipedia:** [Painlevé transcendents](https://en.wikipedia.org/wiki/Painlev%C3%A9_transcendents). It says: “In mathematics, Painlevé transcendents are solutions to certain nonlinear second-order ordinary differential equations in the complex plane with the Painlevé property (the only movable singularities are poles), but which are not generally solvable in terms of elementary functions.”

**Sources:**

- M. Adler, P. van Moerbeke, and P. Vanhaecke, Algebraic Integrability, Painlevé Geometry and Lie Algebras (2004)

### Nekhoroshev steepness traps actions for exponentially long times

**Remember:** Requiring H<sub>0</sub>(I) to be convex or steep blocks fast drift along resonances, confining all orbits for time exp(c ε<sup>−a</sup>).

*Rules out counterexamples.* Rank \#4855. MSC 70H08 (Nearly integrable Hamiltonian systems, KAM theory), 37J40, 70K65. arXiv math.DS, math-ph. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An unperturbed integrable Hamiltonian H<sub>0</sub>(I) is steep (a quantitative generalization of strict convexity) if its gradient cannot vanish too rapidly along any affine subspace of action space.

**Problem.** By Nekhoroshev's theorem, every trajectory of a small analytic perturbation H<sub>0</sub>(I) + ε H<sub>1</sub>(I, θ) of a steep Hamiltonian stays within O(ε<sup>b</sup>) of its initial actions for an exponentially long time \|t\| ≤ T<sub>0</sub> exp(c ε<sup>−a</sup>).

**How the definition helps.** Resonant normal forms push the remainder to exponentially small size O(exp(−c ε<sup>−a</sup>)) in an optimal truncation order, while steepness forces resonant drift planes to cross energy surfaces transversely (our own). Together, energy conservation and geometry arrest fast escape even inside the Arnold web (our own).

**Wikipedia:** [Nekhoroshev estimates](https://en.wikipedia.org/wiki/Nekhoroshev_estimates). It says: “The Nekhoroshev estimates are an important result in the theory of Hamiltonian systems concerning the long-time stability of solutions of integrable systems under a small perturbation of the Hamiltonian. The Nekhoroshev estimates tell us that, nonetheless, all solutions stay close to their integrable counterparts for an exponentially long time.”

**Sources:**

- N. N. Nekhoroshev, An Exponential Estimate of the Time of Stability of Nearly-Integrable Hamiltonian Systems (1977)

### Coisotropic constraint leaves give canonical relations

**Remember:** Pairing points on the same characteristic leaf of a coisotropic surface yields a Lagrangian canonical relation.

*Makes the theorem clean to state or prove.* Rank \#13494. MSC 70H45 (Constrained dynamics, Dirac's theory of constraints), 53D12. arXiv math-ph. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A coisotropic surface in phase space contains every direction symplectically perpendicular to its tangent space, and these directions sweep out leaves. The relation pairs two points exactly when they lie on one leaf, which means they have the same image in the space of leaves (our own).

**Problem.** Suppose the leaves form a smooth space and the projection onto it has surjective derivative everywhere. In finite dimensions the relation is then Lagrangian: it has half the product dimension, and the difference of the two forms vanishes on it.

**How the definition helps.** Paired points have the same image, so both factors give the same reduced form and the difference vanishes (our own). The work is proving that the restricted form comes from the space of leaves (our own). For codimension k in dimension 2n, the first point has 2n − k free dimensions and its partner k more, giving 2n (our own).

**Paper or page:** [Constrained systems, generalized Hamilton-Jacobi actions, and quantization](https://arxiv.org/abs/2012.13270v3). It says: “If M is finite-dimensional, then L is lagrangian, hence a canonical relation from M to itself.”

**Sources:**

- [Constrained systems, generalized Hamilton-Jacobi actions, and quantization](https://arxiv.org/abs/2012.13270v3)

### Moduli stacks of connections restore Yang–Mills locality

**Remember:** Recording gauge isomorphisms in a stack of G-connections lets local Yang–Mills fields glue across bundles.

*True by definition. Confidence: medium.* Rank \#13475. MSC 70S15 (Yang-Mills and other gauge theories in mechanics of particles and systems), 81T13, 18F20. arXiv math-ph, math.DG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The stack of G-connections assigns to each open set U a groupoid, a category whose maps are all invertible. Its objects are the principal G-bundles with connection on U, and its maps are the connection-preserving isomorphisms. Unlike a sheaf of sets, it keeps these gauge isomorphisms, so local fields glue along overlap isomorphisms satisfying the cocycle identity on triple overlaps.

**Problem.** On any open cover of X, compatible local Yang–Mills fields glue in the stack of G-connections, including fields on nontrivial bundles, the nonzero instanton sectors. No ordinary field bundle represents this gluing of configurations and their gauge isomorphisms.

**How the definition helps.** Descent glues the local bundles and connections along the chosen overlap isomorphisms (our own). Those isomorphisms carry the transition data, so a nontrivial instanton sector appears even when every local bundle is trivial (our own). Ordinary sections form a sheaf of sets, so they forget the isomorphisms and cannot record the sector (our own).

**nLab:** [field (physics)](https://ncatlab.org/nlab/show/field+%28physics%29), [field bundle](https://ncatlab.org/nlab/show/field+bundle). It says: “In summary: there cannot be a fiber bundle such that its sheaf of local sections is the sheaf of configurations of the Yang-Mills field. But there is a fiber 2-bundle whose stack of sections is the stack of configurations of the Yang-Mills field.”

**Sources:**

- [Marco Benini, Claudio Dappiaggi, Alexander Schenkel, Quantized Abelian principal connections on Lorentzian manifolds, Communications in Mathematical Physics 330 (2014) 123–152, arXiv:1303.2515](https://arxiv.org/abs/1303.2515)
- [Marco Benini, Alexander Schenkel, Richard J. Szabo, Homotopy colimits and global observables in Abelian gauge theory, Letters in Mathematical Physics 105 (2015) 1193–1222, arXiv:1503.08839](https://arxiv.org/abs/1503.08839)
