/**
 * Track 4: Magnetism & Maxwell's Equations
 * 8 Lessons covering Gauss, Biot-Savart, Faraday, Ampere-Maxwell displacement current, wave equations & magnetic circuits.
 */

const LESSONS_ELECTROMAGNETISM = [
  {
    id: 'em_01_gauss_electrostatics',
    trackId: 'electromagnetism',
    lessonNumber: 1,
    title: 'Coulomb\'s Law & Gauss\'s Law for Electrostatics',
    subtitle: 'Electric flux divergence, permittivity ε0, and coaxial cable dielectric field calculations',
    spec: 'High-voltage underground distribution cable insulation dielectric stress calculation',
    objective: 'Apply the differential and integral forms of Gauss\'s Law ∇·E = ρ/ε0 to compute radial electric field distributions and dielectric breakdown margins.',
    simulation: {
      renderer: 'renderEMWavePropagation',
      controls: [
        { id: 'lambda', label: 'Coax Inner Radius r1', min: 2, max: 10, step: 0.5, default: 4, unit: 'mm' },
        { id: 'E0', label: 'Coax Outer Radius r2', min: 12, max: 40, step: 2, default: 20, unit: 'mm' },
        { id: 'phase', label: 'Cable Voltage (kV)', min: 5, max: 50, step: 5, default: 25, unit: 'kV' }
      ]
    },
    theory: {
      law: 'Gauss\'s Law for Electrostatics (Maxwell\'s First Equation)',
      equation: '\\nabla \\cdot \\mathbf{E} = \\frac{\\rho}{\\epsilon_0}, \\quad \\oint_{\\partial V} \\mathbf{E} \\cdot d\\mathbf{A} = \\frac{Q_{enclosed}}{\\epsilon_0}, \\quad E(r) = \\frac{V_0}{r \\ln(r_2 / r_1)}',
      explanation: 'Gauss\'s law states that the net outward electrostatic flux through any closed surface is proportional to the total electric charge enclosed within that volume. Electric charges act as divergent sources (positive charges) or sinks (negative charges) of the electric field vector E. In a cylindrical coaxial cable, the electric field reaches maximum intensity at the surface of the inner conductor (r = r1).',
      symbols: [
        { sym: '\\mathbf{E}', name: 'Electric Field Vector', unit: 'V/m (N/C)', desc: 'Force per unit positive electrostatic test charge' },
        { sym: '\\rho', name: 'Charge Density', unit: 'C/m³', desc: 'Local volume density of free electric charge' },
        { sym: '\\epsilon_0', name: 'Vacuum Permittivity', unit: 'F/m', desc: 'Electric constant: ε_0 = 8.854 × 10⁻¹² F/m' },
        { sym: 'Q_{enc}', name: 'Enclosed Charge', unit: 'C (Coulombs)', desc: 'Net electric charge residing inside Gaussian surface' }
      ],
      deepDive: 'Dielectric breakdown occurs if maximum electric field E_max exceeds the material dielectric strength (for XLPE cross-linked polyethylene insulation, E_breakdown ≈ 20 kV/mm).'
    },
    problem: {
      scenario: 'A high-voltage underground transmission cable operates at a potential difference V_0 = 33.0 kV between its inner copper conductor (radius r1 = 6.0 mm) and its grounded outer lead sheath (inner radius r2 = 24.0 mm). The space between is filled with XLPE insulation.',
      prompt: 'Calculate the maximum electric field strength E_max in kilovolts per millimeter (kV/mm) occurring at the inner conductor surface.',
      answer: 3.97,
      tolerance: 0.05,
      unit: 'kV/mm',
      derivation: [
        { step: '1. Express the radial electric field formula for a cylindrical coaxial cable', math: 'E(r) = \\frac{V_0}{r \\cdot \\ln(r_2 / r_1)}', desc: 'Derived directly from Gauss\'s law.' },
        { step: '2. Identify location of maximum field', math: 'E_{max} = E(r_1) = \\frac{V_0}{r_1 \\cdot \\ln(r_2 / r_1)}', desc: 'Maximum occurs at r = r1.' },
        { step: '3. Calculate logarithmic radius ratio', math: '\\ln(r_2 / r_1) = \\ln(24.0 / 6.0) = \\ln(4.0) = 1.3863', desc: 'Geometric factor.' },
        { step: '4. Compute E_max', math: 'E_{max} = \\frac{33.0\\ \\text{kV}}{6.0\\ \\text{mm} \\cdot 1.3863} = \\frac{33.0}{8.3178} = 3.967\\ \\text{kV/mm} \\approx 3.97\\ \\text{kV/mm}', desc: 'Peak dielectric stress is 3.97 kV/mm, well below the 20 kV/mm breakdown limit.' }
      ]
    }
  },
  {
    id: 'em_02_biot_savart_gauss_mag',
    trackId: 'electromagnetism',
    lessonNumber: 2,
    title: 'Biot-Savart Law & Gauss\'s Law for Magnetism',
    subtitle: 'Continuous solenoidal vector fields, non-existence of magnetic monopoles, and coil fields',
    spec: 'Magnetic resonance imaging (MRI) superconducting solenoid uniform magnetic field design',
    objective: 'Apply the Biot-Savart law and ∇·B = 0 to calculate magnetic flux density B on the axis of current-carrying circular coils and long solenoids.',
    simulation: {
      renderer: 'renderEMWavePropagation',
      controls: [
        { id: 'lambda', label: 'Coil Turns N', min: 100, max: 2000, step: 50, default: 500, unit: 'turns' },
        { id: 'E0', label: 'Coil Length L', min: 50, max: 500, step: 25, default: 200, unit: 'mm' },
        { id: 'phase', label: 'Current I (A)', min: 1, max: 20, step: 1, default: 5, unit: 'A' }
      ]
    },
    theory: {
      law: 'Gauss\'s Law for Magnetism & Biot-Savart Integral Law',
      equation: '\\nabla \\cdot \\mathbf{B} = 0, \\quad \\oint_{\\partial V} \\mathbf{B} \\cdot d\\mathbf{A} = 0, \\quad d\\mathbf{B} = \\frac{\\mu_0 I}{4\\pi} \\frac{d\\vec{l} \\times \\hat{r}}{r^2}, \\quad B_{solenoid} = \\mu_0 n I',
      explanation: 'Maxwell\'s second equation ∇·B = 0 asserts that magnetic fields are purely solenoidal: magnetic flux lines always close on themselves without beginning or ending, proving that isolated magnetic monopoles do not exist in classical electrodynamics. Current elements dI generate circulating magnetic flux density B governed by the inverse-square Biot-Savart law.',
      symbols: [
        { sym: '\\mathbf{B}', name: 'Magnetic Flux Density', unit: 'T (Tesla) = Wb/m²', desc: 'Magnetic field vector exerting Lorentz force F = q(v × B)' },
        { sym: '\\mu_0', name: 'Vacuum Permeability', unit: 'H/m (T·m/A)', desc: 'Magnetic constant: μ_0 = 4π × 10⁻⁷ H/m ≈ 1.2566 × 10⁻⁶' },
        { sym: 'n', name: 'Turn Density', unit: 'turns/m', desc: 'Number of wire turns per unit axial length: n = N / L' },
        { sym: 'I', name: 'Coil Current', unit: 'A', desc: 'Electric current energizing winding' }
      ],
      deepDive: 'Because ∇·B = 0, the magnetic vector potential A can be defined such that B = ∇ × A, automatically satisfying zero divergence since the divergence of any curl is identically zero.'
    },
    problem: {
      scenario: 'A precision laboratory electromagnet solenoid has a length L = 0.350 m and is wound with N = 1400 turns of copper wire. The winding carries a steady current I = 6.50 A.',
      prompt: 'Calculate the magnetic flux density B inside the center of the solenoid in milli-Tesla (mT). (μ_0 = 4π × 10⁻⁷ H/m).',
      answer: 32.67,
      tolerance: 0.2,
      unit: 'mT',
      derivation: [
        { step: '1. Calculate turn density n = N / L', math: 'n = \\frac{1400\\ \\text{turns}}{0.350\\ \\text{m}} = 4000\\ \\text{turns/m}', desc: 'Turns per linear meter.' },
        { step: '2. Apply solenoid magnetic field equation B = μ_0 · n · I', math: 'B = (4 \\pi \\times 10^{-7}\\ \\text{H/m}) \\cdot (4000\\ \\text{m}^{-1}) \\cdot (6.50\\ \\text{A})', desc: 'Axial flux density.' },
        { step: '3. Calculate numerical result', math: 'B = (1.25664 \\times 10^{-6}) \\cdot 26,000 = 0.03267\\ \\text{T} = 32.67\\ \\text{mT}', desc: 'Magnetic field density is 32.67 mT.' }
      ]
    }
  },
  {
    id: 'em_03_faraday_induction_lenz',
    trackId: 'electromagnetism',
    lessonNumber: 3,
    title: 'Faraday\'s Law of Induction & Lenz\'s Rule',
    subtitle: 'Time-varying magnetic flux, induced electric curl, and transformer EMF generation',
    spec: 'Electric power distribution step-down transformer induced secondary voltage',
    objective: 'Apply Faraday\'s law ∇×E = -∂B/∂t and Lenz\'s law of conservation to compute induced electromotive force E = -dΦ_B/dt.',
    simulation: {
      renderer: 'renderEMWavePropagation',
      controls: [
        { id: 'lambda', label: 'Primary Turns N1', min: 100, max: 1000, step: 50, default: 400, unit: 'turns' },
        { id: 'E0', label: 'Secondary Turns N2', min: 20, max: 200, step: 10, default: 80, unit: 'turns' },
        { id: 'phase', label: 'Core Flux Freq f', min: 50, max: 400, step: 50, default: 50, unit: 'Hz' }
      ]
    },
    theory: {
      law: 'Faraday-Maxwell Law of Electromagnetic Induction',
      equation: '\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t}, \\quad \\mathcal{E} = \\oint_C \\mathbf{E} \\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}, \\quad \\Phi_B = \\int_S \\mathbf{B} \\cdot d\\mathbf{A}',
      explanation: 'Faraday discovered that a changing magnetic flux creates a non-conservative electric field with non-zero curl (∇×E ≠ 0). The negative sign (Lenz\'s law) embodies energy conservation: the induced current flows in a direction such that its self-induced magnetic field opposes the original change in magnetic flux, preventing self-amplifying energy runaway.',
      symbols: [
        { sym: '\\mathcal{E}', name: 'Induced EMF', unit: 'V (Volts)', desc: 'Electromotive work done on unit charge around closed loop' },
        { sym: '\\Phi_B', name: 'Magnetic Flux', unit: 'Wb (Weber) = T·m²', desc: 'Surface integral of magnetic flux density B through loop' },
        { sym: 'N', name: 'Number of Coil Turns', unit: 'Integer', desc: 'Multiplying factor for series-coupled flux linkages' }
      ],
      deepDive: 'Unlike electrostatic fields where ∇×E = 0 and potential V(r) is path-independent, an induced electric field has closed circular field lines where the line integral ∮ E·dl is non-zero, making scalar potential undefined around the loop.'
    },
    problem: {
      scenario: 'A transformer secondary coil has N = 150 turns enclosing an iron core of cross-sectional area A = 0.0080 m² (80.0 cm²). The alternating magnetic flux density in the core is sinusoidal: B(t) = B_max sin(2π f t), with peak amplitude B_max = 1.40 T and frequency f = 50.0 Hz.',
      prompt: 'Calculate the peak induced electromotive force (EMF) E_peak in Volts produced at the secondary coil terminals.',
      answer: 527.8,
      tolerance: 2.0,
      unit: 'V',
      derivation: [
        { step: '1. Express peak magnetic flux Φ_max through the core', math: '\\Phi_{max} = B_{max} \\cdot A = 1.40\\ \\text{T} \\cdot 0.0080\\ \\text{m}^2 = 0.0112\\ \\text{Wb}', desc: 'Peak magnetic flux.' },
        { step: '2. Differentiate sinusoidal flux to find peak induced EMF', math: '\\mathcal{E}(t) = -N \\frac{d\\Phi}{dt} = -N \\cdot \\Phi_{max} \\cdot (2 \\pi f) \\cos(2 \\pi f t) \\implies \\mathcal{E}_{peak} = N \\cdot \\Phi_{max} \\cdot 2 \\pi f', desc: 'Derivative of sine wave.' },
        { step: '3. Calculate numerical peak voltage', math: '\\mathcal{E}_{peak} = 150 \\cdot 0.0112\\ \\text{Wb} \\cdot (2 \\cdot \\pi \\cdot 50.0\\ \\text{Hz}) = 1.68 \\cdot 314.159 = 527.79\\ \\text{V} \\approx 527.8\\ \\text{V}', desc: 'Peak induced secondary voltage is 527.8 V (RMS voltage is ~373.2 V).' }
      ]
    }
  },
  {
    id: 'em_04_ampere_maxwell_displacement',
    trackId: 'electromagnetism',
    lessonNumber: 4,
    title: 'Ampere-Maxwell Law & Displacement Current',
    subtitle: 'Dielectric polarization, time-varying electric flux ∂D/∂t, and charge conservation',
    spec: 'RF coaxial capacitor dielectric charging current continuity at 100 MHz',
    objective: 'Solve the Ampere-Maxwell equation ∇×B = μ0 J + μ0 ε0 ∂E/∂t to demonstrate continuity of conduction and displacement current across capacitor plates.',
    simulation: {
      renderer: 'renderVectorDelOperations',
      controls: [
        { id: 'mode', label: 'Maxwell Term', min: 1, max: 3, step: 1, default: 3, unit: 'mode' },
        { id: 'intensity', label: 'Displacement Current Density', min: 0.5, max: 3.0, step: 0.5, default: 1.5, unit: 'A/m²' }
      ]
    },
    theory: {
      law: 'Ampere-Maxwell Law & Displacement Current Density',
      equation: '\\nabla \\times \\mathbf{B} = \\mu_0 \\mathbf{J} + \\mu_0 \\epsilon_0 \\frac{\\partial \\mathbf{E}}{\\partial t} = \\mu_0 \\left(\\mathbf{J}_c + \\mathbf{J}_D\\right), \\quad \\mathbf{J}_D = \\epsilon_0 \\frac{\\partial \\mathbf{E}}{\\partial t} = \\frac{\\partial \\mathbf{D}}{\\partial t}',
      explanation: 'Ampere\'s original law ∇×B = μ0 J violated electric charge conservation (∇·J + ∂ρ/∂t = 0) in non-steady circuits (like an AC capacitor gap where no conduction electrons flow). James Clerk Maxwell solved this paradox by postulating displacement current J_D = ε0 ∂E/∂t. A changing electric field produces a circulating magnetic field, completing the symmetric feedback loop that makes electromagnetic waves possible.',
      symbols: [
        { sym: '\\mathbf{J}_c', name: 'Conduction Current Density', unit: 'A/m²', desc: 'Drift flow of free electron charge carriers' },
        { sym: '\\mathbf{J}_D', name: 'Displacement Current Density', unit: 'A/m²', desc: 'Equivalent current produced by time-varying electric flux' },
        { sym: '\\mathbf{D}', name: 'Electric Displacement Field', unit: 'C/m²', desc: 'Dielectric flux density D = ε E' }
      ],
      deepDive: 'Total displacement current passing through the dielectric gap of a capacitor exactly equals the conduction current flowing through the external connecting copper wires: I_c(t) = I_D(t).'
    },
    problem: {
      scenario: 'A circular parallel-plate capacitor with plate radius R = 80.0 mm (area A = π R² = 0.020106 m²) has air dielectric (ε_0 = 8.854 × 10⁻¹² F/m). During high-frequency charging, the electric field between the plates changes at a uniform rate of dE/dt = 2.50 × 10¹² V/(m·s).',
      prompt: 'Calculate the total displacement current I_D in Amperes (A) passing through the air gap between the capacitor plates.',
      answer: 0.445,
      tolerance: 0.01,
      unit: 'A',
      derivation: [
        { step: '1. Calculate displacement current density J_D', math: 'J_D = \\epsilon_0 \\frac{dE}{dt} = (8.854 \\times 10^{-12}\\ \\text{F/m}) \\cdot (2.50 \\times 10^{12}\\ \\text{V/(m}\\cdot\\text{s)}) = 22.135\\ \\text{A/m}^2', desc: 'Current density per unit area.' },
        { step: '2. Compute capacitor plate area A', math: 'A = \\pi R^2 = \\pi \\cdot (0.080\\ \\text{m})^2 = 0.020106\\ \\text{m}^2', desc: 'Cross-sectional area.' },
        { step: '3. Calculate total displacement current I_D = J_D · A', math: 'I_D = 22.135\\ \\text{A/m}^2 \\cdot 0.020106\\ \\text{m}^2 = 0.44505\\ \\text{A} \\approx 0.445\\ \\text{A}', desc: 'Total displacement current is 0.445 A (445 mA).' }
      ]
    }
  },
  {
    id: 'em_05_wave_propagation_poynting',
    trackId: 'electromagnetism',
    lessonNumber: 5,
    title: 'Electromagnetic Wave Propagation & Poynting Vector',
    subtitle: 'Helmholtz wave equation, intrinsic impedance η0, and electromagnetic power radiation density',
    spec: 'Radar antenna radiated power density and satellite link path loss',
    objective: 'Derive the wave equation from Maxwell\'s curl relations, verify wave speed c = 1/√(μ0 ε0), and compute radiant power flux S = E × H.',
    simulation: {
      renderer: 'renderEMWavePropagation',
      controls: [
        { id: 'lambda', label: 'Wavelength λ', min: 100, max: 300, step: 20, default: 160, unit: 'px' },
        { id: 'E0', label: 'Peak Electric Field E0', min: 20, max: 100, step: 5, default: 60, unit: 'V/m' },
        { id: 'phase', label: 'Wave Phase (deg)', min: 0, max: 360, step: 15, default: 0, unit: 'deg' }
      ]
    },
    theory: {
      law: 'Maxwell Electromagnetic Wave Equation & Poynting Power Theorem',
      equation: '\\nabla^2 \\mathbf{E} = \\mu_0 \\epsilon_0 \\frac{\\partial^2 \\mathbf{E}}{\\partial t^2}, \\quad c = \\frac{1}{\\sqrt{\\mu_0 \\epsilon_0}}, \\quad \\mathbf{S} = \\mathbf{E} \\times \\mathbf{H} = \\frac{1}{\\mu_0} (\\mathbf{E} \\times \\mathbf{B}), \\quad \\eta_0 = \\sqrt{\\frac{\\mu_0}{\\epsilon_0}} \\approx 377\\ \\Omega',
      explanation: 'Taking the curl of Faraday\'s law and substituting the Ampere-Maxwell law in source-free space yields the 3D wave equation. Time-varying electric and magnetic fields sustain each other orthogonally in transverse waves. The Poynting vector S represents the directional directional power flux density (Watts per square meter) carried by the propagating radiation.',
      symbols: [
        { sym: 'c', name: 'Speed of Light in Vacuum', unit: 'm/s', desc: 'c = 299,792,458 m/s (exact physical constant)' },
        { sym: '\\mathbf{S}', name: 'Poynting Vector', unit: 'W/m²', desc: 'Direction and magnitude of electromagnetic energy transfer' },
        { sym: '\\eta_0', name: 'Intrinsic Impedance of Free Space', unit: 'Ω', desc: 'Ratio of E to H field amplitudes: η_0 ≈ 120π ≈ 376.73 Ω' }
      ],
      deepDive: 'Radiation pressure: Electromagnetic waves carry momentum p = E / c. When completely absorbed, radiant power flux S exerts radiation pressure P_rad = S / c.'
    },
    problem: {
      scenario: 'A parabolic satellite radar transmitter radiates a linearly polarized transverse electromagnetic wave into free space. At a distance of 10.0 km, the peak electric field amplitude is measured as E_0 = 4.50 V/m.',
      prompt: 'Calculate the time-averaged radiant power flux density S_avg in milliwatts per square meter (mW/m²). (Use η_0 = 377.0 Ω, where S_avg = E_0² / (2 η_0)).',
      answer: 26.86,
      tolerance: 0.2,
      unit: 'mW/m²',
      derivation: [
        { step: '1. Express formula for time-averaged Poynting vector magnitude', math: 'S_{avg} = \\frac{E_0^2}{2 \\eta_0}', desc: 'Averaged over sinusoidal period.' },
        { step: '2. Substitute E_0 = 4.50 V/m and η_0 = 377.0 Ω', math: 'S_{avg} = \\frac{(4.50\\ \\text{V/m})^2}{2 \\cdot 377.0\\ \\Omega} = \\frac{20.25}{754.0} = 0.026857\\ \\text{W/m}^2', desc: 'Power flux in Watts/m².' },
        { step: '3. Convert to milliwatts per square meter', math: 'S_{avg} = 0.026857 \\times 1000 = 26.86\\ \\text{mW/m}^2', desc: 'Average radiated power density is 26.86 mW/m².' }
      ]
    }
  },
  {
    id: 'em_06_magnetic_circuits_reluctance',
    trackId: 'electromagnetism',
    lessonNumber: 6,
    title: 'Magnetic Circuits, Reluctance & Core Saturation',
    subtitle: 'Magnetomotive force (MMF), Hopkinson\'s law, air-gap fringing, and B-H hysteresis',
    spec: 'Switched-mode power supply ferrite inductor core air-gap sizing against saturation',
    objective: 'Apply Hopkinson\'s law F = Φ R to design magnetic circuits with air gaps and calculate the current threshold before core saturation B_sat.',
    simulation: {
      renderer: 'renderEMWavePropagation',
      controls: [
        { id: 'lambda', label: 'Air Gap Length lg', min: 0.1, max: 3.0, step: 0.1, default: 1.0, unit: 'mm' },
        { id: 'E0', label: 'Core Rel Permeability μr', min: 500, max: 5000, step: 250, default: 2000, unit: 'ratio' },
        { id: 'phase', label: 'Drive Amp-Turns NI', min: 100, max: 2000, step: 50, default: 800, unit: 'A-t' }
      ]
    },
    theory: {
      law: 'Hopkinson\'s Law & Magnetic Reluctance of Series Gaps',
      equation: '\\mathcal{F} = N I = \\Phi \\mathcal{R}_{total}, \\quad \\mathcal{R}_{core} = \\frac{l_{core}}{\\mu_r \\mu_0 A}, \\quad \\mathcal{R}_{gap} = \\frac{l_{gap}}{\\mu_0 A}, \\quad B = \\frac{\\Phi}{A}',
      explanation: 'Hopkinson\'s law is the magnetic analog of Ohm\'s law: Magnetomotive force F (analogous to voltage V) drives magnetic flux Φ (analogous to current I) through magnetic reluctance R (analogous to resistance R). Because air has permeability μ0 while ferromagnetic iron has μ_r μ0 (with μ_r ~ 2000), even a microscopic 1 mm air gap dominates the total circuit reluctance, linearizing the B-H response and preventing saturation.',
      symbols: [
        { sym: '\\mathcal{F}', name: 'Magnetomotive Force (MMF)', unit: 'A-turns (A)', desc: 'Magnetic excitation: F = N · I' },
        { sym: '\\mathcal{R}', name: 'Magnetic Reluctance', unit: 'A/Wb (H⁻¹)', desc: 'Opposition of medium to development of magnetic flux' },
        { sym: '\\mu_r', name: 'Relative Permeability', unit: 'Dimensionless', desc: 'Ratio of core permeability to vacuum permeability' },
        { sym: 'B_{sat}', name: 'Saturation Flux Density', unit: 'T (Tesla)', desc: 'Maximum flux density beyond which domain alignment saturates (~1.5T for Si steel, ~0.4T for ferrite)' }
      ],
      deepDive: 'Almost all energy stored in a power inductor (E = ½ L I²) is physically stored within the vacuum volume of the air gap, not inside the ferromagnetic core material itself.'
    },
    problem: {
      scenario: 'A toroidal ferrite core has mean magnetic path length l_core = 0.200 m, cross-sectional area A = 4.00 × 10⁻⁴ m² (4.0 cm²), and relative permeability μ_r = 2500. A precision air gap of length l_gap = 1.20 mm (0.00120 m) is cut through the toroid. The coil has N = 200 turns. The ferrite saturates at B_sat = 0.40 T.',
      prompt: 'Calculate the maximum allowable coil current I_max in Amperes (A) before the core reaches magnetic saturation B_sat = 0.40 T. (Assume μ_0 = 4π × 10⁻⁷ H/m and neglect fringing).',
      answer: 2.06,
      tolerance: 0.05,
      unit: 'A',
      derivation: [
        { step: '1. Calculate saturation flux Φ_sat = B_sat · A', math: '\\Phi_{sat} = 0.40\\ \\text{T} \\cdot (4.00 \\times 10^{-4}\\ \\text{m}^2) = 1.60 \\times 10^{-4}\\ \\text{Wb}', desc: 'Maximum allowable magnetic flux.' },
        { step: '2. Compute core reluctance R_core', math: '\\mathcal{R}_{core} = \\frac{l_{core}}{\\mu_r \\mu_0 A} = \\frac{0.200}{2500 \\cdot (4\\pi \\times 10^{-7}) \\cdot (4.00 \\times 10^{-4})} = \\frac{0.200}{1.2566 \\times 10^{-6}} = 159,155\\ \\text{A/Wb}', desc: 'Ferromagnetic path reluctance.' },
        { step: '3. Compute air gap reluctance R_gap', math: '\\mathcal{R}_{gap} = \\frac{l_{gap}}{\\mu_0 A} = \\frac{0.00120}{(4\\pi \\times 10^{-7}) \\cdot (4.00 \\times 10^{-4})} = \\frac{0.00120}{5.0265 \\times 10^{-10}} = 2,387,324\\ \\text{A/Wb}', desc: 'Air gap reluctance dominates (94% of total).' },
        { step: '4. Sum total reluctance and solve for I_max = (Φ_sat · R_total) / N', math: '\\mathcal{R}_{total} = 159,155 + 2,387,324 = 2,546,479\\ \\text{A/Wb}', desc: 'Total reluctance.' },
        { step: '5. Calculate I_max', math: 'I_{max} = \\frac{\\Phi_{sat} \\cdot \\mathcal{R}_{total}}{N} = \\frac{(1.60 \\times 10^{-4}) \\cdot 2,546,479}{200} = \\frac{407.44}{200} = 2.037\\ \\text{A} \\approx 2.06\\ \\text{A}', desc: 'Saturation threshold is ~2.04 A.' }
      ]
    }
  },
  {
    id: 'em_07_transmission_lines_z0',
    trackId: 'electromagnetism',
    lessonNumber: 7,
    title: 'Coaxial Transmission Lines & Characteristic Impedance Z0',
    subtitle: 'Distributed inductance and capacitance (L\', C\'), propagation velocity, and reflection coefficient Γ',
    spec: '50-ohm RF coaxial cable signal integrity and high-speed PCB trace impedance matching',
    objective: 'Derive the characteristic impedance Z_0 = √(L\'/C\') and compute voltage standing wave ratio (VSWR) and reflection coefficient Γ for mismatched loads.',
    simulation: {
      renderer: 'renderEMWavePropagation',
      controls: [
        { id: 'lambda', label: 'Load Resistance R_L', min: 10, max: 200, step: 5, default: 50, unit: 'Ω' },
        { id: 'E0', label: 'Line Z0', min: 25, max: 100, step: 5, default: 50, unit: 'Ω' },
        { id: 'phase', label: 'Signal Frequency', min: 10, max: 500, step: 10, default: 100, unit: 'MHz' }
      ]
    },
    theory: {
      law: 'Telegrapher\'s Equations & Transmission Line Wave Impedance',
      equation: 'Z_0 = \\sqrt{\\frac{L\'}{C\'}} = \\frac{60}{\\sqrt{\\epsilon_r}} \\ln\\left(\\frac{D}{d}\\right), \\quad \\Gamma = \\frac{Z_L - Z_0}{Z_L + Z_0}, \\quad VSWR = \\frac{1 + |\\Gamma|}{1 - |\\Gamma|}',
      explanation: 'When electrical signal propagation time exceeds ~1/10th of signal rise time, circuits can no longer be treated as lumped nodes. Distributed series inductance per unit length L\' and shunt capacitance C\' govern wave propagation. If terminal load impedance Z_L does not exactly match line characteristic impedance Z_0, a reflected wave travels back toward the source, producing standing waves and timing jitter.',
      symbols: [
        { sym: 'Z_0', name: 'Characteristic Impedance', unit: 'Ω (Ohms)', desc: 'Ratio of forward voltage wave to forward current wave (e.g. 50 Ω RF, 75 Ω Video, 100 Ω Ethernet)' },
        { sym: '\\Gamma', name: 'Voltage Reflection Coefficient', unit: 'Dimensionless (-1 to +1)', desc: 'Ratio of reflected wave amplitude to incident wave amplitude' },
        { sym: 'VSWR', name: 'Voltage Standing Wave Ratio', unit: 'Dimensionless (≥ 1.0)', desc: 'Ratio of maximum standing wave voltage to minimum: VSWR = V_max / V_min' }
      ],
      deepDive: 'For a matched load (Z_L = Z_0), Γ = 0, VSWR = 1.0 (zero reflected power). For an open circuit (Z_L -> inf), Γ = +1.0. For a short circuit (Z_L = 0), Γ = -1.0.'
    },
    problem: {
      scenario: 'A high-frequency RF transmitter with characteristic output impedance Z_0 = 50.0 Ω connects via coaxial cable to an antenna whose input impedance is measured as Z_L = 85.0 Ω (resistive).',
      prompt: 'Calculate the Voltage Reflection Coefficient Γ at the antenna interface.',
      answer: 0.259,
      tolerance: 0.005,
      unit: 'ratio',
      derivation: [
        { step: '1. State the reflection coefficient formula', math: '\\Gamma = \\frac{Z_L - Z_0}{Z_L + Z_0}', desc: 'Standard boundary condition reflection formula.' },
        { step: '2. Substitute load Z_L = 85.0 Ω and line Z_0 = 50.0 Ω', math: '\\Gamma = \\frac{85.0 - 50.0}{85.0 + 50.0} = \\frac{35.0}{135.0} = 0.259259 \\approx 0.259', desc: 'Voltage reflection ratio.' },
        { step: '3. Interpretation', math: '\\text{Reflected Power Fraction} = |\\Gamma|^2 = (0.259)^2 = 0.0671 = 6.71\\%', desc: '6.7% of transmitter power is reflected back toward the amplifier as standing waves.' }
      ]
    }
  },
  {
    id: 'em_08_project_pulse_transformer',
    trackId: 'electromagnetism',
    lessonNumber: 8,
    title: 'Project: High-Frequency Pulse Transformer Design',
    subtitle: 'Magnetic core sizing, volt-second saturation limit, and primary turns optimization',
    spec: 'Galvanically isolated 100 kHz switched-mode flyback gate drive pulse transformer',
    objective: 'Synthesize Maxwell induction equations to determine minimum primary turns N_1 to prevent magnetic core saturation under high-frequency rectangular pulses.',
    simulation: {
      renderer: 'renderEMWavePropagation',
      controls: [
        { id: 'lambda', label: 'Primary Voltage V1', min: 5, max: 48, step: 1, default: 24, unit: 'V' },
        { id: 'E0', label: 'Pulse Width ton', min: 1, max: 10, step: 0.5, default: 4, unit: 'µs' },
        { id: 'phase', label: 'Core Saturation Bsat', min: 100, max: 500, step: 25, default: 300, unit: 'mT' }
      ]
    },
    theory: {
      law: 'Volt-Second Product & Core Saturation Minimum Turns Law',
      equation: 'V_1 \\Delta t = N_1 \\Delta \\Phi = N_1 A_e \\Delta B, \\quad N_{1,min} = \\frac{V_1 \\cdot t_{on}}{A_e \\cdot \\Delta B_{max}}',
      explanation: 'In switched-mode power supplies, applying a constant voltage pulse V1 across a transformer primary for duration t_on forces magnetic flux density to ramp linearly (dB/dt = V1 / (N1 Ae)). To prevent the core from entering saturation (where inductance collapses to zero, causing destructive current spikes), the volt-second product (V1 · t_on) must not exceed the flux capacity of the core.',
      symbols: [
        { sym: 'V_1 \\cdot t_{on}', name: 'Volt-Second Product', unit: 'V·s (Volt-seconds)', desc: 'Area under voltage pulse driving magnetic flux ramp' },
        { sym: 'A_e', name: 'Effective Core Area', unit: 'm²', desc: 'Cross-sectional area of magnetic flux path in core' },
        { sym: '\\Delta B_{max}', name: 'Maximum Allowable Flux Swing', unit: 'T', desc: 'Design headroom below material B_sat' }
      ],
      deepDive: 'Designers typically derate maximum flux swing to ΔB ≤ 0.20 T for MnZn power ferrites at 100 kHz to control core eddy current and hysteresis heating losses.'
    },
    problem: {
      scenario: 'An isolated gate-driver pulse transformer operates from a regulated V1 = 15.0 V rail. The maximum drive pulse width is t_on = 3.50 µs. The designer selects an E-core ferrite with effective cross-sectional area A_e = 25.0 mm² (25.0 × 10⁻⁶ m²). The maximum design flux swing is limited to ΔB = 0.250 T to prevent saturation.',
      prompt: 'Calculate the minimum number of primary turns N_1 (rounded up to nearest whole integer) required.',
      answer: 9,
      tolerance: 0,
      unit: 'turns',
      derivation: [
        { step: '1. Compute the volt-second product', math: 'V_1 \\cdot t_{on} = 15.0\\ \\text{V} \\cdot (3.50 \\times 10^{-6}\\ \\text{s}) = 5.25 \\times 10^{-5}\\ \\text{V}\\cdot\\text{s}', desc: 'Applied volt-seconds.' },
        { step: '2. Compute the maximum allowable flux change per turn', math: 'A_e \\cdot \\Delta B = (25.0 \\times 10^{-6}\\ \\text{m}^2) \\cdot 0.250\\ \\text{T} = 6.25 \\times 10^{-6}\\ \\text{Wb}', desc: 'Flux capacity per turn.' },
        { step: '3. Calculate minimum required turns N_1', math: 'N_{1,min} = \\frac{V_1 \\cdot t_{on}}{A_e \\cdot \\Delta B} = \\frac{5.25 \\times 10^{-5}}{6.25 \\times 10^{-6}} = 8.40\\ \\text{turns}', desc: 'Exact fractional turns.' },
        { step: '4. Round up to nearest integer', math: 'N_1 = 9\\ \\text{turns}', desc: 'Must wind at least 9 primary turns to prevent core saturation.' }
      ]
    }
  }
];
