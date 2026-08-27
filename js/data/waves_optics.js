/**
 * Track 5: Waves, Acoustics & Optical Systems
 * 8 Lessons covering wave equations, acoustic SPL decibels, Doppler effect, Snell's law, TIR, diffraction & fiber optics.
 */

const LESSONS_WAVES_OPTICS = [
  {
    id: 'wave_01_wave_equation_speed',
    trackId: 'waves_optics',
    lessonNumber: 1,
    title: '1D Classical Wave Equation & Phase Velocity',
    subtitle: 'Partial differential wave equations, tension vs mass density, and dispersion relations',
    spec: 'Vibrating structural cable tension monitoring and acoustic velocity in solids',
    objective: 'Solve the classical 1D wave equation ∂²y/∂t² = v² ∂²y/∂x² to determine phase velocity v = √(T/μ) and harmonic propagation parameters.',
    simulation: {
      renderer: 'renderSnellTIR',
      controls: [
        { id: 'n1', label: 'Tension T (N/100)', min: 1, max: 10, step: 0.5, default: 4, unit: 'x100 N' },
        { id: 'n2', label: 'Linear Density μ (g/m)', min: 10, max: 200, step: 10, default: 50, unit: 'g/m' },
        { id: 'theta1', label: 'Excitation Freq f (Hz)', min: 10, max: 200, step: 5, default: 50, unit: 'Hz' }
      ]
    },
    theory: {
      law: 'Classical 1D d\'Alembert Wave Equation',
      equation: '\\frac{\\partial^2 y}{\\partial t^2} = v^2 \\frac{\\partial^2 y}{\\partial x^2}, \\quad v = \\sqrt{\\frac{T}{\\mu}}, \\quad y(x, t) = A \\sin(k x - \\omega t), \\quad k = \\frac{2\\pi}{\\lambda}',
      explanation: 'Any physical disturbance obeying Newton\'s second law combined with linear elasticity yields the second-order partial differential wave equation. The phase velocity v is dictated exclusively by the ratio of restoring force (elastic tension T or bulk modulus K) to inertial mass density (linear density μ or volume density ρ). All frequencies travel at identical velocity in non-dispersive media.',
      symbols: [
        { sym: 'v', name: 'Wave Phase Velocity', unit: 'm/s', desc: 'Speed at which constant-phase wave crests propagate' },
        { sym: 'T', name: 'Tension', unit: 'N (Newtons)', desc: 'Restoring mechanical tension force' },
        { sym: '\\mu', name: 'Linear Mass Density', unit: 'kg/m', desc: 'Mass per unit length of string/cable' },
        { sym: 'k', name: 'Wave Number', unit: 'rad/m', desc: 'Spatial frequency: k = 2π / λ' }
      ],
      deepDive: 'The general solution is d\'Alembert\'s superposition y(x, t) = f(x - vt) + g(x + vt), representing right- and left-traveling arbitrary pulse waveforms.'
    },
    problem: {
      scenario: 'A suspension bridge steel stay cable is under tension T = 45.0 kN (45,000 N). The cable has a total mass of 180.0 kg over a span length of 60.0 m (linear mass density μ = 3.00 kg/m).',
      prompt: 'Calculate the propagation speed v of transverse mechanical waves along this stay cable in meters per second (m/s).',
      answer: 122.5,
      tolerance: 0.5,
      unit: 'm/s',
      derivation: [
        { step: '1. Compute linear mass density μ', math: '\\mu = \\frac{m}{L} = \\frac{180.0\\ \\text{kg}}{60.0\\ \\text{m}} = 3.00\\ \\text{kg/m}', desc: 'Mass per meter.' },
        { step: '2. Apply wave speed formula v = √(T / μ)', math: 'v = \\sqrt{\\frac{T}{\\mu}} = \\sqrt{\\frac{45,000\\ \\text{N}}{3.00\\ \\text{kg/m}}} = \\sqrt{15,000} = 122.474\\ \\text{m/s} \\approx 122.5\\ \\text{m/s}', desc: 'Wave speed along the cable is 122.5 m/s.' }
      ]
    }
  },
  {
    id: 'wave_02_acoustics_decibel_spl',
    trackId: 'waves_optics',
    lessonNumber: 2,
    title: 'Acoustic Sound Pressure Level & Decibels (SPL)',
    subtitle: 'Logarithmic sound intensity, threshold of hearing p0, and acoustic impedance Z',
    spec: 'Industrial manufacturing machinery noise abatement and OSHA hearing conservation design',
    objective: 'Convert linear root-mean-square acoustic pressure p_rms into Sound Pressure Level (SPL in dB) and apply acoustic intensity superposition rules.',
    simulation: {
      renderer: 'renderSnellTIR',
      controls: [
        { id: 'n1', label: 'RMS Pressure (mPa)', min: 20, max: 2000, step: 50, default: 200, unit: 'mPa' },
        { id: 'n2', label: 'Distance from Source', min: 1, max: 20, step: 1, default: 4, unit: 'm' },
        { id: 'theta1', label: 'Source Acoustic Power', min: 1, max: 50, step: 2, default: 10, unit: 'W' }
      ]
    },
    theory: {
      law: 'Acoustic Sound Pressure Level Definition & Inverse-Square Radiation',
      equation: 'L_p = 20 \\log_{10}\\left(\\frac{p_{rms}}{p_0}\\right)\\text{ dB}, \\quad p_0 = 20\\ \\mu\\text{Pa}, \\quad I = \\frac{p_{rms}^2}{\\rho c} = \\frac{P_{acoustic}}{4\\pi r^2}',
      explanation: 'Human auditory perception covers an enormous pressure dynamic range spanning over 12 orders of magnitude (from 20 µPa at hearing threshold to > 200 Pa at pain threshold). Acoustics uses the logarithmic decibel (dB) scale. Because power is proportional to pressure squared (I ∝ p²), doubling sound pressure increases SPL by 20 log10(2) ≈ +6.02 dB. Doubling acoustic power increases SPL by 10 log10(2) ≈ +3.01 dB.',
      symbols: [
        { sym: 'L_p', name: 'Sound Pressure Level (SPL)', unit: 'dB (Decibels)', desc: 'Logarithmic measure of sound relative to standard threshold' },
        { sym: 'p_{rms}', name: 'RMS Acoustic Pressure Fluctuation', unit: 'Pa', desc: 'Root-mean-square deviation from ambient atmospheric pressure' },
        { sym: 'p_0', name: 'Auditory Reference Threshold', unit: 'Pa', desc: 'International standard reference: p_0 = 20 µPa = 2.0 × 10⁻⁵ Pa' },
        { sym: 'Z', name: 'Characteristic Acoustic Impedance', unit: 'Pa·s/m (Rayls)', desc: 'Medium property: Z = ρ c (Air ≈ 415 Rayls at 20°C)' }
      ],
      deepDive: 'Two independent, uncorrelated noise sources of equal 80 dB level do not add to 160 dB; their energies add: L_total = 10 log10(10^8 + 10^8) = 80 + 3.01 = 83.0 dB.'
    },
    problem: {
      scenario: 'An industrial gas turbine compressor housing generates an acoustic root-mean-square pressure fluctuation of p_rms = 0.632 Pa measured at an operator workstation.',
      prompt: 'Calculate the Sound Pressure Level (SPL) L_p in decibels (dB). (Use standard reference pressure p_0 = 20.0 µPa = 2.00 × 10⁻⁵ Pa).',
      answer: 90.0,
      tolerance: 0.2,
      unit: 'dB',
      derivation: [
        { step: '1. Compute the pressure ratio p_rms / p_0', math: '\\frac{p_{rms}}{p_0} = \\frac{0.632\\ \\text{Pa}}{2.00 \\times 10^{-5}\\ \\text{Pa}} = 31,600', desc: 'Pressure ratio relative to hearing threshold.' },
        { step: '2. Take common logarithm (base 10)', math: '\\log_{10}(31,600) = 4.49969', desc: 'Logarithmic ratio.' },
        { step: '3. Multiply by 20 to determine decibels', math: 'L_p = 20 \\cdot 4.49969 = 89.994\\ \\text{dB} \\approx 90.0\\ \\text{dB}', desc: 'Sound level is 90.0 dB (exceeds OSHA 85 dB threshold requiring ear protection).' }
      ]
    }
  },
  {
    id: 'wave_03_doppler_effect',
    trackId: 'waves_optics',
    lessonNumber: 3,
    title: 'Doppler Effect in Acoustics & Radar',
    subtitle: 'Wavefront compression, frequency shift, and supersonic Mach shock cone formation',
    spec: 'Doppler radar vehicle velocity measurement and supersonic aircraft sonic boom cone',
    objective: 'Apply the Doppler frequency equation for moving sources and calculate the Mach cone half-angle sin(μ) = 1/M for supersonic flight.',
    simulation: {
      renderer: 'renderSnellTIR',
      controls: [
        { id: 'n1', label: 'Source Speed (Mach M)', min: 0.2, max: 2.5, step: 0.1, default: 0.7, unit: 'Mach' },
        { id: 'n2', label: 'Emission Freq f0', min: 200, max: 1000, step: 50, default: 440, unit: 'Hz' },
        { id: 'theta1', label: 'Ambient Sound Speed', min: 300, max: 360, step: 5, default: 340, unit: 'm/s' }
      ]
    },
    theory: {
      law: 'Classical Acoustic Doppler Equation & Mach Cone Angle',
      equation: 'f\' = f_0 \\left(\\frac{c \\pm v_{obs}}{c \\mp v_{source}}\\right), \\quad \\sin\\mu = \\frac{c}{v_{source}} = \\frac{1}{M} \\quad (\\text{for } M > 1)',
      explanation: 'When a sound source moves relative to a stationary medium, emitted wave crests bunch together ahead of the source (shortening observed wavelength λ\' and raising observed frequency f\') and spread apart behind it (lowering frequency). When the source moves faster than sound (M > 1), wave crests cannot escape ahead; their spherical envelopes form a conical shock front (Mach cone) with apex half-angle μ = arcsin(1/M).',
      symbols: [
        { sym: 'f\'', name: 'Observed Frequency', unit: 'Hz', desc: 'Shifted pitch heard by stationary receiver' },
        { sym: 'f_0', name: 'Source Emitted Frequency', unit: 'Hz', desc: 'Base rest frequency' },
        { sym: 'c', name: 'Speed of Sound in Medium', unit: 'm/s', desc: 'Acoustic wave speed (Air at 20°C ≈ 343 m/s)' },
        { sym: '\\mu', name: 'Mach Cone Half-Angle', unit: 'deg', desc: 'Half-angle of conical sonic boom envelope' }
      ],
      deepDive: 'In radar and optical systems, electromagnetic waves do not require a physical medium; relativistic Doppler shifts depend strictly on relative velocity v_rel between source and receiver.'
    },
    problem: {
      scenario: 'A supersonic military jet flies at Mach M = 1.80 in level flight at altitude where speed of sound is c = 310.0 m/s.',
      prompt: 'Calculate the half-angle of the supersonic Mach cone (μ) in degrees.',
      answer: 33.7,
      tolerance: 0.2,
      unit: 'deg',
      derivation: [
        { step: '1. State the Mach cone geometric relation', math: '\\sin\\mu = \\frac{1}{M}', desc: 'Trigonometric relation between wave propagation and source motion.' },
        { step: '2. Substitute Mach number M = 1.80', math: '\\sin\\mu = \\frac{1}{1.80} = 0.55556', desc: 'Sine of cone half-angle.' },
        { step: '3. Calculate angle μ = arcsin(0.55556)', math: '\\mu = \\arcsin(0.55556) = 33.749^\\circ \\approx 33.7^\\circ', desc: 'Mach cone half-angle is 33.7°.' }
      ]
    }
  },
  {
    id: 'wave_04_snell_tir_fiber',
    trackId: 'waves_optics',
    lessonNumber: 4,
    title: 'Geometric Optics: Snell\'s Law & Total Internal Reflection',
    subtitle: 'Refractive index n, critical angle θc, and optical fiber numerical aperture (NA)',
    spec: 'Telecommunication single-mode optical fiber core-cladding waveguiding',
    objective: 'Apply Snell\'s law n1 sin θ1 = n2 sin θ2, compute critical angle θ_c for total internal reflection, and determine fiber Numerical Aperture NA = √(n_core² - n_clad²).',
    simulation: {
      renderer: 'renderSnellTIR',
      controls: [
        { id: 'n1', label: 'Core Index n1', min: 1.3, max: 1.8, step: 0.05, default: 1.5, unit: 'index' },
        { id: 'n2', label: 'Cladding Index n2', min: 1.0, max: 1.45, step: 0.05, default: 1.0, unit: 'index' },
        { id: 'theta1', label: 'Incident Angle θ1', min: 10, max: 80, step: 2, default: 45, unit: 'deg' }
      ]
    },
    theory: {
      law: 'Snell-Descartes Law & Total Internal Reflection (TIR)',
      equation: 'n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2, \\quad \\theta_c = \\arcsin\\left(\\frac{n_2}{n_1}\\right) \\quad (n_1 > n_2), \\quad NA = \\sqrt{n_1^2 - n_2^2} = \\sin\\theta_{accept}',
      explanation: 'When light travels from an optically denser medium (higher refractive index n1, slower phase velocity) to a rarer medium (lower index n2), the refracted ray bends away from the surface normal. When the incident angle exceeds the critical angle θ1 > θ_c, refraction becomes impossible (sin θ2 > 1); 100% of incident optical power is reflected back into the dense medium via Total Internal Reflection.',
      symbols: [
        { sym: 'n_1, n_2', name: 'Refractive Indices', unit: 'Dimensionless (≥ 1.0)', desc: 'Ratio of speed of light in vacuum to speed in medium: n = c / v' },
        { sym: '\\theta_c', name: 'Critical Angle', unit: 'deg', desc: 'Threshold incident angle above which TIR occurs' },
        { sym: 'NA', name: 'Numerical Aperture', unit: 'Dimensionless', desc: 'Light-gathering capacity of optical fiber: NA = sin(acceptance cone)' }
      ],
      deepDive: 'At the boundary during TIR, an evanescent electromagnetic wave penetrates an exponential skin depth into the cladding medium without transporting net time-averaged power across the boundary.'
    },
    problem: {
      scenario: 'A silica glass optical fiber has a core refractive index n_core = 1.480 and a cladding index n_clad = 1.455.',
      prompt: 'Calculate the critical angle θ_c in degrees for light confined within the fiber core.',
      answer: 79.4,
      tolerance: 0.2,
      unit: 'deg',
      derivation: [
        { step: '1. State critical angle formula for TIR (n_core > n_clad)', math: '\\sin\\theta_c = \\frac{n_{clad}}{n_{core}}', desc: 'Snell\'s law when θ2 = 90°.' },
        { step: '2. Substitute indices of core and cladding', math: '\\sin\\theta_c = \\frac{1.455}{1.480} = 0.983108', desc: 'Index ratio.' },
        { step: '3. Calculate critical angle θ_c = arcsin(0.983108)', math: '\\theta_c = \\arcsin(0.983108) = 79.45^\\circ \\approx 79.4^\\circ', desc: 'Rays striking the core-cladding boundary at angles greater than 79.4° undergo 100% total internal reflection.' }
      ]
    }
  },
  {
    id: 'wave_05_interference_diffraction',
    trackId: 'waves_optics',
    lessonNumber: 5,
    title: 'Wave Optics: Interference & Diffraction Envelopes',
    subtitle: 'Young\'s double-slit, single-slit Fraunhofer diffraction, and the Rayleigh resolution limit',
    spec: 'Optical spectrometer diffraction grating and telescope angular resolution limit',
    objective: 'Evaluate Young\'s double-slit intensity I(θ) = I0 (sin β / β)² cos²(α) and compute the Rayleigh angular diffraction limit θ_min = 1.22 λ / D.',
    simulation: {
      renderer: 'renderSnellTIR',
      controls: [
        { id: 'n1', label: 'Laser Wavelength λ', min: 400, max: 700, step: 20, default: 632, unit: 'nm' },
        { id: 'n2', label: 'Slit Separation d', min: 50, max: 500, step: 25, default: 250, unit: 'µm' },
        { id: 'theta1', label: 'Screen Distance L', min: 50, max: 200, step: 10, default: 100, unit: 'cm' }
      ]
    },
    theory: {
      law: 'Fraunhofer Single-Slit Diffraction & Young\'s Double-Slit Law',
      equation: 'I(\\theta) = I_0 \\left(\\frac{\\sin\\beta}{\\beta}\\right)^2 \\cos^2\\alpha, \\quad \\beta = \\frac{\\pi a \\sin\\theta}{\\lambda}, \\quad \\alpha = \\frac{\\pi d \\sin\\theta}{\\lambda}, \\quad \\theta_{min} = 1.22 \\frac{\\lambda}{D}',
      explanation: 'Wavefronts passing through narrow apertures diffract (Huygens-Fresnel principle). When two coherent wave sources interfere, alternating bright constructive fringes (path difference Δr = m λ) and dark destructive fringes (Δr = (m + ½) λ) form on a viewing screen. The fine interference fringes are modulated by the broader single-slit diffraction envelope.',
      symbols: [
        { sym: 'd', name: 'Slit Separation', unit: 'm / µm', desc: 'Center-to-center distance between aperture slits' },
        { sym: 'a', name: 'Individual Slit Width', unit: 'm / µm', desc: 'Width of each single diffracting aperture' },
        { sym: '\\lambda', name: 'Optical Wavelength', unit: 'nm / m', desc: 'Wavelength of monochromatic light source' },
        { sym: '\\theta_{min}', name: 'Rayleigh Resolution Angle', unit: 'rad', desc: 'Minimum angular separation between two resolvable point sources' }
      ],
      deepDive: 'The Rayleigh criterion states that two point sources are just barely resolved by a circular aperture of diameter D when the central peak of the first Airy diffraction disk falls directly on the first dark diffraction ring of the second.'
    },
    problem: {
      scenario: 'A red Helium-Neon laser (wavelength λ = 632.8 nm = 6.328 × 10⁻⁷ m) illuminates a double slit separated by d = 0.250 mm (2.50 × 10⁻⁴ m). An interference pattern is observed on a screen placed L = 1.80 m away.',
      prompt: 'Calculate the fringe spacing Δy (distance between adjacent bright interference maxima) on the screen in millimeters (mm).',
      answer: 4.56,
      tolerance: 0.05,
      unit: 'mm',
      derivation: [
        { step: '1. State the double-slit fringe spacing formula for small angles', math: '\\Delta y = \\frac{\\lambda \\cdot L}{d}', desc: 'Linear fringe spacing relation.' },
        { step: '2. Substitute given optical parameters', math: '\\Delta y = \\frac{(6.328 \\times 10^{-7}\\ \\text{m}) \\cdot (1.80\\ \\text{m})}{2.50 \\times 10^{-4}\\ \\text{m}} = \\frac{1.13904 \\times 10^{-6}}{2.50 \\times 10^{-4}} = 4.556 \\times 10^{-3}\\ \\text{m}', desc: 'Numerical evaluation.' },
        { step: '3. Convert to millimeters', math: '\\Delta y = 4.556\\ \\text{mm} \\approx 4.56\\ \\text{mm}', desc: 'Bright fringes are spaced exactly 4.56 mm apart.' }
      ]
    }
  },
  {
    id: 'wave_06_polarization_malus',
    trackId: 'waves_optics',
    lessonNumber: 6,
    title: 'Wave Polarization & Malus\'s Law',
    subtitle: 'Linear, circular, and elliptical polarization states, and Brewster\'s polarizing angle',
    spec: 'Liquid crystal display (LCD) pixel optical transmission control and polarimetric stress analysis',
    objective: 'Apply Malus\'s law I = I0 cos² θ to calculate transmitted optical intensity through cascading polarizing filters and compute Brewster\'s angle tan θ_B = n2/n1.',
    simulation: {
      renderer: 'renderSnellTIR',
      controls: [
        { id: 'n1', label: 'Filter 1 Angle', min: 0, max: 90, step: 5, default: 0, unit: 'deg' },
        { id: 'n2', label: 'Filter 2 Angle θ', min: 0, max: 90, step: 5, default: 45, unit: 'deg' },
        { id: 'theta1', label: 'Incident Light Intensity', min: 10, max: 100, step: 10, default: 100, unit: 'W/m²' }
      ]
    },
    theory: {
      law: 'Malus\'s Law of Polarized Light Transmission & Brewster\'s Angle',
      equation: 'I = I_0 \\cos^2\\theta, \\quad \\tan\\theta_B = \\frac{n_2}{n_1}',
      explanation: 'Light is a transverse electromagnetic wave where electric field vector E oscillates perpendicular to propagation direction. Unpolarized light consists of equal random superpositions of all transverse orientations. A linear polarizer transmits only the component of E aligned with its transmission axis. When polarized light passes through a second analyzer filter at relative angle θ, transmitted intensity drops according to Malus\'s squared cosine law.',
      symbols: [
        { sym: 'I_0', name: 'Incident Polarized Intensity', unit: 'W/m²', desc: 'Intensity entering analyzer filter' },
        { sym: '\\theta', name: 'Polarizer-Analyzer Angle', unit: 'deg / rad', desc: 'Relative angular offset between transmission axes' },
        { sym: '\\theta_B', name: 'Brewster\'s Angle', unit: 'deg', desc: 'Incidence angle where reflected light is 100% linearly polarized' }
      ],
      deepDive: 'When two polarizers are crossed at θ = 90°, transmitted light is zero. Inserting a third polarizer at θ = 45° between them paradoxically restores transmission to I = I_0 / 8, demonstrating quantum state projection.'
    },
    problem: {
      scenario: 'A laser beam with linearly polarized intensity I_0 = 80.0 W/m² passes through a polarizing filter whose transmission axis is oriented at an angle θ = 35.0° relative to the incident electric polarization vector.',
      prompt: 'Calculate the transmitted light intensity I in Watts per square meter (W/m²).',
      answer: 53.7,
      tolerance: 0.5,
      unit: 'W/m²',
      derivation: [
        { step: '1. State Malus\'s law', math: 'I = I_0 \\cos^2\\theta', desc: 'Intensity of transmitted polarized light.' },
        { step: '2. Compute cosine of angle θ = 35.0°', math: '\\cos(35.0^\\circ) = 0.81915', desc: 'Trigonometric cosine.' },
        { step: '3. Square the cosine', math: '\\cos^2(35.0^\\circ) = (0.81915)^2 = 0.67101', desc: 'Transmission fraction (67.1%).' },
        { step: '4. Compute transmitted intensity', math: 'I = 80.0\\ \\text{W/m}^2 \\cdot 0.67101 = 53.68\\ \\text{W/m}^2 \\approx 53.7\\ \\text{W/m}^2', desc: 'Transmitted intensity is 53.7 W/m².' }
      ]
    }
  },
  {
    id: 'wave_07_fiber_dispersion_attenuation',
    trackId: 'waves_optics',
    lessonNumber: 7,
    title: 'Project: Optical Fiber Link Budget & Dispersion Analysis',
    subtitle: 'Chromatic dispersion, attenuation loss (dB/km), and bit rate transmission distance limits',
    spec: 'Subsea high-speed 100 Gbps optical fiber repeater spacing and receiver optical margin',
    objective: 'Synthesize optical fiber attenuation budgets (dB = α·L + losses) and chromatic dispersion pulse broadening limits to calculate maximum unrepeatered transmission distance.',
    simulation: {
      renderer: 'renderSnellTIR',
      controls: [
        { id: 'n1', label: 'Fiber Attenuation α', min: 0.15, max: 0.40, step: 0.01, default: 0.20, unit: 'dB/km' },
        { id: 'n2', label: 'Laser Tx Power', min: -5, max: 10, step: 1, default: 3, unit: 'dBm' },
        { id: 'theta1', label: 'Rx Sensitivity', min: -35, max: -15, step: 1, default: -28, unit: 'dBm' }
      ]
    },
    theory: {
      law: 'Optical Fiber Link Loss Budget & Pulse Broadening',
      equation: 'P_{rx} = P_{tx} - \\alpha L - \\sum L_{connectors} - M_{margin}, \\quad \\Delta t_{disp} = D \\cdot L \\cdot \\Delta \\lambda',
      explanation: 'In telecommunication fiber optics, link distance is constrained by two physical mechanisms: fiber attenuation (Rayleigh scattering and OH- absorption loss α in dB/km) and chromatic dispersion D (different wavelength components travel at different group velocities, spreading optical digital pulses until bits overlap in intersymbol interference).',
      symbols: [
        { sym: 'P_{tx}, P_{rx}', name: 'Transmitter & Receiver Optical Power', unit: 'dBm', desc: 'Decibels relative to 1 milliwatt: P(dBm) = 10 log10(P / 1mW)' },
        { sym: '\\alpha', name: 'Fiber Attenuation Coefficient', unit: 'dB/km', desc: 'Transmission loss (Standard single-mode silica at 1550 nm: α ≈ 0.20 dB/km)' },
        { sym: 'M_{margin}', name: 'System Safety Margin', unit: 'dB', desc: 'Design headroom for component aging (typically 3 dB)' }
      ],
      deepDive: 'At 1550 nm (telecom C-band), silica glass exhibits its absolute minimum attenuation (~0.18 dB/km), which is why long-haul transoceanic cables operate exclusively at this wavelength.'
    },
    problem: {
      scenario: 'A telecommunications engineer designs an unrepeatered fiber optic link. The laser transmitter launches optical power P_tx = +4.0 dBm into a single-mode fiber with attenuation α = 0.20 dB/km. The receiver has a sensitivity threshold P_rx,min = -26.0 dBm. The link has 2 patch connectors (loss 0.50 dB each) and 4 fusion splices (loss 0.10 dB each). A safety margin of M = 3.0 dB is required.',
      prompt: 'Calculate the maximum allowable transmission link length L in kilometers (km).',
      answer: 128.0,
      tolerance: 1.0,
      unit: 'km',
      derivation: [
        { step: '1. Calculate total available optical power budget', math: '\\text{Budget} = P_{tx} - P_{rx,min} = +4.0\\ \\text{dBm} - (-26.0\\ \\text{dBm}) = 30.0\\ \\text{dB}', desc: 'Total allowable loss.' },
        { step: '2. Sum all discrete connection and safety margin losses', math: 'L_{discrete} = (2 \\cdot 0.50) + (4 \\cdot 0.10) + 3.0 = 1.0 + 0.40 + 3.0 = 4.40\\ \\text{dB}', desc: 'Lumped component losses.' },
        { step: '3. Determine optical power budget allocated to fiber attenuation', math: '\\text{Fiber Budget} = \\text{Budget} - L_{discrete} = 30.0\\ \\text{dB} - 4.40\\ \\text{dB} = 25.60\\ \\text{dB}', desc: 'Loss remaining for fiber span.' },
        { step: '4. Compute maximum fiber length L', math: 'L = \\frac{\\text{Fiber Budget}}{\\alpha} = \\frac{25.60\\ \\text{dB}}{0.20\\ \\text{dB/km}} = 128.0\\ \\text{km}', desc: 'Maximum allowable link distance is 128.0 km.' }
      ]
    }
  }
];
