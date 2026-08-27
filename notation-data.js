// notation-data.js - Master Engineering & Mathematical Notation Dictionary
// Demystifies Greek letters, vector calculus symbols, discrete math, and phasor conventions.

window.NOTATION_DATA = [
  // --- GREEK ALPHABET ---
  {
    symbol: "α",
    upper: "Α",
    name: "Alpha",
    category: "greek",
    audioHint: "AL-fuh",
    meanings: [
      { domain: "Aerodynamics", meaning: "Angle of Attack (AoA) — angle between airfoil chord line and relative wind", unit: "degrees (°)" },
      { domain: "Mechanics", meaning: "Angular acceleration (rate of change of angular velocity, dω/dt)", unit: "rad/s²" },
      { domain: "Materials", meaning: "Coefficient of thermal expansion (how much material expands per °C)", unit: "1/K or 1/°C" },
      { domain: "Electronics", meaning: "BJT common-base current gain (Ic / Ie)", unit: "dimensionless (~0.98-0.99)" }
    ],
    example: "L = 0.5 · ρ · v² · S · C_L(α)"
  },
  {
    symbol: "β",
    upper: "Β",
    name: "Beta",
    category: "greek",
    audioHint: "BAY-tuh",
    meanings: [
      { domain: "Electronics", meaning: "BJT common-emitter current gain (h_FE = Ic / Ib)", unit: "dimensionless (~50–300)" },
      { domain: "Fluids / Thermo", meaning: "Coefficient of volume expansion", unit: "1/K" },
      { domain: "Feedback Control", meaning: "Feedback attenuation factor in closed-loop systems", unit: "dimensionless" }
    ],
    example: "I_c = β · I_b"
  },
  {
    symbol: "γ",
    upper: "Γ",
    name: "Gamma",
    category: "greek",
    audioHint: "GAM-uh",
    meanings: [
      { domain: "Fluids / Aero", meaning: "Specific heat ratio (c_p / c_v; 1.4 for air)", unit: "dimensionless" },
      { domain: "Materials", meaning: "Shear strain (angular distortion under shear force)", unit: "radians" },
      { domain: "Civil / Soil", meaning: "Unit weight of soil (density × gravity: γ = ρ · g)", unit: "kN/m³" },
      { domain: "Particle Physics", meaning: "Lorentz factor γ = 1 / √(1 - v²/c²); also photon symbol (γ)", unit: "dimensionless" }
    ],
    example: "v_{sound} = √(γ · R · T)"
  },
  {
    symbol: "δ",
    upper: "Δ",
    name: "Delta",
    category: "greek",
    audioHint: "DEL-tuh",
    meanings: [
      { domain: "Engineering Math", meaning: "Δ (Upper) = Finite change (e.g. ΔV = V_final - V_initial). δ (Lower) = Small variation or boundary layer thickness", unit: "varies" },
      { domain: "Solid Mechanics", meaning: "δ = Beam deflection or axial elongation (δ = P·L / (A·E))", unit: "mm or m" },
      { domain: "Aerodynamics", meaning: "δ = Velocity boundary layer thickness on a solid surface", unit: "mm" }
    ],
    example: "Δv = v_e · ln(m_0 / m_f)   (Tsiolkovsky Rocket Eq)"
  },
  {
    symbol: "ε",
    upper: "Ε",
    name: "Epsilon",
    category: "greek",
    audioHint: "EP-si-lon",
    meanings: [
      { domain: "Materials / Mechanics", meaning: "Normal mechanical strain (fractional deformation: ε = ΔL / L_0)", unit: "dimensionless (often % or µε)" },
      { domain: "Electromagnetism", meaning: "Permittivity of a dielectric medium. ε_0 = 8.854 × 10⁻¹² F/m (vacuum)", unit: "Farads per meter (F/m)" }
    ],
    example: "σ = E · ε   (Hooke's Law in 1D)"
  },
  {
    symbol: "ζ",
    upper: "Ζ",
    name: "Zeta",
    category: "greek",
    audioHint: "ZAY-tuh",
    meanings: [
      { domain: "Vibrations & Suspension", meaning: "Damping ratio (ζ < 1: underdamped, ζ = 1: critically damped, ζ > 1: overdamped)", unit: "dimensionless" }
    ],
    example: "ζ = c / (2 · √(k · m))"
  },
  {
    symbol: "η",
    upper: "Η",
    name: "Eta",
    category: "greek",
    audioHint: "AY-tuh",
    meanings: [
      { domain: "Thermodynamics & Power", meaning: "Efficiency (useful output work or power divided by input: P_out / P_in)", unit: "percentage or fraction (0–1)" },
      { domain: "Fluid Mechanics", meaning: "Dynamic viscosity in some European texts (often µ in USA)", unit: "Pa·s" }
    ],
    example: "η = P_{out} / P_{in} = 1 - Q_{cold}/Q_{hot}"
  },
  {
    symbol: "θ",
    upper: "Θ",
    name: "Theta",
    category: "greek",
    audioHint: "THAY-tuh",
    meanings: [
      { domain: "Mechanics & Kinematics", meaning: "Angular position, projectile launch angle, or joint angle", unit: "degrees (°) or radians" },
      { domain: "Thermodynamics", meaning: "Temperature difference or potential temperature", unit: "K or °C" }
    ],
    example: "x = v_0 · cos(θ) · t"
  },
  {
    symbol: "λ",
    upper: "Λ",
    name: "Lambda",
    category: "greek",
    audioHint: "LAM-duh",
    meanings: [
      { domain: "Waves & Optics", meaning: "Wavelength (distance over which wave shape repeats: λ = v / f)", unit: "meters (m) or nm" },
      { domain: "Civil & Structural", meaning: "Slenderness ratio of a steel column (λ = KL / r)", unit: "dimensionless" },
      { domain: "Nuclear / Particles", meaning: "Decay constant of radioactive isotope (λ = ln(2) / t_½)", unit: "1/s" }
    ],
    example: "λ = h / p   (de Broglie matter wave)"
  },
  {
    symbol: "μ",
    upper: "Μ",
    name: "Mu",
    category: "greek",
    audioHint: "MYOO",
    meanings: [
      { domain: "Friction & Tires", meaning: "Coefficient of friction (μ_s static, μ_k kinetic: F_friction = μ · N)", unit: "dimensionless" },
      { domain: "Fluid Dynamics", meaning: "Dynamic viscosity of fluid (measure of resistance to shear)", unit: "Pa·s or N·s/m²" },
      { domain: "Electromagnetism", meaning: "Magnetic permeability. μ_0 = 4π × 10⁻⁷ H/m (vacuum permeability)", unit: "Henries per meter (H/m)" },
      { domain: "Metric Prefix", meaning: "Micro (10⁻⁶, e.g. 10 μF capacitor)", unit: "multiplier" }
    ],
    example: "Re = (ρ · v · L) / μ   (Reynolds Number)"
  },
  {
    symbol: "ν",
    upper: "Ν",
    name: "Nu",
    category: "greek",
    audioHint: "NOO",
    meanings: [
      { domain: "Fluid Mechanics", meaning: "Kinematic viscosity (ν = μ / ρ)", unit: "m²/s" },
      { domain: "Materials", meaning: "Poisson's ratio (lateral contraction strain / axial elongation strain: -ε_lat / ε_axial)", unit: "dimensionless (~0.25–0.35 for metals)" },
      { domain: "Quantum Physics", meaning: "Photon frequency (often written f or ν: E = h·ν)", unit: "Hz (1/s)" }
    ],
    example: "ν = μ / ρ;   E = h · ν"
  },
  {
    symbol: "π",
    upper: "Π",
    name: "Pi",
    category: "greek",
    audioHint: "PIE",
    meanings: [
      { domain: "Math & Physics", meaning: "Ratio of circle circumference to diameter (≈ 3.14159265...)", unit: "dimensionless" },
      { domain: "Discrete Math", meaning: "Π (Upper) = Product notation (multiply a sequence of factors)", unit: "operator" }
    ],
    example: "T = 2π · √(m / k)"
  },
  {
    symbol: "ρ",
    upper: "Ρ",
    name: "Rho",
    category: "greek",
    audioHint: "ROH",
    meanings: [
      { domain: "Fluid Mechanics & Aero", meaning: "Mass density (mass per unit volume: m / V; air ≈ 1.225 kg/m³, water ≈ 1000 kg/m³)", unit: "kg/m³" },
      { domain: "Electronics", meaning: "Electrical resistivity of a conductor (R = ρ · L / A)", unit: "Ω·m" },
      { domain: "Electromagnetism", meaning: "Volume charge density in Gauss's Law", unit: "Coulombs/m³ (C/m³)" }
    ],
    example: "P_{dyn} = 0.5 · ρ · v²;   ∇ · E = ρ / ε_0"
  },
  {
    symbol: "σ",
    upper: "Σ",
    name: "Sigma",
    category: "greek",
    audioHint: "SIG-muh",
    meanings: [
      { domain: "Materials & Mechanics", meaning: "Normal mechanical stress (tensile or compressive force per area: F / A)", unit: "Pascals (Pa or MPa, N/mm²)" },
      { domain: "Electronics", meaning: "Electrical conductivity (reciprocal of resistivity: σ = 1 / ρ)", unit: "Siemens per meter (S/m)" },
      { domain: "Math / Discrete", meaning: "Σ (Upper) = Summation operator (loop over terms and add them)", unit: "operator" },
      { domain: "Civil / Soil", meaning: "σ' (Effective stress) = total stress σ - pore water pressure u", unit: "kPa or MPa" }
    ],
    example: "σ = (M · y) / I   (Beam bending stress)"
  },
  {
    symbol: "τ",
    upper: "Τ",
    name: "Tau",
    category: "greek",
    audioHint: "TOW (rhymes with cow)",
    meanings: [
      { domain: "Mechanics & Engines", meaning: "Torque (rotational moment: τ = F × r or τ = I · α)", unit: "Newton-meters (N·m)" },
      { domain: "Solid Mechanics & Soils", meaning: "Shear stress (force parallel to surface per unit area)", unit: "Pascals (Pa or MPa)" },
      { domain: "Electronics", meaning: "Time constant of an RC or RL circuit (τ = R·C or τ = L/R)", unit: "seconds (s)" }
    ],
    example: "V(t) = V_0 · (1 - e^{-t / τ});   τ = (T · r) / J"
  },
  {
    symbol: "φ",
    upper: "Φ",
    name: "Phi",
    category: "greek",
    audioHint: "FIE or FEE",
    meanings: [
      { domain: "AC Electronics", meaning: "Phase angle between voltage and current; power factor = cos(φ)", unit: "radians or degrees (°)" },
      { domain: "Electromagnetism", meaning: "Φ_B = Magnetic flux (∫ B · dA); Φ_E = Electric flux (∫ E · dA)", unit: "Webers (Wb) or V·m" },
      { domain: "Soil Mechanics", meaning: "Friction angle of soil (internal angle of shear resistance)", unit: "degrees (°)" }
    ],
    example: "EMF = -dΦ_B / dt   (Faraday's Law)"
  },
  {
    symbol: "ψ",
    upper: "Ψ",
    name: "Psi",
    category: "greek",
    audioHint: "SY",
    meanings: [
      { domain: "Quantum Physics", meaning: "Wavefunction of a particle; |Ψ|² is the probability density of finding it", unit: "1/√m³" },
      { domain: "Fluid Dynamics", meaning: "Stream function (describes 2D incompressible fluid streamlines)", unit: "m²/s" }
    ],
    example: "iħ · ∂Ψ/∂t = Ĥ · Ψ   (Schrödinger Equation)"
  },
  {
    symbol: "ω",
    upper: "Ω",
    name: "Omega",
    category: "greek",
    audioHint: "oh-MEG-uh",
    meanings: [
      { domain: "Electronics & Waves", meaning: "Angular frequency (ω = 2π · f)", unit: "radians per second (rad/s)" },
      { domain: "Mechanisms & Dynamics", meaning: "Angular velocity (rate of rotation: dθ/dt)", unit: "rad/s or RPM" },
      { domain: "Electronics Unit", meaning: "Ω (Upper) = Ohm, unit of electrical resistance and impedance", unit: "Ohms (Ω)" }
    ],
    example: "Z_C = 1 / (j · ω · C);   Z_L = j · ω · L"
  },

  // --- VECTOR CALCULUS & OPERATORS ---
  {
    symbol: "∇",
    upper: "∇",
    name: "Nabla / Del",
    category: "vector_calc",
    audioHint: "NAB-luh",
    meanings: [
      { domain: "Vector Calculus", meaning: "The spatial gradient vector operator: [∂/∂x, ∂/∂y, ∂/∂z]. Indicates spatial variation in 3D.", unit: "1/meter" },
      { domain: "Scalar Gradient", meaning: "∇T = Direction and rate of fastest temperature rise (Heat flows opposite: q = -k∇T)", unit: "K/m" }
    ],
    example: "E = -∇V   (Electric field is negative gradient of voltage)"
  },
  {
    symbol: "∇ · v",
    upper: "div",
    name: "Divergence (Dot Product with Del)",
    category: "vector_calc",
    audioHint: "div of v",
    meanings: [
      { domain: "Physical Meaning", meaning: "Measures whether field lines are being created (source, >0) or destroyed (sink, <0) at a point. If ∇ · v = 0, the fluid or field is incompressible.", unit: "1/s" },
      { domain: "Maxwell's Equations", meaning: "∇ · E = ρ / ε_0 (Charges create electric field). ∇ · B = 0 (No magnetic monopoles; magnetic lines never start or end!).", unit: "C/m³ / (F/m)" }
    ],
    example: "∇ · B = 0   (Magnetic flux has no beginning or end; loops only)"
  },
  {
    symbol: "∇ × v",
    upper: "curl",
    name: "Curl / Rotor (Cross Product with Del)",
    category: "vector_calc",
    audioHint: "curl of v",
    meanings: [
      { domain: "Physical Meaning", meaning: "Measures the microscopic swirling, rotation, or circulation of a vector field around a point.", unit: "1/s" },
      { domain: "Faraday's Law", meaning: "∇ × E = -∂B/∂t: A changing magnetic field causes electric field lines to curl in closed loops, driving electric current!", unit: "V/m²" },
      { domain: "Ampère's Law", meaning: "∇ × B = μ_0 · J + μ_0 · ε_0 · ∂E/∂t: Electric currents and changing electric fields curl magnetic fields.", unit: "Tesla/m" }
    ],
    example: "∇ × E = -∂B/∂t   (Faraday Induction Law)"
  },
  {
    symbol: "∇²",
    upper: "Δ",
    name: "Laplacian Operator",
    category: "vector_calc",
    audioHint: "del-squared",
    meanings: [
      { domain: "Math & Physics", meaning: "Divergence of gradient: ∇²f = ∂²f/∂x² + ∂²f/∂y² + ∂²f/∂z². Measures how much the value differs from the average of its neighbors (diffusion/curvature).", unit: "1/m²" },
      { domain: "Heat & Waves", meaning: "Appears in wave equations (∂²u/∂t² = c²∇²u) and heat equation (∂T/∂t = α∇²T).", unit: "varies" }
    ],
    example: "∇²E = (1 / c²) · ∂²E/∂t²   (Electromagnetic Wave Equation)"
  },
  {
    symbol: "∮",
    upper: "∮",
    name: "Closed Contour / Surface Integral",
    category: "vector_calc",
    audioHint: "closed loop integral",
    meanings: [
      { domain: "Circulation", meaning: "∮ E · dl = Sum of the field along a complete closed path returning to the start (voltage around a loop or fluid circulation).", unit: "Volts" },
      { domain: "Flux", meaning: "∯ B · dA = Total flux passing through a completely closed outer surface (like a sphere or box).", unit: "Webers" }
    ],
    example: "∮ E · dl = -dΦ_B / dt   (Integral Faraday's Law)"
  },
  {
    symbol: "∂ / ∂t",
    upper: "∂",
    name: "Partial Derivative",
    category: "calculus",
    audioHint: "partial d by d-t",
    meanings: [
      { domain: "Multivariate Calculus", meaning: "Rate of change with respect to ONE variable (e.g. time t) while holding all other variables (x, y, z) strictly frozen in place.", unit: "1/s" }
    ],
    example: "∂B / ∂t = Rate of change of magnetic field over time at fixed position"
  },
  {
    symbol: "ẋ and ẍ",
    upper: "dot",
    name: "Newton's Dot Notation for Time Derivatives",
    category: "calculus",
    audioHint: "x-dot and x-double-dot",
    meanings: [
      { domain: "Mechanics & Dynamics", meaning: "ẋ = dx/dt = velocity (v). ẍ = d²x/dt² = acceleration (a). Essential shorthand in vehicle dynamics, vibration, and mechanisms.", unit: "m/s and m/s²" }
    ],
    example: "m · ẍ + c · ẋ + k · x = F(t)   (Damped Harmonic Oscillator)"
  },

  // --- DISCRETE MATH & LOGIC ---
  {
    symbol: "Σ",
    upper: "Σ",
    name: "Summation Operator",
    category: "discrete",
    audioHint: "capital sigma (sum)",
    meanings: [
      { domain: "Statics & Physics", meaning: "Add all terms together. For static equilibrium, all forces and moments must sum to zero: ΣF_x = 0, ΣF_y = 0, ΣM = 0.", unit: "Newtons / N·m" },
      { domain: "Discrete Math", meaning: "Loop counter: Σ_{i=1}^n x_i means x_1 + x_2 + ... + x_n", unit: "operator" }
    ],
    example: "Σ F_y = 0   (Sum of vertical forces in static equilibrium)"
  },
  {
    symbol: "Π",
    upper: "Π",
    name: "Product Operator",
    category: "discrete",
    audioHint: "capital pi (product)",
    meanings: [
      { domain: "Reliability Engineering", meaning: "Multiply terms together. If a device has 3 critical subsystems in series, overall system reliability R_sys = Π R_i = R_1 · R_2 · R_3.", unit: "probability (0–1)" }
    ],
    example: "R_{system} = Π_{i=1}^n R_i"
  },
  {
    symbol: "∈ and ∀",
    upper: "sets",
    name: "Element Of (∈) & For All (∀)",
    category: "discrete",
    audioHint: "in / for all",
    meanings: [
      { domain: "Formal Specifications", meaning: "x ∈ S means 'x is an element of set S'. ∀x means 'for every possible x'. Used in engineering optimization and control proofs.", unit: "logical operator" }
    ],
    example: "∀ t ≥ 0: V(t) ∈ [0, 5V]"
  },

  // --- ELECTRONICS & PHASORS ---
  {
    symbol: "j",
    upper: "j",
    name: "Imaginary Unit (j = √-1)",
    category: "electronics",
    audioHint: "j (engineers use j, mathematicians use i)",
    meanings: [
      { domain: "Why j instead of i?", meaning: "In electrical engineering, 'i' is already reserved for electrical current i(t)! So engineers use 'j' to represent √-1 to avoid catastrophic confusion in schematics and circuit calculations.", unit: "dimensionless" },
      { domain: "90° Phase Rotation", meaning: "Multiplying a signal by j rotates its phasor 90° counter-clockwise in the complex plane.", unit: "operator" }
    ],
    example: "Z_C = 1 / (j · ω · C) = -j / (ω · C);   j² = -1"
  },
  {
    symbol: "V̂ = V_0 ∠ θ",
    upper: "phasor",
    name: "Phasor Notation (Polar & Exponential)",
    category: "electronics",
    audioHint: "V-hat = V-naught at angle theta",
    meanings: [
      { domain: "AC Circuit Analysis", meaning: "Represents a sinusoidal AC voltage V(t) = V_0 · cos(ωt + θ) as a constant complex number V_0 · e^{jθ}. Replaces terrifying differential equations with simple Ohm's law arithmetic: V̂ = Î · Z!", unit: "Volts" }
    ],
    example: "Î = V̂ / Z = (120 ∠ 0°) / (10 + j5) = 10.73 ∠ -26.6° A"
  }
];
