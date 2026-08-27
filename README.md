# Ingenia · Practical Engineering Academy

An interactive, practical engineering learning platform inspired by [Hikaya (Language)](https://github.com/streamlinkinbox/Language) designed to rebuild your engineering intuition from the ground up through focused single-topic lessons, physical intuition, mathematical notation decoding, 60 FPS animated physics simulators, and end-of-track Capstone engineering design projects.

---

## ⚡ Core Philosophy: 1 Topic Per Lesson + End-of-Track Capstone Projects

In traditional university textbooks, multiple complex concepts are crammed together with abstract mathematics, leaving 90% of students forgetting what they learned.

**Ingenia breaks every discipline down into bite-sized, single-topic modules (144 lessons across 15 tracks):**
1. **Single-Topic Lessons:** E.g., Aerodynamics is divided into 10 progressive individual lessons (*Air Density*, *Airfoil Geometry*, *The Lift Equation*, *Downwash & Momentum*, *Lift Curve Slope*, *Boundary Layer*, *Parasite Drag*, *Induced Drag*, *Stall Dynamics*, *Glide Ratio*).
2. **The Real-World Hook:** Every lesson starts with an actual physical failure or design scenario (e.g. *why your microcontroller crashes when a solenoid turns on*, *why a drone stalls at 16° pitch*, *why a bridge I-beam is shaped like an 'I'*).
3. **Physical Intuition:** Crystal-clear mechanical and electromagnetic principles explained with zero academic fluff.
4. **Demystifying the Notation:** Every Greek letter ($\alpha, \beta, \gamma, \delta, \varepsilon, \zeta, \theta, \lambda, \mu, \nu, \rho, \sigma, \tau, \phi, \psi, \omega$), vector del operator ($\nabla, \nabla\cdot, \nabla\times, \oint$), and calculus notation ($\partial/\partial t, \dot{x}, \ddot{x}, j = \sqrt{-1}$) is explicitly decoded in context.
5. **Live Interactive 60 FPS Simulators:** Adjust real-time UI sliders (resistance, capacitance, angle of attack, pipe diameter, magnetic flux, gear teeth, load transfer, soil water table) and see the physical response animate immediately on the HTML5 Canvas.
6. **Practical Engineering Challenges:** Multiple practice problems per lesson with instant verification and detailed step-by-step solution derivations.
7. **End-of-Track Capstone Projects (15 Total):** Comprehensive multi-parameter engineering design sandboxes with live specification checklists and PE certification evaluation!

---

## 📚 Complete 15-Track Curriculum (144 Lessons + 15 Capstones)

### Track 1: Aerodynamics & Flight Dynamics (10 Lessons + Capstone)
1. Air Properties: Density, Altitude & Viscosity
2. Airfoil Anatomy: Camber, Chord & Thickness
3. Dynamic Pressure ($q = \frac{1}{2}\rho v^2$) & The Universal Lift Equation
4. Downwash & Momentum Deflection (Newton's 3rd Law)
5. Lift Coefficient Slope: The $2\pi$ Rule
6. The Boundary Layer & Reynolds Number
7. Skin Friction Drag vs Form (Pressure) Drag
8. Induced Drag & Aspect Ratio (Wingtip Vortices)
9. Aerodynamic Stall: Critical Angle of Attack
10. Glide Ratio, $(L/D)_{max}$ & Power Required Curve
- **🏆 Capstone Project: Long-Range Autonomous Cargo Drone Wing Design**

### Track 2: Fluid Mechanics & Hydraulics (10 Lessons + Capstone)
1. Hydrostatics & Pressure Head ($P = \rho gh$)
2. U-Tube Manometers & Differential Pressure
3. Continuity Equation & Venturi Effect ($Q = A \cdot v$)
4. Bernoulli's Principle: Conservation of Fluid Energy
5. Dynamic vs Kinematic Viscosity ($\mu$ and $\nu$)
6. Laminar vs Turbulent Pipe Flow (Reynolds Number)
7. Darcy-Weisbach Equation & Moody Friction Factor
8. Minor Losses: Valves, Tees & Bends ($K$ Factors)
9. Hydraulic Grade Line (HGL) & Siphon Limits
10. Pump System Curve, Operating Point & Cavitation (NPSH)
- **🏆 Capstone Project: High-Rise Water Pumping & Distribution System**

### Track 3: DC Electronics & Hardware Design (10 Lessons + Capstone)
1. Voltage, Current & Electrical Power ($V=IR, P=VI$)
2. Series & Parallel Resistors & Power Ratings
3. Capacitors: Electrostatic Energy Storage ($Q = CV$)
4. RC Time Constant ($\tau = RC$) & Transient Curves
5. Power Rail Decoupling & Transients ($I = C \cdot dv/dt$)
6. Kirchhoff's Current Law (KCL) & Nodal Analysis
7. Kirchhoff's Voltage Law (KVL) & Mesh Loops
8. The Wheatstone Bridge: Reading Sensor Microstrains
9. Diodes, Rectification & Flyback Protection
10. Power MOSFETs as High-Efficiency Switches
- **🏆 Capstone Project: Regulated 5V/3.3V Power Distribution Board with Sensor Front-End**

### Track 4: AC Electronics, Impedance & Filters (10 Lessons + Capstone)
1. AC Sine Waves & RMS Voltage ($V_{rms} = V_p / \sqrt{2}$)
2. The Imaginary Unit in Engineering: Why $j = \sqrt{-1}$
3. Capacitive Reactance ($X_C = \frac{1}{\omega C}$) & $-90^\circ$ Phase Lag
4. Inductive Reactance ($X_L = \omega L$) & $+90^\circ$ Phase Lead
5. Complex Impedance ($Z = R + jX$) & The Impedance Triangle
6. Rotating Phasors & Polar Form ($V = V_0 \angle \theta$)
7. Real Power (W), Reactive Power (VAR) & Power Factor
8. Passive RC Low-Pass & High-Pass Filters
9. Series & Parallel RLC Resonance ($f_0 = \frac{1}{2\pi\sqrt{LC}}$)
10. Op-Amps: The Golden Rules & Active Filters
- **🏆 Capstone Project: Hi-Fi 3-Way Audio Crossover & Buffer Filter**

### Track 5: Electromagnetism & Maxwell's Equations (10 Lessons + Capstone)
1. Magnetic Fields & Flux Density $B$
2. Magnetic Flux ($\Phi_B = \int B \cdot dA$)
3. Gauss's Law for Electricity ($\nabla \cdot \mathbf{E} = \rho / \varepsilon_0$)
4. Gauss's Law for Magnetism ($\nabla \cdot \mathbf{B} = 0$, No Monopoles)
5. Faraday's Law of Induction ($\nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}$)
6. Lenz's Law & Eddy Current Braking
7. Ampère's Circuital Law & Solenoid Fields
8. Maxwell's Displacement Current ($\frac{\partial \mathbf{E}}{\partial t}$)
9. EM Wave Propagation at Light Speed ($c = 1/\sqrt{\mu_0 \varepsilon_0}$)
10. Lorentz Force & Motor Torque ($\mathbf{F} = I(\mathbf{L} \times \mathbf{B})$)
- **🏆 Capstone Project: High-Efficiency Brushless DC Motor Stator Sizer**

### Track 6: Sound, Waves & Optics (10 Lessons + Capstone)
1. Wave Speed, Frequency & Wavelength ($v = f \lambda$)
2. Sound Pressure Level & The Decibel Scale (dB SPL)
3. Decibel Addition: The $+3$ dB Rule for Noise Sources
4. Standing Waves & Acoustic Pipe Resonance
5. The Doppler Effect in Sound & Radar
6. Refractive Index & Speed of Light in Glass
7. Snell's Law of Refraction ($n_1 \sin\theta_1 = n_2 \sin\theta_2$)
8. Critical Angle & Total Internal Reflection (TIR)
9. Diffraction & Interference: Wave Nature of Light
10. Light Attenuation & Optical Link Budgets (dB)
- **🏆 Capstone Project: Multi-Kilometer Fiber Optic Telecom Link Budget**

### Track 7: Quantum Theory & Nanotechnology (10 Lessons + Capstone)
1. Blackbody Radiation & Planck's Quantum of Action
2. The Photoelectric Effect: Light as Photons ($E = hf$)
3. de Broglie Matter Waves ($\lambda = h/p$)
4. Electron Microscopy: Picometer Resolution Limits
5. Heisenberg Uncertainty Principle ($\Delta x \cdot \Delta p \ge \hbar/2$)
6. Schrödinger's Wave Equation & Probability Density ($|\Psi|^2$)
7. Quantum Tunneling Through Potential Barriers
8. Flash Memory & Fowler-Nordheim Tunneling
9. Semiconductor Band Theory: Valence vs Conduction
10. LEDs & Photovoltaics: Bandgap Engineering
- **🏆 Capstone Project: 3D NAND Flash Memory Floating-Gate Sizer**

### Track 8: Mechanisms, Kinematics & Linkages (10 Lessons + Capstone)
1. Degrees of Freedom (Mobility) & Grübler's Criterion
2. Planar Kinematic Pairs: Lower vs Higher Joints
3. The Four-Bar Linkage: Anatomy & Inversions
4. Grashof's Theorem: $s + l \le p + q$
5. Transmission Angle & Mechanical Advantage
6. Slider-Crank Kinematics: Piston Stroke ($S = 2r$)
7. Connecting Rod Obliquity & Secondary Inertial Balancing
8. Cam & Follower Design: Eliminating Jerk
9. Spur Gears: Pitch Circles, Module & Gear Ratios
10. Planetary (Epicyclic) Gearboxes & Willis Speed Equation
- **🏆 Capstone Project: Dual-Ratio Robotic Arm Actuator & Planetary Gearbox**

### Track 9: Vehicle Dynamics & Chassis Engineering (10 Lessons + Capstone)
1. Longitudinal Traction Limits & Friction Circle
2. Dynamic Weight Transfer Under Braking ($\Delta W = \frac{m a_x h}{L}$)
3. Centripetal Acceleration & Lateral Grip
4. Tire Slip Angle ($\alpha$) & Cornering Stiffness ($C_\alpha$)
5. Bicycle Model & The Understeer Gradient ($K_{us}$)
6. Oversteer & Lift-Off Spin Recovery
7. Roll Center Height & Anti-Roll Bars
8. Quarter-Car Suspension: Sprung vs Unsprung Mass
9. Suspension Natural Frequency ($f_n = \frac{1}{2\pi}\sqrt{k/m}$)
10. Shock Absorber Damping Ratio ($\zeta$) & Resonance
- **🏆 Capstone Project: Formula Student Race Car Suspension & Handling Setup**

### Track 10: Materials Science & Solid Mechanics (10 Lessons + Capstone)
1. Engineering Stress ($\sigma = F/A$) & Strain ($\varepsilon = \Delta L/L$)
2. Hooke's Law & Young's Modulus of Elasticity ($E$)
3. Shear Stress ($\tau = V/A$) & Shear Modulus ($G$)
4. Poisson's Ratio ($\nu = -\varepsilon_{lat} / \varepsilon_{axial}$)
5. Tensile Testing: Yield Strength & 0.2% Offset
6. Ultimate Tensile Strength (UTS) & Necking
7. Factor of Safety (FoS) & Allowable Stress
8. Cyclic Fatigue: The S-N Curve (Wöhler) & Endurance Limit
9. Stress Concentration Factors ($K_t$) at Holes & Fillets
10. Creep, Hardness & Charpy Impact Toughness
- **🏆 Capstone Project: Aircraft Main Wing Spar Material Selection & Sizing**

### Track 11: Statics & Structural Analysis (10 Lessons + Capstone)
1. Free Body Diagrams (FBD): Isolating Supports & Forces
2. Static Equilibrium in 2D: $\sum F_x = 0, \sum F_y = 0, \sum M = 0$
3. Support Types: Pins, Rollers & Cantilever Clamps
4. Truss Analysis: The Method of Joints
5. Truss Analysis: The Method of Sections
6. Zero-Force Members in Bridge & Roof Trusses
7. Internal Beam Slices: Normal, Shear & Bending Moment
8. Shear Force Diagrams (SFD): $\frac{dV}{dx} = -w(x)$
9. Bending Moment Diagrams (BMD): $\frac{dM}{dx} = V(x)$
10. Euler-Bernoulli Bending Stress ($\sigma = \frac{My}{I}$)
- **🏆 Capstone Project: 30-Meter Highway Warren Truss Bridge Sizer**

### Track 12: Civil Engineering: Concrete, Steel & Soils (10 Lessons + Capstone)
1. Plain Concrete Mechanics: Compressive vs Tensile Strength
2. Reinforced Concrete (RC) Mechanics & Tension Rebar
3. Neutral Axis Location & Whitney Stress Block
4. Nominal Bending Capacity of RC Beams ($M_n$)
5. Steel Columns: Compressive Crushing vs Buckling
6. Euler's Critical Column Buckling Load ($P_{cr}$)
7. Effective Length Factors ($K$): Pin-Pin vs Fixed-Free
8. Soil as a Three-Phase Medium: Voids & Unit Weight
9. Karl Terzaghi's Principle of Effective Stress ($\sigma' = \sigma - u$)
10. Mohr-Coulomb Shear Strength & Retaining Walls
- **🏆 Capstone Project: Skyscraper Foundation & Retaining Wall Sizer**

### Track 13: Kinematics, Ballistics & Spaceflight (8 Lessons + Capstone)
1. 2D Projectile Kinematics in Vacuum
2. Quadratic Atmospheric Air Drag ($\mathbf{F}_d = -\frac{1}{2}\rho v^2 C_d A \hat{\mathbf{v}}$)
3. Terminal Falling Velocity ($v_t$)
4. Trajectory Asymmetry & Optimal Launch Angles in Air
5. Conservation of Momentum in Variable-Mass Systems
6. Tsiolkovsky's Rocket Equation ($\Delta v = v_e \ln(m_0/m_f)$)
7. Specific Impulse ($I_{sp}$) & Rocket Engine Efficiency
8. Multi-Stage Staging & Orbital Velocity Requirements
- **🏆 Capstone Project: Two-Stage Suborbital Sounding Rocket Sizer**

### Track 14: Particle Physics & Nuclear Energy (8 Lessons + Capstone)
1. The Standard Model: Quarks, Leptons & Generations
2. The Four Fundamental Forces & Gauge Bosons
3. Special Relativity: Time Dilation & Lorentz Factor ($\gamma$)
4. Invariant Relativistic Energy-Momentum: $E^2 = (pc)^2 + (m_0c^2)^2$
5. Cyclotron Particle Acceleration: Gyroradius ($r = \frac{mv}{qB}$)
6. Relativistic Synchrotrons & RF Frequency Modulation
7. Radioactive Decay Kinetics & Half-Life ($N(t) = N_0 (1/2)^{t/t_{1/2}}$)
8. Nuclear Binding Energy Curve: Fission vs Fusion
- **🏆 Capstone Project: Hospital PET Medical Cyclotron & Vault Sizer**

### Track 15: The Engineer's Math & Notation Decoder (8 Lessons + Capstone)
1. The Greek Alphabet in Engineering: Master Overview
2. The Del / Nabla Operator ($\nabla$): Gradient as Steepest Ascent
3. Divergence ($\nabla \cdot \mathbf{v}$): Flux Outflow & Incompressibility
4. Curl ($\nabla \times \mathbf{v}$): Microscopic Swirl & Vorticity
5. The Laplacian Operator ($\nabla^2$): Spatial Curvature & Diffusion
6. Line & Closed Contour Integrals ($\oint \mathbf{F} \cdot d\mathbf{r}$)
7. Summation ($\sum$) & Product ($\prod$) Operators in Engineering
8. Differential Equations: Physical Intuition for ODEs
- **🏆 Capstone Project: Multi-Physics Field Solver & Divergence/Curl Analyzer**

---

## 🔣 Built-In Master Notation Decoder
Click **"🔣 Notation Decoder"** in the top navigation bar at any time to open the instant dictionary of all 24 Greek letters, vector del operators ($\nabla, \nabla\cdot, \nabla\times, \nabla^2, \oint$), and complex phasor notation ($j = \sqrt{-1}$) with real-world engineering examples and phonetic pronunciation hints.

---

## 🚀 Running the Dev Server
The app runs completely self-contained with **zero external CDN dependencies**:
```bash
python3 serve.py 8080
```
Runs at `http://0.0.0.0:8080/`.
