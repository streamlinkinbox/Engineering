# Ingenia · Practical Engineering Academy

An interactive, practical engineering learning platform inspired by [Hikaya (Language)](https://github.com/streamlinkinbox/Language) designed to rebuild your engineering intuition from the ground up through real-world problem solving, physical intuition, mathematical notation decoding, 60 FPS animated physics simulators, and interactive design sandboxes.

---

## ⚡ Core Philosophy: Practical Problem-Solving, Not Blank Math

In traditional universities, engineering is often taught backwards: abstract mathematical equations and Greek symbols are dumped on whiteboards with zero physical context, leaving 90% of students forgetting what they learned.

**Ingenia reverses this model:**
1. **The Real-World Hook:** Every lesson starts with an actual engineering disaster or design dilemma (e.g. *why your microcontroller crashes when a solenoid turns on*, *why a drone stalls at 16° pitch*, *why a bridge I-beam is shaped like an 'I'*).
2. **Physical Intuition:** Crystal-clear mechanical and electromagnetic principles explained with zero academic fluff.
3. **Demystifying the Notation:** Every Greek letter ($\alpha, \beta, \gamma, \delta, \varepsilon, \zeta, \theta, \lambda, \mu, \nu, \rho, \sigma, \tau, \phi, \psi, \omega$), vector del operator ($\nabla, \nabla\cdot, \nabla\times, \oint$), and calculus notation ($\partial/\partial t, \dot{x}, \ddot{x}, j = \sqrt{-1}$) is explicitly decoded in context.
4. **Live Interactive 60 FPS Simulators:** Adjust real-time UI sliders (resistance, capacitance, angle of attack, pipe diameter, magnetic flux, gear teeth, load transfer, soil water table) and see the physical response animate immediately.
5. **Real-Life Problem Solving Challenges:** Realistic numerical design problems with instant evaluation and detailed step-by-step solutions with engineering rules of thumb and critical pitfalls.
6. **Engineering Design Calculators:** Sizing tools where you can plug in your own real project specs to calculate component values, safety factors, and failure margins.

---

## 📚 Complete Curriculum & Topics Covered

### 1. Modern Electronics & Hardware Design
- **Power Decoupling, Transients & RC Low-Pass Filters:** Solving $V = L \cdot \frac{di}{dt}$ ground bounces, time constant $\tau = RC$, cutoff frequency $f_c = \frac{1}{2\pi RC}$, transient charging curves, and ceramic decoupling caps.
- **AC Circuits, Impedance & Resonance:** Complex impedance $Z = R + j(X_L - X_C)$, why engineers use $j = \sqrt{-1}$ instead of $i$, phasor diagrams, power factor $\cos\phi$, and series/parallel RLC resonance $f_0 = \frac{1}{2\pi\sqrt{LC}}$.
- **Circuit Laws & Sensor Bridges:** Kirchhoff's Current Law (KCL) and Voltage Law (KVL), nodal analysis, and Wheatstone bridge circuits for reading microstrain and load cells.
- **MOSFET Power Switching & Op-Amps:** Driving high-current loads with 3.3V GPIOs, $R_{DS(on)}$ conduction losses $P = I_D^2 R_{DS(on)}$, thermal heat dissipation, and inverting/non-inverting operational amplifier gain.

### 2. Aerodynamics & Fluid Mechanics
- **Airfoil Lift, Drag & Aerodynamic Stall:** Downwash, Kutta-Joukowski circulation, dynamic pressure $q = \frac{1}{2}\rho v^2$, lift/drag coefficients ($C_L, C_D$), boundary layer separation, and Reynolds number $Re = \frac{\rho v c}{\mu}$.
- **Pipe Hydraulics & Pump Operating Points:** Extended Bernoulli equation with head loss, Darcy-Weisbach friction $h_f = f \frac{L}{D} \frac{v^2}{2g}$, Energy Grade Lines (EGL), pump curves vs system resistance curves, and avoiding cavitation (NPSH).

### 3. Magnetism & Maxwell's Electromagnetism
- **Faraday's Law of Induction & Electric Motors:** Magnetic flux $\Phi_B = B \cdot A$, induced EMF $\mathcal{E} = -N \frac{d\Phi_B}{dt}$, Lenz's law, inductive kickback $-L \frac{di}{dt}$, and Lorentz motor torque $\mathbf{F} = I(\mathbf{L} \times \mathbf{B})$.
- **Maxwell's Four Equations:** Gauss's Law for Electricity ($\nabla \cdot \mathbf{E} = \rho / \varepsilon_0$), Gauss's Law for Magnetism ($\nabla \cdot \mathbf{B} = 0$), Faraday's Curl Law ($\nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}$), and Ampère-Maxwell Law with Displacement Current ($\nabla \times \mathbf{B} = \mu_0 \mathbf{J} + \mu_0 \varepsilon_0 \frac{\partial \mathbf{E}}{\partial t}$), deriving light speed $c = 1/\sqrt{\mu_0 \varepsilon_0}$.

### 4. Wave Physics, Sound & Optics
- **Acoustics & Sound Pressure Levels:** Universal wave speed $v = f \lambda$, Decibel Sound Pressure Level ($SPL = 20 \log_{10}(P/P_0)$ dB), combining uncorrelated noise sources ($+3$ dB rule).
- **Optics & Total Internal Reflection:** Snell's law of refraction $n_1 \sin\theta_1 = n_2 \sin\theta_2$, critical angle $\theta_c = \arcsin(n_2/n_1)$, and total internal reflection in fiber optic communications.

### 5. Quantum Theory & Nanotechnology
- **Photons & Flash Memory Quantum Tunneling:** Wave-particle duality, de Broglie matter wavelength $\lambda = h/p$, Schrödinger wavefunction $\Psi(x)$, and exponential tunneling transmission through nanoscale oxide barriers in SSD floating-gate transistors.
- **Photoelectric Effect:** Quantized energy $E = hf - \Phi$ and electron microscopy resolution.

### 6. Kinematic Mechanisms & Machines
- **Degrees of Freedom & Four-Bar Linkages:** Grübler-Kutzbach mobility criterion $M = 3(N-1) - 2j_1 - j_2$, Grashof inequality condition ($s + l \le p + q$), Crank-Rocker kinematics, and coupler curves.
- **Slider-Crank Engines & Planetary Epicyclic Gearboxes:** Reciprocating piston stroke, connecting rod obliquity, secondary inertia imbalance, and Willis epicyclic speed ratio equation $\frac{\omega_s - \omega_c}{\omega_r - \omega_c} = -\frac{N_r}{N_s}$ for hybrid vehicle transmissions.

### 7. Vehicle Dynamics & Chassis Engineering
- **Longitudinal Weight Transfer & Tire Grip:** Dynamic axle weight shift $\Delta W = \frac{m a_x h}{L}$ under acceleration and braking, tire friction ellipse, slip angle $\alpha$, cornering stiffness $C_\alpha$, understeer gradient $K_{us}$, and quarter-car suspension damping ratio $\zeta = \frac{c}{2\sqrt{k m_s}}$.

### 8. Materials Science & Solid Mechanics
- **Stress-Strain, Yielding & Fatigue S-N Curves:** Engineering stress $\sigma = F/A_0$ and strain $\varepsilon = \Delta L / L_0$, Young's modulus $E$, yield strength $\sigma_y$ (0.2% offset), necking, Ultimate Tensile Strength (UTS), Factor of Safety (FoS), and cyclic fatigue endurance limits $S_e$.
- **Statics, Trusses & Beam Shear-Moment Diagrams (SFD / BMD):** Equations of static equilibrium ($\sum F_x = 0, \sum F_y = 0, \sum M = 0$), Euler-Bernoulli beam bending stress $\sigma = \frac{M y}{I}$, second moment of area $I = \frac{b h^3}{12}$, and section modulus $S$.

### 9. Civil & Geotechnical Engineering
- **Reinforced Concrete & Steel Column Buckling:** Why concrete carries compression while steel rebar carries tension, Whitney stress block, nominal bending moment capacity $M_n$, and Euler's critical column buckling load $P_{cr} = \frac{\pi^2 E I}{(KL)^2}$.
- **Soil Mechanics & Retaining Wall Design:** Karl Terzaghi's effective stress principle ($\sigma' = \sigma_{total} - u$), pore water pressure $u$, Mohr-Coulomb shear strength envelope $\tau_f = c' + \sigma' \tan\phi'$, and Rankine lateral active earth pressure $P_a = \frac{1}{2} K_a \gamma H^2$.

### 10. Kinematics, Ballistics & Spaceflight
- **2D Ballistics with Quadratic Air Drag:** Trajectory integration with velocity-squared atmospheric drag $\mathbf{F}_d = -\frac{1}{2} \rho v^2 C_d A \hat{\mathbf{v}}$, terminal velocity $v_t$, and optimal launch angle shift ($<45^\circ$).
- **Tsiolkovsky Rocket Equation:** Relativistic orbital dynamics, propellant mass ratio $m_0 / m_f$, specific impulse $I_{sp}$, and delta-V sizing $\Delta v = I_{sp} g_0 \ln(m_0/m_f)$.

### 11. Particle Physics & Subatomic Dynamics
- **The Standard Model & Cyclotron Accelerators:** Quarks, leptons, gauge bosons, Higgs field, relativistic energy-momentum invariant $E^2 = (pc)^2 + (m_0 c^2)^2$, Lorentz factor $\gamma = 1/\sqrt{1 - v^2/c^2}$, cyclotron magnetic deflection radius $r = \frac{p}{qB}$, and radioactive exponential decay half-life $N(t) = N_0 (1/2)^{t/t_{1/2}}$ for hospital PET radiopharmaceuticals.

---

## 🔣 Interactive Mathematical & Greek Notation Decoder

Click the **"🔣 Notation Decoder"** button in the top navigation bar at any time to open the built-in dictionary:
- Full **Greek Alphabet** with phonetic pronunciation audio guides (e.g. *Tau / TOW*, *Nabla / NAB-luh*, *Psi / SY*), standard engineering symbols, and SI units.
- **Vector Calculus Operators**: $\nabla$ (Nabla/Del gradient), $\nabla \cdot \mathbf{v}$ (Divergence - sources vs sinks), $\nabla \times \mathbf{v}$ (Curl - swirling density), $\nabla^2$ (Laplacian - spatial concavity), $\oint$ (closed loop/flux integral).
- **Calculus & Differential Operators**: $\partial / \partial t$ (partial derivative), $\dot{x}$ and $\ddot{x}$ (Newtonian time derivatives).
- **Discrete & Logic Symbols**: $\sum$ (summation), $\prod$ (product), $\in$ (element of), $\forall$ (for all).
- **Complex & Phasor Conventions**: Why engineers use $j = \sqrt{-1}$ instead of $i$, polar form $\hat{V} = V_0 \angle \theta$.

---

## 💻 Running the Application Locally

The app is completely self-contained with **zero external CDN dependencies**, working 100% offline and in sandboxed environments.

### Option 1: Python Dev Server (Recommended)
```bash
# Starts server on 0.0.0.0:8080 with no-cache headers
python3 serve.py
```
Open your browser to `http://localhost:8080` (or `http://0.0.0.0:8080`).

### Option 2: Any HTTP Server
```bash
npx serve .
# or
python3 -m http.server 8080
```

---

## 🎨 Themes Included
- **🌙 Blueprint Dark:** Navy/slate CAD interface with cyan and emerald accents.
- **🌑 OLED Pitch Black:** True black `#000000` for high-contrast mobile/OLED screens.
- **☀️ CAD Light:** Clean white/slate technical drafting interface.
- **📜 Sepia Blueprint:** Warm engineering parchment notebook style.

---

## 📱 Offline PWA & Mobile Installation
Ingenia is an installable Progressive Web App (PWA). In your browser:
- **Chrome / Edge (Desktop/Android):** Click the install icon in the URL address bar or select *Add to Home screen*.
- **Safari (iOS):** Tap *Share* → *Add to Home Screen*.
Works fully offline with service worker caching.
