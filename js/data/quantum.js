/**
 * Track 6: Quantum Theory & Particle Physics
 * 8 Lessons covering Planck quantization, photoelectric effect, de Broglie waves, Schrödinger equations, tunneling & the Standard Model.
 */

const LESSONS_QUANTUM = [
  {
    id: 'quant_01_planck_blackbody',
    trackId: 'quantum',
    lessonNumber: 1,
    title: 'Blackbody Radiation & Planck\'s Quantization',
    subtitle: 'Ultraviolet catastrophe resolution, spectral energy density, and Wien\'s displacement law',
    spec: 'High-temperature thermal pyrometry and incandescent radiation spectral measurement',
    objective: 'Apply Planck\'s law and Wien\'s displacement law λ_max T = b to compute peak thermal emission wavelengths and photon energy quanta E = hν.',
    simulation: {
      renderer: 'renderInfiniteWell',
      controls: [
        { id: 'n', label: 'Temperature T (x1000 K)', min: 1, max: 8, step: 1, default: 3, unit: 'x1000 K' },
        { id: 'L', label: 'Spectral Bandwidth', min: 0.5, max: 3.0, step: 0.25, default: 1.0, unit: 'µm' }
      ]
    },
    theory: {
      law: 'Planck\'s Spectral Energy Density & Wien\'s Displacement Law',
      equation: 'u(\\lambda, T) = \\frac{8\\pi h c}{\\lambda^5} \\frac{1}{e^{\\frac{h c}{\\lambda k_B T}} - 1}, \\quad \\lambda_{max} T = b \\approx 2.8978 \\times 10^{-3}\\ \\text{m}\\cdot\\text{K}, \\quad E = h \\nu',
      explanation: 'Classical equipartition of energy predicted that standing electromagnetic modes in an incandescent cavity would radiate infinite energy at ultraviolet frequencies (the ultraviolet catastrophe). Max Planck resolved this in 1900 by introducing the radical hypothesis that atomic oscillators can emit or absorb electromagnetic energy only in discrete quantized packets (quanta) of magnitude E = hν.',
      symbols: [
        { sym: 'h', name: 'Planck\'s Constant', unit: 'J·s (Joule-seconds)', desc: 'Fundamental quantum action constant: h = 6.626 × 10⁻³⁴ J·s' },
        { sym: 'k_B', name: 'Boltzmann Constant', unit: 'J/K', desc: 'Thermal energy scale constant: k_B = 1.3806 × 10⁻²³ J/K' },
        { sym: '\\lambda_{max}', name: 'Peak Emission Wavelength', unit: 'm / nm', desc: 'Wavelength at which spectral radiance reaches absolute maximum' },
        { sym: 'T', name: 'Absolute Temperature', unit: 'K (Kelvin)', desc: 'Thermodynamic temperature' }
      ],
      deepDive: 'Wien\'s displacement law explains why heating metal causes it to glow first in deep infrared, then dull red (1000 K), orange, yellow (3000 K), and finally blinding white (6000 K, equivalent to the Sun\'s photosphere).'
    },
    problem: {
      scenario: 'An optical pyrometer measures thermal radiation emitted by molten titanium inside a vacuum arc remelting furnace. The spectral emission peaks at a wavelength λ_max = 1450.0 nm (1.450 × 10⁻⁶ m).',
      prompt: 'Calculate the absolute thermodynamic temperature T of the molten titanium in Kelvin (K). (Use Wien\'s displacement constant b = 2.898 × 10⁻³ m·K).',
      answer: 1998.6,
      tolerance: 5.0,
      unit: 'K',
      derivation: [
        { step: '1. State Wien\'s displacement law', math: '\\lambda_{max} \\cdot T = b \\implies T = \\frac{b}{\\lambda_{max}}', desc: 'Wien\'s relation.' },
        { step: '2. Substitute given values', math: 'T = \\frac{2.898 \\times 10^{-3}\\ \\text{m}\\cdot\\text{K}}{1.450 \\times 10^{-6}\\ \\text{m}} = 1998.62\\ \\text{K}', desc: 'Numerical evaluation.' },
        { step: '3. Convert to Celsius (optional check)', math: 'T_{Celsius} = 1998.6 - 273.15 = 1725.5^\\circ\\text{C}', desc: 'Matches the liquidus melting point of titanium.' }
      ]
    }
  },
  {
    id: 'quant_02_photoelectric_effect',
    trackId: 'quantum',
    lessonNumber: 2,
    title: 'The Photoelectric Effect & Photon Work Function',
    subtitle: 'Threshold frequency, stopping potential, and kinetic energy of photoelectrons',
    spec: 'Photomultiplier tube (PMT) photocathode sensitivity and solar cell work function',
    objective: 'Apply Einstein\'s photoelectric equation K_max = hν - Φ to determine stopping potentials V_0 and cut-off threshold wavelengths λ_0.',
    simulation: {
      renderer: 'renderInfiniteWell',
      controls: [
        { id: 'n', label: 'Photon Energy (eV)', min: 1.5, max: 6.0, step: 0.25, default: 3.5, unit: 'eV' },
        { id: 'L', label: 'Work Function Φ', min: 1.8, max: 4.5, step: 0.1, default: 2.3, unit: 'eV' }
      ]
    },
    theory: {
      law: 'Einstein\'s Photoelectric Equation',
      equation: 'K_{max} = e V_0 = h \\nu - \\Phi = \\frac{h c}{\\lambda} - \\Phi, \\quad \\nu_0 = \\frac{\\Phi}{h}',
      explanation: 'In 1905, Albert Einstein demonstrated that light travels and interacts with matter as localized stream of particles (photons). Electron emission from a metallic surface is an instantaneous 1-to-1 collision between an incident photon of energy E = hν and a conduction electron. If photon energy is less than the material work function Φ, zero electrons are ejected regardless of how intense or blinding the light beam is.',
      symbols: [
        { sym: 'K_{max}', name: 'Maximum Photoelectron Kinetic Energy', unit: 'J / eV', desc: 'Kinetic energy of fastest ejected electron' },
        { sym: 'V_0', name: 'Stopping Potential', unit: 'V (Volts)', desc: 'Opposing retarding voltage required to halt photocurrent completely' },
        { sym: '\\Phi', name: 'Work Function', unit: 'eV (Electron-volts)', desc: 'Minimum energy required to liberate electron from metal surface' },
        { sym: '\\nu_0', name: 'Threshold Frequency', unit: 'Hz', desc: 'Cutoff frequency below which no emission occurs' }
      ],
      deepDive: '1 electron-volt (eV) = 1.602 × 10⁻¹⁹ Joules. A useful engineering conversion: Photon energy E(eV) ≈ 1240 / λ(nm).'
    },
    problem: {
      scenario: 'A potassium photocathode (work function Φ = 2.25 eV) in a phototube is irradiated with ultraviolet light of wavelength λ = 350.0 nm. (h = 6.626 × 10⁻³⁴ J·s, c = 3.00 × 10⁸ m/s, 1 eV = 1.602 × 10⁻¹⁹ J).',
      prompt: 'Calculate the stopping potential V_0 in Volts (V) required to reduce the photocurrent to zero.',
      answer: 1.29,
      tolerance: 0.05,
      unit: 'V',
      derivation: [
        { step: '1. Calculate incident photon energy in Joules', math: 'E_{photon} = \\frac{h c}{\\lambda} = \\frac{(6.626 \\times 10^{-34}) \\cdot (3.00 \\times 10^8)}{350.0 \\times 10^{-9}} = 5.6794 \\times 10^{-19}\\ \\text{J}', desc: 'Photon energy.' },
        { step: '2. Convert photon energy to electron-volts', math: 'E_{photon} = \\frac{5.6794 \\times 10^{-19}\\ \\text{J}}{1.602 \\times 10^{-19}\\ \\text{J/eV}} = 3.545\\ \\text{eV}', desc: 'Energy in eV.' },
        { step: '3. Compute maximum kinetic energy K_max = hν - Φ', math: 'K_{max} = 3.545\\ \\text{eV} - 2.250\\ \\text{eV} = 1.295\\ \\text{eV}', desc: 'Excess kinetic energy.' },
        { step: '4. Determine stopping potential V_0 = K_max / e', math: 'V_0 = 1.295\\ \\text{V} \\approx 1.29\\ \\text{V}', desc: 'Stopping potential is 1.29 V.' }
      ]
    }
  },
  {
    id: 'quant_03_de_broglie_waves',
    trackId: 'quantum',
    lessonNumber: 3,
    title: 'De Broglie Wavelength & Wave-Particle Duality',
    subtitle: 'Matter waves, momentum-wavelength reciprocity, and Transmission Electron Microscopy',
    spec: 'Transmission Electron Microscope (TEM) sub-angstrom resolving power calculation',
    objective: 'Apply Louis de Broglie\'s matter wave relation λ = h/p to compute the quantum wavelength of accelerated electrons and atomic particles.',
    simulation: {
      renderer: 'renderInfiniteWell',
      controls: [
        { id: 'n', label: 'Accelerating Voltage', min: 10, max: 200, step: 10, default: 80, unit: 'kV' },
        { id: 'L', label: 'Specimen Lattice Constant', min: 0.2, max: 1.0, step: 0.1, default: 0.35, unit: 'nm' }
      ]
    },
    theory: {
      law: 'De Broglie Matter Wave Hypothesis',
      equation: '\\lambda = \\frac{h}{p} = \\frac{h}{m v} = \\frac{h}{\\sqrt{2 m_e e V_{acc}}}',
      explanation: 'In 1924, Louis de Broglie postulated that if electromagnetic light waves exhibit particle properties (photons), then material particles (electrons, protons, atoms) must also possess wave-like nature with wavelength inversely proportional to momentum: λ = h / p. Accelerated electrons diffract through crystal lattices identically to X-rays, providing the physical foundation for electron microscopes.',
      symbols: [
        { sym: '\\lambda', name: 'De Broglie Wavelength', unit: 'm / pm / nm', desc: 'Quantum spatial wavelength associated with moving mass particle' },
        { sym: 'p', name: 'Particle Momentum', unit: 'kg·m/s', desc: 'Classical momentum p = m · v' },
        { sym: 'm_e', name: 'Electron Rest Mass', unit: 'kg', desc: 'm_e = 9.10938 × 10⁻³¹ kg' },
        { sym: 'V_{acc}', name: 'Accelerating Potential', unit: 'V', desc: 'Electric voltage accelerating electrons' }
      ],
      deepDive: 'Because electrons can be accelerated to picometer wavelengths (100,000 times shorter than visible light photons), Transmission Electron Microscopes (TEM) achieve sub-angstrom resolution, resolving individual atoms in a crystal.'
    },
    problem: {
      scenario: 'A Transmission Electron Microscope (TEM) accelerates electrons through an anode potential difference V_acc = 60.0 kV (60,000 V). (h = 6.626 × 10⁻³⁴ J·s, m_e = 9.109 × 10⁻³¹ kg, e = 1.602 × 10⁻¹⁹ C).',
      prompt: 'Calculate the non-relativistic de Broglie wavelength λ of the accelerated electrons in picometers (pm = 10⁻¹² m).',
      answer: 5.01,
      tolerance: 0.05,
      unit: 'pm',
      derivation: [
        { step: '1. Compute kinetic energy of accelerated electron in Joules', math: 'E_k = e \\cdot V_{acc} = (1.602 \\times 10^{-19}\\ \\text{C}) \\cdot (60,000\\ \\text{V}) = 9.612 \\times 10^{-15}\\ \\text{J}', desc: 'Kinetic energy.' },
        { step: '2. Compute electron momentum p = √(2 m_e E_k)', math: 'p = \\sqrt{2 \\cdot (9.109 \\times 10^{-31}) \\cdot (9.612 \\times 10^{-15})} = \\sqrt{1.7511 \\times 10^{-44}} = 1.3233 \\times 10^{-22}\\ \\text{kg}\\cdot\\text{m/s}', desc: 'Momentum.' },
        { step: '3. Calculate de Broglie wavelength λ = h / p', math: '\\lambda = \\frac{6.626 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}}{1.3233 \\times 10^{-22}\\ \\text{kg}\\cdot\\text{m/s}} = 5.007 \\times 10^{-12}\\ \\text{m} = 5.01\\ \\text{pm}', desc: 'Electron wavelength is 5.01 picometers (0.0501 Å), easily resolving atomic crystal planes.' }
      ]
    }
  },
  {
    id: 'quant_04_heisenberg_uncertainty',
    trackId: 'quantum',
    lessonNumber: 4,
    title: 'Heisenberg Uncertainty Principle & Zero-Point Energy',
    subtitle: 'Non-commuting quantum operators, phase space limits, and quantum confinement',
    spec: 'Nanometer semiconductor quantum dot energy confinement and transistor gate leakage',
    objective: 'Apply the Heisenberg inequality Δx Δp ≥ ℏ/2 to compute ground state zero-point confinement energies in nanoscale semiconductor devices.',
    simulation: {
      renderer: 'renderInfiniteWell',
      controls: [
        { id: 'n', label: 'Confinement Width Δx', min: 0.2, max: 2.0, step: 0.1, default: 0.5, unit: 'nm' },
        { id: 'L', label: 'Energy State', min: 1, max: 4, step: 1, default: 1, unit: 'state' }
      ]
    },
    theory: {
      law: 'Heisenberg Uncertainty Relations',
      equation: '\\Delta x \\Delta p_x \\ge \\frac{\\hbar}{2}, \\quad \\Delta E \\Delta t \\ge \\frac{\\hbar}{2}, \\quad \\hbar = \\frac{h}{2\\pi} \\approx 1.0546 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}',
      explanation: 'The uncertainty principle is not a flaw of physical measuring instruments; it is an intrinsic mathematical property of wave mechanics (Fourier transform duality). Because a particle is described by a spatial wavepacket ψ(x), confining the position to small uncertainty Δx forces the Fourier momentum spectrum to spread widely (large Δp). A quantum particle can never be brought to absolute rest, giving rise to ground-state Zero-Point Energy.',
      symbols: [
        { sym: '\\Delta x', name: 'Position Uncertainty (Standard Deviation)', unit: 'm / nm', desc: 'Spatial localization width of wavefunction' },
        { sym: '\\Delta p', name: 'Momentum Uncertainty', unit: 'kg·m/s', desc: 'Spread in particle momentum' },
        { sym: '\\hbar', name: 'Reduced Planck Constant (h-bar)', unit: 'J·s', desc: 'Dirac constant: ℏ = h / (2π)' }
      ],
      deepDive: 'In sub-3nm silicon MOSFETs, confining an electron to an ultra-thin gate oxide makes momentum uncertainty so violent that electrons spontaneously leak through the barrier via quantum tunneling.'
    },
    problem: {
      scenario: 'An electron (m_e = 9.109 × 10⁻³¹ kg) is confined inside a semiconductor quantum well of width Δx = 0.400 nm (4.00 × 10⁻¹⁰ m).',
      prompt: 'Calculate the minimum uncertainty in the velocity of the electron (Δv_min) in kilometers per second (km/s). (Use ℏ = 1.055 × 10⁻³⁴ J·s).',
      answer: 144.8,
      tolerance: 1.5,
      unit: 'km/s',
      derivation: [
        { step: '1. State Heisenberg momentum uncertainty bound', math: '\\Delta p_{min} = \\frac{\\hbar}{2 \\Delta x}', desc: 'Minimum momentum spread.' },
        { step: '2. Express velocity uncertainty Δv = Δp / m_e', math: '\\Delta v_{min} = \\frac{\\hbar}{2 \\cdot m_e \\cdot \\Delta x}', desc: 'Velocity spread.' },
        { step: '3. Substitute values and solve', math: '\\Delta v_{min} = \\frac{1.055 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s}}{2 \\cdot (9.109 \\times 10^{-31}\\ \\text{kg}) \\cdot (4.00 \\times 10^{-10}\\ \\text{m})} = \\frac{1.055 \\times 10^{-34}}{7.2872 \\times 10^{-40}} = 144,774\\ \\text{m/s}', desc: 'Velocity uncertainty is ~144.8 km/s.' }
      ]
    }
  },
  {
    id: 'quant_05_schrodinger_infinite_well',
    trackId: 'quantum',
    lessonNumber: 5,
    title: 'Schrödinger Equation & 1D Infinite Potential Well',
    subtitle: 'Stationary eigenstates, energy quantization, and probability density |ψ|²',
    spec: 'Quantum well laser diode active layer emission wavelength determination',
    objective: 'Solve the 1D time-independent Schrödinger equation to compute discrete quantized energy levels E_n = n² π² ℏ² / (2 m L²) and plot standing probability densities.',
    simulation: {
      renderer: 'renderInfiniteWell',
      controls: [
        { id: 'n', label: 'Quantum Number n', min: 1, max: 4, step: 1, default: 2, unit: 'level' },
        { id: 'L', label: 'Well Width L', min: 0.5, max: 2.0, step: 0.1, default: 1.0, unit: 'nm' }
      ]
    },
    theory: {
      law: 'Time-Independent Schrödinger Equation & 1D Well Solution',
      equation: '-\\frac{\\hbar^2}{2m} \\frac{d^2\\psi(x)}{dx^2} + V(x)\\psi(x) = E \\psi(x), \\quad E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2 m L^2} = \\frac{n^2 h^2}{8 m L^2}, \\quad \\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right)',
      explanation: 'Erwin Schrödinger formulated wave mechanics where quantum systems are governed by the linear operator equation H ψ = E ψ. For a particle confined within an infinitely deep potential well of width L (V = 0 inside, V = ∞ outside), boundary conditions force the wavefunction to vanish at the walls (ψ(0) = ψ(L) = 0). This geometric confinement forces energy to exist only in discrete quantized eigenvalue states.',
      symbols: [
        { sym: '\\psi_n(x)', name: 'Stationary Wavefunction', unit: 'm⁻¹/²', desc: 'Quantum state amplitude whose square |ψ|² represents probability density' },
        { sym: 'E_n', name: 'Energy Eigenvalue', unit: 'J / eV', desc: 'Quantized energy state for principal quantum number n = 1, 2, 3...' },
        { sym: 'L', name: 'Well Confinement Width', unit: 'nm / m', desc: 'Width of potential barrier' }
      ],
      deepDive: 'Born interpretation: The physical probability of detecting the particle in interval [x, x + dx] is dP = |ψ(x)|² dx. For n = 2, there is an internal node at x = L/2 where probability of finding the electron is exactly ZERO.'
    },
    problem: {
      scenario: 'A Gallium Arsenide (GaAs) quantum-well laser diode traps conduction electrons (effective mass m* = 0.067 m_e = 6.103 × 10⁻³² kg) inside a 1D well of thickness L = 8.00 nm (8.00 × 10⁻⁹ m).',
      prompt: 'Calculate the ground-state energy (n = 1) E_1 of the confined electron in milli-electron-volts (meV). (h = 6.626 × 10⁻³⁴ J·s, 1 eV = 1.602 × 10⁻¹⁹ J).',
      answer: 11.2,
      tolerance: 0.2,
      unit: 'meV',
      derivation: [
        { step: '1. State energy formula E_n = n² h² / (8 m* L²)', math: 'E_1 = \\frac{(1)^2 \\cdot (6.626 \\times 10^{-34}\\ \\text{J}\\cdot\\text{s})^2}{8 \\cdot (6.103 \\times 10^{-32}\\ \\text{kg}) \\cdot (8.00 \\times 10^{-9}\\ \\text{m})^2}', desc: 'Ground state calculation.' },
        { step: '2. Compute numerator and denominator in Joules', math: 'E_1 = \\frac{4.3904 \\times 10^{-67}}{8 \\cdot (6.103 \\times 10^{-32}) \\cdot (64.0 \\times 10^{-18})} = \\frac{4.3904 \\times 10^{-67}}{3.1247 \\times 10^{-47}} = 1.4051 \\times 10^{-20}\\ \\text{J}', desc: 'Energy in Joules.' },
        { step: '3. Convert to milli-electron-volts (meV)', math: 'E_1 = \\frac{1.4051 \\times 10^{-20}\\ \\text{J}}{1.602 \\times 10^{-19}\\ \\text{J/eV}} \\times 1000 = 0.01121\\ \\text{eV} \\times 1000 = 11.21\\ \\text{meV} \\approx 11.2\\ \\text{meV}', desc: 'Ground state confinement energy is 11.2 meV.' }
      ]
    }
  },
  {
    id: 'quant_06_quantum_tunneling',
    trackId: 'quantum',
    lessonNumber: 6,
    title: 'Quantum Tunneling & Finite Barrier Transmission',
    subtitle: 'Evanescent wave decay, transmission coefficient T, and Scanning Tunneling Microscopy (STM)',
    spec: 'Scanning Tunneling Microscope (STM) atomic topography and Esaki tunnel diode switching',
    objective: 'Calculate the exponential transmission probability T ≈ e^(-2κa) for a particle penetrating a finite potential barrier V_0 > E.',
    simulation: {
      renderer: 'renderInfiniteWell',
      controls: [
        { id: 'n', label: 'Barrier Height V0', min: 2, max: 8, step: 0.5, default: 4, unit: 'eV' },
        { id: 'L', label: 'Barrier Thickness a', min: 0.2, max: 1.5, step: 0.1, default: 0.5, unit: 'nm' }
      ]
    },
    theory: {
      law: 'Quantum Barrier Penetration & Tunneling Transmission Law',
      equation: 'T \\approx e^{-2 \\kappa a}, \\quad \\kappa = \\sqrt{\\frac{2 m (V_0 - E)}{\\hbar^2}}, \\quad I_{tunnel} \\propto V_{bias} \\cdot e^{-2 \\kappa d}',
      explanation: 'In classical mechanics, a particle of energy E colliding with a potential barrier of height V_0 > E is 100% reflected. In quantum mechanics, the wavefunction does not stop abruptly; inside the barrier it becomes an evanescent exponential decay ψ(x) ∝ e^(-κx). If the barrier is thin (~1 nm), the wavefunction emerges with non-zero amplitude on the other side, allowing the particle to tunnel directly through the forbidden zone.',
      symbols: [
        { sym: 'T', name: 'Tunneling Transmission Probability', unit: 'Dimensionless (0 to 1)', desc: 'Fraction of incident particles penetrating barrier' },
        { sym: '\\kappa', name: 'Decay Constant', unit: 'm⁻¹', desc: 'Attenuation rate inside barrier' },
        { sym: 'V_0 - E', name: 'Barrier Height Deficit', unit: 'eV / J', desc: 'Energy difference between barrier top and particle energy' },
        { sym: 'a', name: 'Barrier Thickness', unit: 'nm / m', desc: 'Width of potential barrier' }
      ],
      deepDive: 'Because tunneling current I_tunnel depends exponentially on barrier separation d, an STM tip moving just 0.1 nm closer to a sample causes an entire order of magnitude (10x) increase in tunneling current, allowing atomic-resolution imaging.'
    },
    problem: {
      scenario: 'An electron (m_e = 9.109 × 10⁻³¹ kg, ℏ = 1.055 × 10⁻³⁴ J·s) with kinetic energy E = 2.00 eV approaches an energy barrier of height V_0 = 5.00 eV (energy deficit V_0 - E = 3.00 eV = 4.806 × 10⁻¹⁹ J). The barrier width is a = 0.500 nm (5.00 × 10⁻¹⁰ m).',
      prompt: 'Calculate the decay constant κ in reciprocal nanometers (nm⁻¹).',
      answer: 8.87,
      tolerance: 0.1,
      unit: 'nm⁻¹',
      derivation: [
        { step: '1. State decay constant equation', math: '\\kappa = \\frac{\\sqrt{2 m_e (V_0 - E)}}{\\hbar}', desc: 'Wave attenuation constant.' },
        { step: '2. Compute product in numerator', math: '2 m_e (V_0 - E) = 2 \\cdot (9.109 \\times 10^{-31}) \\cdot (4.806 \\times 10^{-19}) = 8.7556 \\times 10^{-49}\\ \\text{kg}\\cdot\\text{J}', desc: 'Numerator inside square root.' },
        { step: '3. Take square root', math: '\\sqrt{8.7556 \\times 10^{-49}} = 9.3571 \\times 10^{-25}\\ \\text{kg}\\cdot\\text{m/s}', desc: 'Square root.' },
        { step: '4. Divide by ℏ and convert to nm⁻¹', math: '\\kappa = \\frac{9.3571 \\times 10^{-25}}{1.055 \\times 10^{-34}} = 8.8693 \\times 10^9\\ \\text{m}^{-1} = 8.87\\ \\text{nm}^{-1}', desc: 'Decay constant is 8.87 nm⁻¹.' }
      ]
    }
  },
  {
    id: 'quant_07_standard_model_particles',
    trackId: 'quantum',
    lessonNumber: 7,
    title: 'The Standard Model & Fundamental Particle Physics',
    subtitle: 'Quarks, leptons, gauge vector bosons, color charge, and the Higgs mechanism',
    spec: 'High-energy particle accelerator hadron collisions and invariant mass reconstruction',
    objective: 'Classify fundamental particles into fermions (quarks, leptons) and bosons (gauge, scalar), and calculate relativistic invariant four-momentum mass E² = (pc)² + (m0 c²)².',
    simulation: {
      renderer: 'renderInfiniteWell',
      controls: [
        { id: 'n', label: 'Collision Energy (GeV)', min: 10, max: 200, step: 10, default: 91, unit: 'GeV' },
        { id: 'L', label: 'Particle Generation', min: 1, max: 3, step: 1, default: 1, unit: 'gen' }
      ]
    },
    theory: {
      law: 'The Standard Model of Particle Physics & Relativistic Invariant Mass',
      equation: 'E^2 = (p c)^2 + (m_0 c^2)^2, \\quad \\mathcal{L}_{SM} = -\\frac{1}{4}F_{\\mu\\nu}F^{\\mu\\nu} + i\\bar{\\psi}\\gamma^\\mu D_\\mu \\psi + |D_\\mu H|^2 - V(H)',
      explanation: 'The Standard Model classifies all known fundamental building blocks of matter into 12 spin-½ fermions (6 quarks: up, down, charm, strange, top, bottom; and 6 leptons: electron, muon, tau, and three neutrinos) organized into 3 generations. Four fundamental interactions govern them: Electromagnetism (mediated by photons γ), Strong Force (mediated by 8 gluons g holding quarks into hadrons), Weak Force (mediated by W±, Z0 bosons causing radioactive beta decay), and the Higgs field providing inertial mass.',
      symbols: [
        { sym: 'E', name: 'Total Relativistic Energy', unit: 'GeV (Giga-electron-volts)', desc: 'Sum of rest mass energy and kinetic momentum' },
        { sym: 'm_0', name: 'Rest Mass', unit: 'MeV/c² or GeV/c²', desc: 'Invariant scalar mass of fundamental particle' },
        { sym: 'p', name: 'Relativistic Momentum', unit: 'GeV/c', desc: 'p = γ m_0 v where γ = 1 / √(1 - v²/c²)' }
      ],
      deepDive: 'Protons and neutrons are NOT fundamental; a proton is a composite baryon composed of two Up quarks and one Down quark (uud, net charge +1e), bound by color charge gluon exchange.'
    },
    problem: {
      scenario: 'In a particle collision at CERN, a neutral Z0 weak vector boson (rest mass m_Z = 91.20 GeV/c²) decays into an electron-positron pair. The Z0 boson was moving with relativistic momentum p = 45.0 GeV/c when it decayed.',
      prompt: 'Calculate the total relativistic energy E of the Z0 boson in Giga-electron-volts (GeV).',
      answer: 101.7,
      tolerance: 0.5,
      unit: 'GeV',
      derivation: [
        { step: '1. State Einstein\'s energy-momentum invariant relation', math: 'E^2 = (p c)^2 + (m_0 c^2)^2', desc: 'Relativistic invariant relation.' },
        { step: '2. Substitute given values (in natural units where c = 1)', math: 'E^2 = (45.0)^2 + (91.20)^2 = 2025.0 + 8317.44 = 10,342.44\\ \\text{GeV}^2', desc: 'Sum of squares.' },
        { step: '3. Take square root to find total energy E', math: 'E = \\sqrt{10,342.44} = 101.698\\ \\text{GeV} \\approx 101.7\\ \\text{GeV}', desc: 'Total relativistic energy is 101.7 GeV.' }
      ]
    }
  },
  {
    id: 'quant_08_project_stm_sensor',
    trackId: 'quantum',
    lessonNumber: 8,
    title: 'Project: Scanning Tunneling Microscope (STM) Sensor',
    subtitle: 'Integrated quantum engineering: piezoelectric servo loop and atomic current sensitivity',
    spec: 'Sub-angstrom atomic surface profilometry tip separation and feedback loop tuning',
    objective: 'Synthesize quantum barrier penetration equations to calculate the exact percentage change in tunneling current per 0.10 nm change in vacuum gap.',
    simulation: {
      renderer: 'renderInfiniteWell',
      controls: [
        { id: 'n', label: 'Tip Voltage Bias', min: 0.1, max: 2.0, step: 0.1, default: 0.8, unit: 'V' },
        { id: 'L', label: 'Work Function (eV)', min: 3.5, max: 5.5, step: 0.25, default: 4.5, unit: 'eV' }
      ]
    },
    theory: {
      law: 'STM Tunneling Current Distance Sensitivity Law',
      equation: 'I(d) = I_0 e^{-2 \\kappa d}, \\quad \\frac{\\Delta I}{I} \\approx -2 \\kappa \\Delta d, \\quad \\kappa = \\frac{\\sqrt{2 m_e \\Phi}}{\\hbar} \\approx 5.12 \\sqrt{\\Phi\\text{ (eV)}}\\ \\text{nm}^{-1}',
      explanation: 'The Scanning Tunneling Microscope invented by Binnig and Rohrer exploits the extreme distance sensitivity of quantum tunneling. Because current decays exponentially with tip-sample distance d, a tungsten tip raster-scanned across a conducting surface can detect individual atomic vacancies and steps by measuring sub-picoampere current fluctuations.',
      symbols: [
        { sym: 'I(d)', name: 'Tunneling Current', unit: 'nA / pA', desc: 'Current tunneling across vacuum barrier' },
        { sym: 'd', name: 'Vacuum Barrier Separation', unit: 'nm / Å', desc: 'Tip-to-sample physical spacing (~0.4 to 1.0 nm)' },
        { sym: '\\Phi', name: 'Effective Work Function', unit: 'eV', desc: 'Average barrier potential between tip and substrate' }
      ],
      deepDive: 'For a typical metal surface with Φ = 4.0 eV, κ ≈ 10.2 nm⁻¹. Moving the tip just 0.1 nm (1 Angstrom) changes tunneling current by factor e^(2 · 10.2 · 0.1) = e^2.04 ≈ 7.7x (a 670% increase).'
    },
    problem: {
      scenario: 'An ultra-high-vacuum STM operates on a gold sample where the effective tunneling barrier height is Φ = 4.50 eV. The decay constant is κ = 5.12 · √(4.50) = 10.86 nm⁻¹. The tip is initially at distance d1 with baseline current I1 = 1.00 nA. A piezo actuator retracts the tip by Δd = 0.080 nm (0.80 Å).',
      prompt: 'Calculate the new tunneling current I2 in nano-amperes (nA).',
      answer: 0.176,
      tolerance: 0.01,
      unit: 'nA',
      derivation: [
        { step: '1. State the ratio of tunneling currents I2 / I1', math: '\\frac{I_2}{I_1} = e^{-2 \\kappa \\Delta d}', desc: 'Exponential distance decay.' },
        { step: '2. Compute the exponent factor', math: '2 \\kappa \\Delta d = 2 \\cdot (10.86\\ \\text{nm}^{-1}) \\cdot (0.080\\ \\text{nm}) = 1.7376', desc: 'Exponent value.' },
        { step: '3. Evaluate the exponential ratio', math: 'e^{-1.7376} = 0.17594', desc: 'Current drops to 17.6% of original value.' },
        { step: '4. Compute new current I2', math: 'I_2 = 1.00\\ \\text{nA} \\cdot 0.17594 = 0.176\\ \\text{nA}', desc: 'New current is 0.176 nA (176 pA).' }
      ]
    }
  }
];
