# AXIS · Applied Engineering & Physical Systems Platform

An interactive, rigorous engineering learning platform designed for engineers brushing up on forgotten fundamentals and applying physical laws to real-world engineering problem solving.

Structured similarly to the clean, zero-bloat architecture of [`streamlinkinbox/Language`](https://github.com/streamlinkinbox/Language), AXIS features a minimalist, high-contrast engineering workbench UI with zero emojis, full SVG/Canvas simulation engines, real mathematical notation breakdowns, and practical design problem solving.

---

## Key Principles & Engineering Rigor

- **True Mathematical Physics**: Every diagram and simulation is derived from governing differential equations and continuum mechanics (Navier-Stokes, Maxwell, Euler-Bernoulli, Kutzbach mobility, Rankine earth pressure, Pacejka vehicle dynamics). No qualitative cartoons or technician oversimplifications.
- **Direct Physics-Grounded Math**: Abstract notation (quantifiers $\forall, \exists$, set builder, Boolean logic, vector del operator $\nabla$, Einstein summation $\sigma_{ij} = C_{ijkl} \epsilon_{kl}$, complex phasors $e^{j\omega t}$) is taught directly through concrete physical engineering systems.
- **Interactive Visualizers**: High-DPI Canvas and vector visualizers with sliders, real-time recalculation of engineering telemetry (e.g. Reynolds number, cutoff frequency, transmission angle, safety factor, understeer gradient).
- **Practical Real-World Problem Solving**: Authentic engineering design scenarios with numerical input verification against tight tolerances and collapsible step-by-step mathematical derivations.
- **No Emojis & Clean Professional Aesthetics**: Crisp technical typography (`Inter`, `JetBrains Mono`), dark OLED / blueprint / draftsman light modes, Material Symbols and technical SVG icons.

---

## Curriculum Tracks (84 In-Depth Lessons + 10 Projects)

### 1. Modern Electronics & Hardware Design (10 Lessons)
1. **Kirchhoff's Laws & DC Nodal Analysis**: Formulation of nodal conductance matrices $\mathbf{G} \mathbf{v} = \mathbf{i}$, branch current rails, and ground stability.
2. **Capacitance & RC Transient Differential Response**: Electrostatic field energy storage, displacement current, and rail decoupling capacitor sizing.
3. **Inductance, Magnetic Storage & RL Switching Transients**: Lenz's law, inductive back-EMF spikes ($V_L = -L di/dt$), and flyback diode selection.
4. **AC Phasors & Complex Impedance**: Complex plane vectors ($Z = R + j\omega L - j/\omega C$), phase angle $\phi$, and power factor correction.
5. **RLC Resonant Filters & Quality Factor $Q$**: Second-order bandpass transfer functions, half-power bandwidth, and resonant peaking.
6. **Semiconductor Diodes & Full-Wave Rectification**: Shockley PN junction equation, reservoir capacitor sizing, and peak-to-peak ripple voltage.
7. **BJT & MOSFET Switching Dynamics**: Gate charge $Q_g$, channel $R_{DS(on)}$, gate drive resistor sizing, and thermal conduction/switching losses.
8. **Operational Amplifiers**: Golden rules under negative feedback, inverting/non-inverting gains, and gain-bandwidth product (GBWP).
9. **Power Rails: LDO vs Buck Switching Regulators**: Inductor volt-second balance, duty cycle $D = V_{out}/V_{in}$, ripple current $\Delta I_L$, and efficiency.
10. **Track Project: Low-Noise Sensor Frontend Circuit**: Multi-stage conditioning with active filtering, instrumentation gain, and regulated power.

### 2. Mechanisms & Kinematics (8 Lessons)
1. **Degrees of Freedom & Kutzbach-Grübler Mobility**: Planar mobility criterion $M = 3(n-1) - 2j_1 - j_2$ for lower and higher kinematic pairs.
2. **Grashof Four-Bar Linkage Kinematics**: Loop closure vector equations, Freudenstein analytical solver, Grashof condition ($s + l \le p + q$), and transmission angle $\mu$.
3. **Crank-Slider Engine Kinematics**: Piston displacement, velocity, and acceleration expansions with secondary harmonic shaking forces ($\lambda = r/l$).
4. **Epicyclic (Planetary) Gear Trains**: Willis relative motion equation $(\omega_s - \omega_c)/(\omega_r - \omega_c) = -N_r/N_s$ and coaxial reduction ratios.
5. **Cam-Follower Motion Profiles & Jerk**: Simple harmonic vs cycloidal motion profiles, eliminating infinite jerk ($j = da/dt$) at dwell boundaries.
6. **Geneva Mechanism & Intermittent Indexing**: Maltese cross geometry, tangential pin engagement, and dwell-to-motion time ratios.
7. **Quick-Return Mechanisms**: Whitworth and slotted-link linkages, forward cutting stroke vs rapid return time ratio $Q = \alpha / \beta$.
8. **Track Project: Kinematic Pick-and-Place Transfer Linkage**: Synthesizing 4-bar linkage dimensions for straight-line dwell and minimum transmission angle $\mu \ge 45^\circ$.

### 3. Aerodynamics & Fluid Mechanics (10 Lessons)
1. **Fluid Hydrostatics & Differential Manometry**: Hydrostatic equation $dP/dz = -\rho g$ and multi-fluid U-tube manometers.
2. **Continuity & Bernoulli's Principle**: Streamtube mass conservation and static vs dynamic pressure exchange in Venturi constrictions.
3. **Viscosity, Reynolds Number & Boundary Layers**: Laminar Blasius solution vs turbulent $1/7$th power law profiles and transition location.
4. **NACA Airfoil Geometry & Surface Pressure Distribution**: Camber lines, thickness distributions, and integrating $C_p = 1 - (V/V_\infty)^2$ for sectional lift.
5. **Circulation & Kutta-Joukowski Lift Theorem**: Vortex circulation $\Gamma = \oint \vec{V} \cdot d\vec{s}$, Kutta condition, and section lift $L' = \rho_\infty V_\infty \Gamma$.
6. **Aerodynamic Drag Polar & Induced Drag**: Zero-lift parasite drag $C_{D0}$, wingtip trailing vortices, aspect ratio $AR$, and Oswald efficiency $e$.
7. **Compressible Flow, Mach Number & Normal Shocks**: Speed of sound $a = \sqrt{\gamma R T}$, Rankine-Hugoniot shock relations, static pressure jump, and total pressure loss.
8. **Pipe Flow Friction: Darcy-Weisbach & Colebrook-Moody**: Friction head loss $h_f = f(L/D)(V^2/2g)$ and Moody diagram relative roughness $\epsilon/D$.
9. **Hydraulic Turbomachinery & Cavitation**: Centrifugal pump Euler head, system curve intersection, and Net Positive Suction Head ($NPSH_A > NPSH_R$).
10. **Track Project: Subsonic Transport Wing Optimization**: Sizing wing area $S$, aspect ratio $AR$, and cruise angle of attack for maximum $(L/D)_{max}$ with stall margins.

### 4. Magnetism & Maxwell's Equations (8 Lessons)
1. **Coulomb's Law & Gauss's Law for Electrostatics**: $\nabla \cdot \mathbf{E} = \rho / \epsilon_0$, radial fields, and coaxial dielectric breakdown stress.
2. **Biot-Savart Law & Gauss's Law for Magnetism**: $\nabla \cdot \mathbf{B} = 0$, continuous solenoidal fields, and finite/infinite solenoid flux density.
3. **Faraday's Law of Induction & Lenz's Law**: $\nabla \times \mathbf{E} = -\partial \mathbf{B}/\partial t$, induced non-conservative electric fields, and transformer EMF.
4. **Ampere-Maxwell Law & Displacement Current**: Maxwell displacement current density $\mathbf{J}_D = \epsilon_0 \partial \mathbf{E}/\partial t$ and charge conservation.
5. **Electromagnetic Wave Propagation & Poynting Vector**: Wave equation $\nabla^2 \mathbf{E} = \mu_0 \epsilon_0 \partial^2 \mathbf{E}/\partial t^2$, wave impedance $\eta_0 \approx 377\ \Omega$, and power flux $\mathbf{S} = \mathbf{E} \times \mathbf{H}$.
6. **Magnetic Circuits, Reluctance & Core Saturation**: Hopkinson's law $\mathcal{F} = \Phi \mathcal{R}$, air-gap reluctance, and preventing ferromagnetic saturation $B_{sat}$.
7. **Coaxial Transmission Lines & Characteristic Impedance**: Distributed parameters $L', C'$, wave impedance $Z_0 = \sqrt{L'/C'}$, and reflection coefficient $\Gamma$.
8. **Track Project: High-Frequency Pulse Transformer Design**: Volt-second saturation limit and minimum primary turns for switched-mode power supplies.

### 5. Waves, Acoustics & Optical Systems (8 Lessons)
1. **1D Classical Wave Equation & Phase Velocity**: $\partial^2 y/\partial t^2 = v^2 \partial^2 y/\partial x^2$, string tension vs linear density $v = \sqrt{T/\mu}$.
2. **Acoustic Pressure & Sound Pressure Level (SPL)**: Logarithmic decibel scale $L_p = 20 \log_{10}(p_{rms}/p_0)$, reference threshold $p_0 = 20\ \mu\text{Pa}$, and acoustic impedance.
3. **Doppler Effect in Acoustics & Radar**: Wavefront compression, observed frequency shifts, and supersonic Mach shock cone angle $\sin\mu = 1/M$.
4. **Geometric Optics: Snell's Law & Total Internal Reflection**: Refractive index, critical angle $\theta_c = \arcsin(n_2/n_1)$, and optical fiber numerical aperture $NA$.
5. **Wave Optics: Interference & Diffraction Envelopes**: Young's double-slit, single-slit Fraunhofer diffraction, and the Rayleigh resolution criterion $\theta_{min} = 1.22 \lambda / D$.
6. **Wave Polarization & Malus's Law**: Linear/circular polarization states, Malus transmission $I = I_0 \cos^2\theta$, and Brewster's polarizing angle.
7. **Track Project: Optical Fiber Link Budget & Dispersion**: Attenuation losses (dB/km), connector budgets, and chromatic dispersion pulse broadening limits.

### 6. Quantum Theory & Particle Physics (8 Lessons)
1. **Blackbody Radiation & Planck's Quantization**: Ultraviolet catastrophe resolution, spectral energy density, Wien's displacement law $\lambda_{max} T = b$, and quanta $E = h\nu$.
2. **Photoelectric Effect & Stopping Potential**: Einstein equation $K_{max} = e V_0 = h\nu - \Phi$ and threshold work functions.
3. **De Broglie Wavelength & Electron Diffraction**: Matter waves $\lambda = h/p$ and Transmission Electron Microscope (TEM) resolving power.
4. **Heisenberg Uncertainty Principle**: Non-commuting observables $\Delta x \Delta p \ge \hbar/2$, zero-point energy, and quantum confinement.
5. **Schrödinger Equation & 1D Infinite Potential Well**: Stationary eigenstates $\psi_n(x)$, probability density $|\psi|^2$, and energy levels $E_n = n^2 \pi^2 \hbar^2 / (2mL^2)$.
6. **Quantum Tunneling & Finite Barrier Transmission**: Evanescent wave decay $\kappa = \sqrt{2m(V_0 - E)/\hbar^2}$ and transmission coefficient $T \approx e^{-2\kappa a}$.
7. **The Standard Model & Relativistic Kinematics**: Quarks, leptons, gauge bosons, Higgs mechanism, and invariant mass $E^2 = (pc)^2 + (m_0 c^2)^2$.
8. **Track Project: Scanning Tunneling Microscope (STM) Sensor**: Exponential tunneling current sensitivity per 0.1 nm tip displacement.

### 7. Mathematical Engineering Notation & Discrete Logic (8 Lessons)
1. **Formal Logic Quantifiers & Engineering Specifications**: Universal ($\forall$), existential ($\exists$) quantifiers, predicates, implications, and safety bounds.
2. **Set Theory, Boolean Algebra & Karnaugh Maps**: De Morgan's duality laws, minterm groupings, and combinational logic minimization into NAND implementations.
3. **Vector Calculus: Gradient (∇), Divergence & Curl**: Del operator $\nabla$, steepest ascent, flux source density ($\nabla \cdot \mathbf{F}$), and microscopic vorticity ($\nabla \times \mathbf{F}$).
4. **Summation (∑), Product (∏) & Index Notation**: Compact algebraic notations, Kronecker delta $\delta_{ij}$, and Einstein summation convention in tensor mechanics.
5. **Finite State Machines & Transition Graphs**: Deterministic FSM 5-tuple $(Q, \Sigma, \delta, q_0, F)$, state transition matrices, and sequential automation controllers.
6. **Complex Exponentials & Frequency Domain Phasors**: Euler's identity $e^{j\theta} = \cos\theta + j\sin\theta$ and differentiation operator mapping $d/dt \leftrightarrow j\omega$.
7. **Eigenvalues, Eigenvectors & Dynamic Stability**: Characteristic equation $\det(\mathbf{A} - \lambda \mathbf{I}) = 0$ and state-space asymptotic stability.
8. **Track Project: Formal Safety Interlock Verification**: Mathematical proof of fail-safe invariants in dual-redundant emergency trip logic.

### 8. Statics & Mechanics of Materials (8 Lessons)
1. **Free Body Diagrams & Static Equilibrium**: Newton-Euler equilibrium $\sum \mathbf{F} = 0, \sum \mathbf{M} = 0$ and pin/roller/fixed support reactions.
2. **Planar Trusses: Method of Joints & Sections**: Two-force axial member equilibrium, tension vs compression, and zero-force member screening.
3. **Stress-Strain Tensor, Hooke's Law & Poisson's Ratio**: Normal stress $\sigma$, shear stress $\tau$, Young's modulus $E$, lateral strain $\nu$, and shear modulus $G$.
4. **Shear Force & Bending Moment Diagrams (SFD & BMD)**: Differential relationships $dV/dx = -w(x)$, $dM/dx = V(x)$, zero-shear crossover, and maximum moment peaks.
5. **Euler-Bernoulli Beam Bending & Section Modulus**: Neutral axis, flexure formula $\sigma = -My/I$, second moment of area $I$, and section modulus $S$.
6. **Torsion of Circular Shafts & Polar Moment $J$**: Radial shear stress distribution $\tau = Tr/J$, polar moment $J = \pi d^4/32$, and angle of twist $\theta = TL/(GJ)$.
7. **Mohr's Circle for 2D Plane Stress**: Stress transformation tensor, center $\sigma_{avg}$, radius $R$, principal stresses $\sigma_1, \sigma_2$, and maximum shear $\tau_{max}$.
8. **Track Project: Overhead Crane Gantry Sizing**: Sizing wide-flange girders against flexure and support columns against Euler buckling ($P_{cr} = \pi^2 E I / (KL)^2$).

### 9. Civil Engineering: Soil, Steel & Concrete (8 Lessons)
1. **Soil Phase Relationships: Void Ratio, Porosity & Moisture**: Three-phase volume-mass block, degree of saturation $S_r$, and dry unit weight $\gamma_d$.
2. **Soil Shear Strength: Mohr-Coulomb Criterion**: Terzaghi effective stress $\sigma' = \sigma - u$, cohesion $c'$, friction angle $\phi'$, and liquefaction.
3. **Lateral Earth Pressure on Retaining Walls: Rankine Theory**: Active coefficient $K_a = \tan^2(45^\circ - \phi'/2)$, passive coefficient $K_p$, and overturning thrust $P_a$.
4. **Structural Steel Design: Yielding & Plastic Moment ($M_p$)**: Elastic modulus $S$ vs plastic modulus $Z$, plastic moment $M_p = F_y Z$, and shape factor $\xi = Z/S$.
5. **Reinforced Concrete: Singly Reinforced Beams & Whitney Block**: Concrete compressive strength $f'_c$, equivalent rectangular stress block ($0.85 f'_c a b$), and nominal flexural strength $M_n$.
6. **Reinforced Concrete Shear Design & Transverse Stirrups**: Diagonal tension cracking at 45°, concrete shear capacity $V_c = 0.17 \lambda \sqrt{f'_c} b_w d$, and stirrup tie spacing $s$.
7. **Soil Consolidation & Terzaghi 1D Settlement**: Primary consolidation settlement $S_c = [C_c H / (1 + e_0)] \log_{10}[(\sigma'_0 + \Delta\sigma') / \sigma'_0]$.
8. **Track Project: Earth Retaining Wall & Footing Structural Design**: Stem thickness, overturning safety factor ($FS \ge 2.0$), and flexural tension rebar area $A_s$.

### 10. Dynamics, Projectiles & Vehicle Dynamics (8 Lessons)
1. **2D Projectile Motion with Quadratic Aerodynamic Drag**: Coupled differential equations $m d\vec{v}/dt = m\vec{g} - ½\rho C_d A v \vec{v}$ and terminal velocity $v_t$.
2. **Rotational Dynamics & Rolling without Slipping**: Moment of inertia $I$, torque $\tau = I\alpha$, and incline acceleration $a = g\sin\theta / [1 + I/(mR^2)]$.
3. **Work-Energy Theorem & Potential Energy Wells**: Line integrals $W = \Delta E_k$ and conservative force gradients $\mathbf{F} = -\nabla V$.
4. **Vehicle Dynamics: Bicycle Model & Understeer Gradient**: Tire cornering stiffness $C_\alpha$, front/rear slip angles $\alpha_f, \alpha_r$, and understeer gradient $K_{us}$.
5. **Braking Dynamics & Longitudinal Weight Transfer**: D'Alembert pitching couples, dynamic axle normal forces, and front/rear brake bias.
6. **Vehicle Suspension: Quarter-Car 2-DOF Model**: Sprung body bounce ($f_{n1} \approx 1-1.4\text{ Hz}$), unsprung wheel hop ($f_{n2} \approx 10-12\text{ Hz}$), and damping ratio $\zeta$.
7. **Gyroscopic Precession in Vehicles & Powertrains**: Angular momentum $\mathbf{L} = I\vec{\omega}_s$, precession rate $\vec{\Omega}_p$, and bearing couple torque $\vec{\tau} = \vec{\Omega}_p \times \mathbf{L}$.
8. **Track Project: Racecar Chassis Balance & Anti-Roll Bar Tuning**: Tuning front vs rear roll stiffness ratio to eliminate understeer/oversteer.

---

## Development & Serving

The platform is completely self-contained and zero-dependency. Run with Python 3:

```bash
python3 serve.py
```

This starts the development server on `http://0.0.0.0:8080` with strict no-cache headers.
Offline PWA service worker is registered via `sw.js` and `manifest.json`.
