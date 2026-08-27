/**
 * Track 1: Modern Electronics & Hardware Design
 * 10 Lessons covering DC networks, AC impedance phasors, transient differential response, semiconductors, op-amps & power subsystems.
 */

const LESSONS_ELECTRONICS = [
  {
    id: 'elec_01_kirchhoff',
    trackId: 'electronics',
    lessonNumber: 1,
    title: 'Kirchhoff\'s Laws & DC Nodal Analysis',
    subtitle: 'Formulating matrix equations for multi-loop electronic networks and node potentials',
    spec: 'Automotive 12V bus sensor power distribution network with precision voltage divider',
    objective: 'Derive and solve node voltage equations using KCL and KVL to size branch current rails and determine ground-reference potential stability.',
    simulation: {
      renderer: 'renderKVLNetwork',
      controls: [
        { id: 'Vs', label: 'Supply Voltage Vs', min: 1, max: 24, step: 0.5, default: 12, unit: 'V' },
        { id: 'R1', label: 'Series Resistor R1', min: 10, max: 1000, step: 10, default: 100, unit: 'Ω' },
        { id: 'R2', label: 'Branch Resistor R2', min: 50, max: 2000, step: 10, default: 220, unit: 'Ω' },
        { id: 'R3', label: 'Load Resistor R3', min: 50, max: 2000, step: 10, default: 330, unit: 'Ω' }
      ]
    },
    theory: {
      law: 'Kirchhoff\'s Current Law (KCL) & Kirchhoff\'s Voltage Law (KVL)',
      equation: '∑ I_{in} = ∑ I_{out} = 0, \\quad \\sum_{k=1}^n V_k = 0, \\quad \\mathbf{G} \\mathbf{v} = \\mathbf{i}',
      explanation: 'Kirchhoff\'s laws are direct macroscopic manifestations of two fundamental conservation laws of physics: conservation of electric charge (KCL) and conservation of energy in conservative electrostatic fields (KVL). In planar and non-planar circuits, nodal analysis constructs a conductance matrix G multiplied by the unknown node voltage vector v to equal source injection currents i.',
      symbols: [
        { sym: 'V_k', name: 'Branch Voltage Drop', unit: 'V', desc: 'Potential difference across circuit element k' },
        { sym: 'I_k', name: 'Branch Current', unit: 'A', desc: 'Rate of electric charge flow through branch k' },
        { sym: 'G', name: 'Conductance Matrix', unit: 'S (Ω⁻¹)', desc: 'Symmetric matrix of self and mutual branch conductances' },
        { sym: 'v', name: 'Node Voltage Vector', unit: 'V', desc: 'Unknown electrostatic potentials relative to datum ground' }
      ],
      deepDive: 'Unlike technician rules of thumb, rigorous circuit engineering relies on setting up the linear system G v = i. Each diagonal element G_{ii} is the sum of conductances connected to node i, while off-diagonal G_{ij} is the negative conductance connecting node i and node j.'
    },
    problem: {
      scenario: 'An industrial data acquisition module runs from a regulated 24.0 V rail. It supplies a sensor node requiring a stable bias. Resistor R1 = 470 Ω is placed in series with the 24.0 V rail, feeding a parallel pair of sensor conditioning loads R2 = 1.20 kΩ and R3 = 1.80 kΩ.',
      prompt: 'Calculate the exact electrostatic potential at the sensor node (V_node) in Volts.',
      answer: 14.52,
      tolerance: 0.05,
      unit: 'V',
      derivation: [
        { step: '1. Calculate parallel equivalent resistance of branch R2 and R3', math: 'R_p = (R_2 \\cdot R_3) / (R_2 + R_3) = (1200 \\cdot 1800) / (1200 + 1800) = 720\\ \\Omega', desc: 'Combine parallel branches.' },
        { step: '2. Calculate total network equivalent resistance', math: 'R_{total} = R_1 + R_p = 470 + 720 = 1190\\ \\Omega', desc: 'Sum series resistance with parallel equivalent.' },
        { step: '3. Determine total loop current entering node', math: 'I_{total} = V_s / R_{total} = 24.0 / 1190 = 0.020168\\ \\text{A} = 20.17\\ \\text{mA}', desc: 'Ohm\'s law across total supply rail.' },
        { step: '4. Solve node voltage via voltage divider / Ohm\'s law across parallel block', math: 'V_{node} = I_{total} \\cdot R_p = 0.020168 \\cdot 720 = 14.52\\ \\text{V} \\quad \\left(\\text{or } 24 \\cdot \\frac{720}{1190} = 14.521\\ \\text{V}\\right)', desc: 'Exact potential at sensor node is 14.52 V.' }
      ]
    }
  },
  {
    id: 'elec_02_capacitance_rc',
    trackId: 'electronics',
    lessonNumber: 2,
    title: 'Capacitance & RC Transient Differential Response',
    subtitle: 'Electrostatic field energy storage, displacement current, and exponential relaxation',
    spec: 'Microcontroller power-rail decoupling capacitor sizing against transient current spikes',
    objective: 'Solve the first-order ordinary differential equation governing RC circuits to determine time constants τ and capacitor charging dynamics.',
    simulation: {
      renderer: 'renderRCTransient',
      controls: [
        { id: 'R', label: 'Resistance R', min: 1, max: 50, step: 1, default: 10, unit: 'kΩ' },
        { id: 'C', label: 'Capacitance C', min: 10, max: 500, step: 10, default: 100, unit: 'µF' },
        { id: 'V0', label: 'Step Voltage V0', min: 1, max: 15, step: 0.5, default: 5, unit: 'V' }
      ]
    },
    theory: {
      law: 'Capacitor Constitutive Relation & First-Order Transient ODE',
      equation: 'i(t) = C \\frac{dv(t)}{dt}, \\quad R C \\frac{dv}{dt} + v(t) = V_0 \\implies v(t) = V_0 \\left(1 - e^{-t / \\tau}\\right)',
      explanation: 'A capacitor stores potential energy in the electric field established between conductive plates separated by a dielectric of permittivity ε = ε_r ε_0. Because electric charge cannot move instantaneously across the dielectric, voltage across a capacitor is a continuous state variable. Applying a step voltage initiates an exponential relaxation governed by the characteristic time constant τ = RC.',
      symbols: [
        { sym: 'C', name: 'Capacitance', unit: 'F (Farad)', desc: 'Ratio of stored electric charge Q to potential difference V' },
        { sym: '\\tau', name: 'Time Constant', unit: 's (Seconds)', desc: 'Characteristic decay/growth time scale τ = RC' },
        { sym: 'v(t)', name: 'Instantaneous Voltage', unit: 'V', desc: 'Voltage across capacitor at elapsed time t' },
        { sym: 'E_C', name: 'Stored Electrostatic Energy', unit: 'J (Joules)', desc: 'Field energy E = ½ C V²' }
      ],
      deepDive: 'At t = 1τ, the capacitor reaches 1 - e⁻¹ ≈ 63.2% of final voltage. At t = 3τ, it reaches 95.0%. At t = 5τ, it reaches 99.3%, which engineers define as steady state.'
    },
    problem: {
      scenario: 'An embedded ARM Cortex-M4 microcontroller draws an instantaneous current burst during radio transmission, causing a voltage dip on its 3.30 V rail. To hold up the rail during an 80.0 µs outage without letting voltage drop below 3.00 V, an engineer places a low-ESR ceramic decoupling capacitor.',
      prompt: 'If the load draws an average current of 150 mA during the 80.0 µs outage, calculate the minimum decoupling capacitance required in microfarads (µF).',
      answer: 40.0,
      tolerance: 0.5,
      unit: 'µF',
      derivation: [
        { step: '1. Identify allowed voltage drop ΔV', math: '\\Delta V = V_{nominal} - V_{min} = 3.30\\ \\text{V} - 3.00\\ \\text{V} = 0.30\\ \\text{V}', desc: 'Maximum allowable voltage droop.' },
        { step: '2. Express charge extracted from capacitor', math: '\\Delta Q = I_{load} \\cdot \\Delta t = (150 \\times 10^{-3}\\ \\text{A}) \\cdot (80 \\times 10^{-6}\\ \\text{s}) = 12.0 \\times 10^{-6}\\ \\text{C} = 12.0\\ \\mu\\text{C}', desc: 'Charge deficit during transient.' },
        { step: '3. Calculate required capacitance using C = ΔQ / ΔV', math: 'C = \\frac{\\Delta Q}{\\Delta V} = \\frac{12.0 \\times 10^{-6}\\ \\text{C}}{0.30\\ \\text{V}} = 40.0 \\times 10^{-6}\\ \\text{F} = 40.0\\ \\mu\\text{F}', desc: 'Minimum capacitance needed to prevent MCU brownout reset.' }
      ]
    }
  },
  {
    id: 'elec_03_inductance_rl',
    trackId: 'electronics',
    lessonNumber: 3,
    title: 'Inductance, Magnetic Storage & RL Switching Transients',
    subtitle: 'Lenz\'s law, inductive kickback EMF, and flyback protection diode selection',
    spec: 'Solenoid valve and DC motor PWM driver protection against high-voltage inductive spikes',
    objective: 'Calculate inductive energy storage E = ½ L I² and dimension snubber/flyback clamping diodes to eliminate destructive switching transients.',
    simulation: {
      renderer: 'renderRCTransient',
      controls: [
        { id: 'R', label: 'Coil Resistance R', min: 5, max: 100, step: 5, default: 20, unit: 'Ω' },
        { id: 'C', label: 'Coil Inductance L', min: 10, max: 200, step: 10, default: 50, unit: 'mH' },
        { id: 'V0', label: 'Drive Voltage V0', min: 5, max: 24, step: 1, default: 12, unit: 'V' }
      ]
    },
    theory: {
      law: 'Faraday-Henry Induction & Inductive Voltage Law',
      equation: 'v_L(t) = L \\frac{di(t)}{dt}, \\quad E_L = \\frac{1}{2} L I^2, \\quad i(t) = \\frac{V_0}{R} \\left(1 - e^{-t / (L/R)}\\right)',
      explanation: 'An inductor stores energy in the surrounding magnetic field created by current flow. By Faraday\'s and Lenz\'s laws, any attempt to instantaneously interrupt current (di/dt -> -inf) creates a massive opposing electromotive force (EMF) V_L = -L(di/dt). Without a clamping path (flyback diode), this spike creates an electric arc or avalanches the driving transistor.',
      symbols: [
        { sym: 'L', name: 'Inductance', unit: 'H (Henry)', desc: 'Flux linkage per unit electric current: L = N Φ / I' },
        { sym: 'v_L', name: 'Induced Back-EMF', unit: 'V', desc: 'Voltage developed across inductor opposing current change' },
        { sym: 'E_L', name: 'Magnetic Field Energy', unit: 'J (Joules)', desc: 'Potential energy stored in coil magnetic core' },
        { sym: '\\tau_{RL}', name: 'RL Time Constant', unit: 's', desc: 'Time constant τ = L / R' }
      ],
      deepDive: 'When switching off an inductive load with a MOSFET, the flyback diode must be rated for the full continuous coil current I = V_0 / R and possess reverse recovery time t_rr faster than the switching edge.'
    },
    problem: {
      scenario: 'A hydraulic actuator solenoid has an inductance L = 85.0 mH and a winding resistance R = 17.0 Ω. It is driven by a 24.0 V DC supply. When energized to steady state, the MOSFET driver abruptly turns off in 250 nanoseconds (ns).',
      prompt: 'If no flyback protection diode were present, calculate the theoretical magnitude of the inductive voltage spike (in Volts) developed across the coil terminals.',
      answer: 479400,
      tolerance: 1000,
      unit: 'V',
      derivation: [
        { step: '1. Calculate steady-state current before switch-off', math: 'I_0 = \\frac{V_s}{R} = \\frac{24.0\\ \\text{V}}{17.0\\ \\Omega} = 1.41176\\ \\text{A}', desc: 'Ohm\'s law at DC steady state.' },
        { step: '2. Determine current decay rate di/dt', math: '\\frac{di}{dt} = \\frac{I_0}{\\Delta t} = \\frac{1.41176\\ \\text{A}}{250 \\times 10^{-9}\\ \\text{s}} = 5.647 \\times 10^6\\ \\text{A/s}', desc: 'Rate of current interruption.' },
        { step: '3. Calculate inductive kickback voltage V = L (di/dt)', math: '|V_{spike}| = L \\frac{di}{dt} = (85.0 \\times 10^{-3}\\ \\text{H}) \\cdot (5.647 \\times 10^6\\ \\text{A/s}) = 479,400\\ \\text{V}', desc: 'Massive voltage spike that will instantly vaporize unshielded silicon.' }
      ]
    }
  },
  {
    id: 'elec_04_ac_phasors_impedance',
    trackId: 'electronics',
    lessonNumber: 4,
    title: 'AC Phasors & Complex Impedance (Z = R + jX)',
    subtitle: 'Transforming differential equations into algebraic complex frequency domain vectors',
    spec: 'Industrial grid AC motor power factor correction and line impedance matching',
    objective: 'Construct phasor diagrams and compute complex impedance Z = R + j(ωL - 1/ωC) and phase angle φ between AC voltage and current.',
    simulation: {
      renderer: 'renderACPhasor',
      controls: [
        { id: 'R', label: 'Resistance R', min: 10, max: 200, step: 5, default: 50, unit: 'Ω' },
        { id: 'L', label: 'Inductance L', min: 5, max: 100, step: 5, default: 40, unit: 'mH' },
        { id: 'C', label: 'Capacitance C', min: 5, max: 100, step: 5, default: 20, unit: 'µF' },
        { id: 'freq', label: 'Frequency f', min: 20, max: 500, step: 10, default: 150, unit: 'Hz' }
      ]
    },
    theory: {
      law: 'Complex Phasor Transform & Ohm\'s Law in Frequency Domain',
      equation: '\\mathbf{V} = \\mathbf{I} \\mathbf{Z}, \\quad \\mathbf{Z} = R + j \\left(\\omega L - \\frac{1}{\\omega C}\\right) = |Z| e^{j \\phi}',
      explanation: 'Applying Euler\'s formula e^{jωt} = cos(ωt) + j sin(ωt) transforms linear time-invariant differential equations into algebraic equations. The complex impedance Z has a real resistive part R (dissipating active power P = I_rms² R) and an imaginary reactive part X (storing reactive power Q in alternating electric and magnetic fields).',
      symbols: [
        { sym: '\\mathbf{Z}', name: 'Complex Impedance', unit: 'Ω (Ohms)', desc: 'Total opposition to alternating current: Z = R + jX' },
        { sym: 'X_L', name: 'Inductive Reactance', unit: 'Ω', desc: 'X_L = ωL = 2πfL (current lags voltage by 90°)' },
        { sym: 'X_C', name: 'Capacitive Reactance', unit: 'Ω', desc: 'X_C = 1/(ωC) (current leads voltage by 90°)' },
        { sym: '\\phi', name: 'Phase Angle', unit: 'rad / deg', desc: 'φ = arctan((X_L - X_C) / R)' }
      ],
      deepDive: 'The power factor is cos(φ) = R / |Z|. When X_L > X_C, the load is inductive (lagging PF). When X_C > X_L, the load is capacitive (leading PF). At resonance, X_L = X_C, φ = 0, and power factor is unity.'
    },
    problem: {
      scenario: 'An industrial factory induction motor operates from a 230 V RMS, 50.0 Hz AC line. The motor coil is modeled as a resistor R = 18.0 Ω in series with an inductance L = 65.0 mH.',
      prompt: 'Calculate the total impedance magnitude |Z| of the motor in Ohms at 50.0 Hz.',
      answer: 27.23,
      tolerance: 0.1,
      unit: 'Ω',
      derivation: [
        { step: '1. Calculate angular frequency ω', math: '\\omega = 2 \\pi f = 2 \\cdot \\pi \\cdot 50.0 = 314.16\\ \\text{rad/s}', desc: 'Angular line frequency.' },
        { step: '2. Calculate inductive reactance X_L', math: 'X_L = \\omega L = 314.16 \\cdot (65.0 \\times 10^{-3}\\ \\text{H}) = 20.42\\ \\Omega', desc: 'Imaginary component of impedance.' },
        { step: '3. Calculate total impedance magnitude |Z| = sqrt(R² + X_L²)', math: '|Z| = \\sqrt{R^2 + X_L^2} = \\sqrt{18.0^2 + 20.42^2} = \\sqrt{324.0 + 417.0} = \\sqrt{741.0} = 27.22\\ \\Omega', desc: 'Pythagorean sum of resistance and reactance.' }
      ]
    }
  },
  {
    id: 'elec_05_rlc_resonance_bode',
    trackId: 'electronics',
    lessonNumber: 5,
    title: 'RLC Resonant Filters, Quality Factor Q & Bode Plots',
    subtitle: 'Second-order transfer functions, bandpass bandwidth, and frequency response',
    spec: 'Radio frequency receiver front-end bandpass filter tuning and selectivity design',
    objective: 'Derive the second-order RLC transfer function H(s), resonant frequency f_0 = 1/(2π√LC), Quality factor Q, and -3dB bandwidth B.',
    simulation: {
      renderer: 'renderACPhasor',
      controls: [
        { id: 'R', label: 'Series Resistance R', min: 2, max: 50, step: 1, default: 10, unit: 'Ω' },
        { id: 'L', label: 'Inductance L', min: 10, max: 100, step: 5, default: 25, unit: 'µH' },
        { id: 'C', label: 'Capacitance C', min: 50, max: 500, step: 25, default: 100, unit: 'pF' },
        { id: 'freq', label: 'Center Frequency', min: 100, max: 5000, step: 100, default: 3180, unit: 'kHz' }
      ]
    },
    theory: {
      law: 'Series RLC Resonance & Quality Factor (Q)',
      equation: '\\omega_0 = \\frac{1}{\\sqrt{L C}}, \\quad Q = \\frac{\\omega_0 L}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}, \\quad B = \\frac{\\omega_0}{Q} = \\frac{R}{L}',
      explanation: 'At resonance, inductive reactance X_L exactly cancels capacitive reactance X_C, leaving purely resistive impedance Z = R. Energy oscillates continuously between the magnetic field of the inductor and the electric field of the capacitor. The Quality factor Q defines the sharpness of the frequency peak and energy storage relative to cycle dissipation.',
      symbols: [
        { sym: 'f_0', name: 'Resonant Frequency', unit: 'Hz', desc: 'Frequency where impedance is purely real: f_0 = 1 / (2π√LC)' },
        { sym: 'Q', name: 'Quality Factor', unit: 'Dimensionless', desc: 'Selectivity of resonant peak: Q = f_0 / Bandwidth' },
        { sym: 'B', name: '-3dB Bandwidth', unit: 'Hz', desc: 'Frequency span between half-power points: B = f_2 - f_1 = R / (2πL)' }
      ],
      deepDive: 'High Q filters (Q > 50) provide sharp rejection of adjacent frequency channels, but increase ringing and settling time during step input changes.'
    },
    problem: {
      scenario: 'An RF front-end bandpass filter uses an inductor L = 15.0 µH in series with a tuning capacitor C = 220 pF and a parasitic series resistance R = 4.50 Ω.',
      prompt: 'Calculate the undamped resonant frequency f_0 in Megahertz (MHz).',
      answer: 2.77,
      tolerance: 0.05,
      unit: 'MHz',
      derivation: [
        { step: '1. Calculate product of L and C', math: 'L C = (15.0 \\times 10^{-6}\\ \\text{H}) \\cdot (220 \\times 10^{-12}\\ \\text{F}) = 3.30 \\times 10^{-15}\\ \\text{s}^2', desc: 'Time squared product.' },
        { step: '2. Take square root of LC', math: '\\sqrt{L C} = \\sqrt{3.30 \\times 10^{-15}} = 5.7446 \\times 10^{-8}\\ \\text{s}', desc: 'Characteristic time constant.' },
        { step: '3. Calculate resonant frequency f_0 = 1 / (2π√(LC))', math: 'f_0 = \\frac{1}{2 \\cdot \\pi \\cdot 5.7446 \\times 10^{-8}} = 2,770,400\\ \\text{Hz} = 2.77\\ \\text{MHz}', desc: 'Natural resonant frequency is 2.77 MHz.' }
      ]
    }
  },
  {
    id: 'elec_06_diodes_rectification',
    trackId: 'electronics',
    lessonNumber: 6,
    title: 'Semiconductor Diodes & Full-Wave Rectification',
    subtitle: 'Shockley PN junction physics, forward conduction, and ripple voltage filtering',
    spec: 'AC-DC linear power supply bridge rectifier and reservoir capacitor filter design',
    objective: 'Model the PN junction Shockley diode equation and dimension filter capacitor C to meet maximum allowable peak-to-peak ripple voltage V_ripple.',
    simulation: {
      renderer: 'renderKVLNetwork',
      controls: [
        { id: 'Vs', label: 'Secondary AC V_rms', min: 6, max: 24, step: 1, default: 12, unit: 'V' },
        { id: 'R1', label: 'Diode Vf (Drop)', min: 0.2, max: 1.2, step: 0.1, default: 0.7, unit: 'V' },
        { id: 'R2', label: 'Load Resistance R', min: 10, max: 200, step: 5, default: 50, unit: 'Ω' },
        { id: 'R3', label: 'Filter Cap (µF/10)', min: 10, max: 500, step: 20, default: 100, unit: 'µF' }
      ]
    },
    theory: {
      law: 'Shockley Diode Equation & Full-Wave Rectifier Ripple Law',
      equation: 'I_D = I_S \\left(e^{\\frac{V_D}{n V_T}} - 1\\right), \\quad V_{ripple} \\approx \\frac{I_{load}}{2 f C} = \\frac{V_{peak}}{2 f R_{load} C}',
      explanation: 'In a silicon PN junction diode, majority carriers diffuse across the depletion zone when forward biased beyond barrier potential V_bi (~0.7V for Si, ~0.3V for Schottky). A full-wave bridge rectifier folds both positive and negative AC half-cycles into DC pulses at twice the line frequency (2f = 100 or 120 Hz). Reservoir capacitor C smooths the pulsed DC into a steady rail with sawtooth ripple.',
      symbols: [
        { sym: 'I_S', name: 'Reverse Saturation Current', unit: 'A', desc: 'Scale current ~10⁻¹² A caused by minority carrier generation' },
        { sym: 'V_T', name: 'Thermal Voltage', unit: 'V', desc: 'V_T = k_B T / q ≈ 25.8 mV at room temperature (300 K)' },
        { sym: 'V_{ripple}', name: 'Peak-to-Peak Ripple Voltage', unit: 'V_pp', desc: 'Voltage droop between recharge pulses' },
        { sym: 'f', name: 'AC Line Frequency', unit: 'Hz', desc: 'Primary power grid frequency (50 or 60 Hz)' }
      ],
      deepDive: 'Schottky diodes replace the PN junction with a metal-semiconductor interface, eliminating minority carrier storage to achieve zero reverse recovery time and lower forward drop (0.3V), ideal for high-efficiency switching.'
    },
    problem: {
      scenario: 'A laboratory linear DC power supply uses a full-wave bridge rectifier fed by a 50.0 Hz transformer secondary. The DC load draws a constant current of 2.20 A at 15.0 V. The design specification limits the peak-to-peak ripple voltage to V_ripple ≤ 0.80 V.',
      prompt: 'Calculate the minimum required reservoir filter capacitance in microfarads (µF).',
      answer: 27500,
      tolerance: 200,
      unit: 'µF',
      derivation: [
        { step: '1. Determine ripple discharge frequency', math: 'f_{ripple} = 2 \\cdot f_{line} = 2 \\cdot 50.0\\ \\text{Hz} = 100.0\\ \\text{Hz}', desc: 'Full-wave rectification doubles frequency.' },
        { step: '2. Rearrange ripple formula for capacitance C', math: 'C = \\frac{I_{load}}{f_{ripple} \\cdot V_{ripple}}', desc: 'From charge conservation ΔQ = I Δt = C ΔV.' },
        { step: '3. Substitute numerical values', math: 'C = \\frac{2.20\\ \\text{A}}{100.0\\ \\text{Hz} \\cdot 0.80\\ \\text{V}} = \\frac{2.20}{80.0} = 0.0275\\ \\text{F} = 27,500\\ \\mu\\text{F}', desc: 'Minimum capacitance is 27,500 µF.' }
      ]
    }
  },
  {
    id: 'elec_07_mosfet_switching',
    trackId: 'electronics',
    lessonNumber: 7,
    title: 'BJT & MOSFET Switching Dynamics & Gate Sizing',
    subtitle: 'Channel inversion, gate charge Q_g, R_DS(on) conduction, and thermal dissipation',
    spec: 'Brushless DC motor ESC gate drive resistance and conduction losses',
    objective: 'Analyze MOSFET output characteristics, calculate gate resistor R_g for target transition edge dt, and compute total dissipation P_total = P_cond + P_switch.',
    simulation: {
      renderer: 'renderKVLNetwork',
      controls: [
        { id: 'Vs', label: 'Bus Voltage V_bus', min: 12, max: 60, step: 2, default: 24, unit: 'V' },
        { id: 'R1', label: 'Gate Resistor Rg', min: 2, max: 50, step: 1, default: 10, unit: 'Ω' },
        { id: 'R2', label: 'Drain Current Id', min: 1, max: 30, step: 1, default: 15, unit: 'A' },
        { id: 'R3', label: 'R_DS(on) (mΩ)', min: 2, max: 30, step: 1, default: 6, unit: 'mΩ' }
      ]
    },
    theory: {
      law: 'MOSFET Conduction & Gate Charge Dynamic Switching Law',
      equation: 'I_D = \\frac{1}{2} \\mu_n C_{ox} \\frac{W}{L} (V_{GS} - V_{th})^2, \\quad P_{cond} = I_{D,rms}^2 R_{DS(on)}, \\quad P_{sw} = V_{DS} I_D f_{sw} \\frac{t_r + t_f}{2}',
      explanation: 'In enhancement-mode N-channel power MOSFETs, applying gate-to-source voltage V_GS > V_th attracts electrons to form an inversion channel between source and drain. When fully enhanced, the channel behaves as an ohmic resistor R_DS(on). Switching losses occur during voltage-current crossover transitions governed by gate charge charging time t = Q_g / I_gate.',
      symbols: [
        { sym: 'V_{th}', name: 'Threshold Voltage', unit: 'V', desc: 'Minimum V_GS required to form conducting channel' },
        { sym: 'R_{DS(on)}', name: 'On-State Resistance', unit: 'Ω / mΩ', desc: 'Ohmic channel resistance during full conduction' },
        { sym: 'Q_g', name: 'Total Gate Charge', unit: 'nC', desc: 'Charge needed to raise V_GS through Miller plateau' },
        { sym: 'P_{total}', name: 'Total Power Loss', unit: 'W', desc: 'Sum of conduction and dynamic switching dissipation' }
      ],
      deepDive: 'Sizing gate resistor R_g involves a trade-off: lower R_g speeds up switching and reduces switching losses P_sw, but increases dV/dt which generates electromagnetic interference (EMI) and high-frequency ringing.'
    },
    problem: {
      scenario: 'An electric skateboard ESC inverter uses an N-channel MOSFET with R_DS(on) = 4.20 mΩ. The motor phase carries a continuous DC current I_D = 28.0 A. The switching frequency is 25.0 kHz, the DC bus is 48.0 V, and the combined rise and fall switching times are t_r + t_f = 60.0 ns.',
      prompt: 'Calculate the total power dissipation P_total (conduction loss + switching loss) in Watts in the MOSFET.',
      answer: 4.31,
      tolerance: 0.1,
      unit: 'W',
      derivation: [
        { step: '1. Calculate conduction power dissipation', math: 'P_{cond} = I_D^2 \\cdot R_{DS(on)} = (28.0\\ \\text{A})^2 \\cdot (4.20 \\times 10^{-3}\\ \\Omega) = 784.0 \\cdot 0.00420 = 3.293\\ \\text{W}', desc: 'I²R ohmic heating in silicon channel.' },
        { step: '2. Calculate dynamic switching power dissipation', math: 'P_{sw} = V_{bus} \\cdot I_D \\cdot f_{sw} \\cdot \\frac{t_r + t_f}{2} = 48.0 \\cdot 28.0 \\cdot (25.0 \\times 10^3) \\cdot (30.0 \\times 10^{-9}) = 1.008\\ \\text{W}', desc: 'V-I overlap energy loss per cycle.' },
        { step: '3. Sum total power dissipation', math: 'P_{total} = P_{cond} + P_{sw} = 3.293 + 1.008 = 4.301\\ \\text{W} \\approx 4.31\\ \\text{W}', desc: 'Total heat to be rejected by heat sink.' }
      ]
    }
  },
  {
    id: 'elec_08_opamps_analog',
    trackId: 'electronics',
    lessonNumber: 8,
    title: 'Operational Amplifiers: Negative Feedback & Active Filters',
    subtitle: 'Virtual ground approximation, closed-loop gain, and gain-bandwidth product (GBWP)',
    spec: 'Precision strain-gauge bridge instrumentation amplifier with active low-pass filtering',
    objective: 'Apply the golden rules of op-amps under negative feedback to design inverting, non-inverting, and Sallen-Key active filter stages.',
    simulation: {
      renderer: 'renderKVLNetwork',
      controls: [
        { id: 'Vs', label: 'Input Voltage Vin', min: -2, max: 2, step: 0.1, default: 0.5, unit: 'V' },
        { id: 'R1', label: 'Input Resistor Rin', min: 1, max: 50, step: 1, default: 10, unit: 'kΩ' },
        { id: 'R2', label: 'Feedback Rf', min: 10, max: 200, step: 5, default: 100, unit: 'kΩ' },
        { id: 'R3', label: 'Supply Rail ±Vsat', min: 5, max: 18, step: 1, default: 12, unit: 'V' }
      ]
    },
    theory: {
      law: 'Op-Amp Golden Rules under Negative Feedback',
      equation: 'V_+ = V_-, \\quad I_+ = I_- = 0, \\quad A_{v,inv} = -\\frac{R_f}{R_{in}}, \\quad A_{v,non} = 1 + \\frac{R_f}{R_1}',
      explanation: 'An ideal operational amplifier possesses infinite open-loop gain (A_OL -> inf), infinite input impedance (R_in -> inf), and zero output impedance (R_out -> 0). When negative feedback is applied from output to inverting terminal (-), the extreme open-loop gain drives differential input voltage (V_+ - V_-) to zero, creating a virtual short circuit.',
      symbols: [
        { sym: 'A_v', name: 'Closed-Loop Voltage Gain', unit: 'V/V (or dB)', desc: 'Precise ratio V_out / V_in determined solely by passive feedback network' },
        { sym: 'GBWP', name: 'Gain-Bandwidth Product', unit: 'Hz / MHz', desc: 'Constant product of closed loop gain and -3dB bandwidth' },
        { sym: 'SR', name: 'Slew Rate', unit: 'V/µs', desc: 'Maximum rate of output voltage change: SR = max(dv_out/dt)' }
      ],
      deepDive: 'If signal frequency f and peak amplitude V_p require a rate of change exceeding the op-amp slew rate (2π f V_p > SR), the output distorts into a triangular waveform regardless of small-signal bandwidth.'
    },
    problem: {
      scenario: 'A piezoelectric pressure sensor produces a tiny bipolar signal with peak amplitude 35.0 mV. An engineer designs a non-inverting op-amp preamplifier to scale this signal to 1.75 V peak for an ADC input. Resistor R1 connected between the inverting pin and ground is chosen as 2.20 kΩ.',
      prompt: 'Calculate the required feedback resistor R_f in kilo-ohms (kΩ).',
      answer: 107.8,
      tolerance: 0.5,
      unit: 'kΩ',
      derivation: [
        { step: '1. Determine target voltage gain A_v', math: 'A_v = \\frac{V_{out,peak}}{V_{in,peak}} = \\frac{1.75\\ \\text{V}}{0.035\\ \\text{V}} = 50.0', desc: 'Closed-loop voltage gain factor.' },
        { step: '2. Express gain formula for non-inverting op-amp', math: 'A_v = 1 + \\frac{R_f}{R_1} \\implies \\frac{R_f}{R_1} = A_v - 1 = 50.0 - 1 = 49.0', desc: 'Non-inverting gain equation.' },
        { step: '3. Calculate feedback resistor R_f', math: 'R_f = 49.0 \\cdot R_1 = 49.0 \\cdot 2.20\\ \\text{k}\\Omega = 107.8\\ \\text{k}\\Omega', desc: 'Required feedback resistance.' }
      ]
    }
  },
  {
    id: 'elec_09_power_regulators',
    trackId: 'electronics',
    lessonNumber: 9,
    title: 'Power Rails: LDO vs Buck Switching Regulators',
    subtitle: 'Efficiency thermodynamics, inductor ripple current, and thermal dissipation',
    spec: 'Battery-powered IoT sensor power subsystem step-down converter optimization',
    objective: 'Compare linear dropout regulators against synchronous buck converters, calculating efficiency η and sizing buck inductor L to meet target ripple ratio r.',
    simulation: {
      renderer: 'renderKVLNetwork',
      controls: [
        { id: 'Vs', label: 'Battery Input Vin', min: 6, max: 24, step: 1, default: 12, unit: 'V' },
        { id: 'R1', label: 'Output Vout', min: 1.8, max: 5, step: 0.1, default: 3.3, unit: 'V' },
        { id: 'R2', label: 'Load Current Iout', min: 0.1, max: 3, step: 0.1, default: 1.5, unit: 'A' },
        { id: 'R3', label: 'Switching Freq (kHz/10)', min: 10, max: 100, step: 5, default: 50, unit: 'kHz' }
      ]
    },
    theory: {
      law: 'Buck Converter Inductor Volt-Second Balance & Thermal Loss',
      equation: 'D = \\frac{V_{out}}{V_{in}}, \\quad \\Delta I_L = \\frac{(V_{in} - V_{out}) D}{f_{sw} L}, \\quad \\eta_{LDO} = \\frac{V_{out}}{V_{in}}, \\quad P_{loss,LDO} = (V_{in} - V_{out}) I_{load}',
      explanation: 'A Linear Low-Dropout (LDO) regulator behaves as an active variable resistor, dropping excess voltage (Vin - Vout) entirely as heat. In contrast, a Buck converter switches at high frequency (100 kHz - 2 MHz) and stores energy in an inductor and capacitor, achieving efficiencies typically > 90%.',
      symbols: [
        { sym: 'D', name: 'Duty Cycle', unit: 'Dimensionless (0 to 1)', desc: 'Fraction of switching period power switch is ON: D = t_on / T_sw' },
        { sym: '\\Delta I_L', name: 'Inductor Ripple Current', unit: 'A_pp', desc: 'Peak-to-peak triangular current excursion in output choke' },
        { sym: 'f_{sw}', name: 'Switching Frequency', unit: 'Hz / kHz', desc: 'Frequency of PWM clock controlling converter' },
        { sym: '\\eta', name: 'Conversion Efficiency', unit: '%', desc: 'Ratio of output electrical power to input electrical power' }
      ],
      deepDive: 'A standard rule of thumb is sizing the buck inductor for a ripple ratio r = ΔI_L / I_out between 20% and 40%. Lower ripple reduces output capacitor stress but requires a physically larger magnetic core.'
    },
    problem: {
      scenario: 'A synchronous buck converter steps down an automotive battery input V_in = 14.0 V to a clean V_out = 3.30 V powering an autonomous camera module drawing I_out = 2.40 A. The switching frequency is f_sw = 500 kHz. The target inductor ripple current is specified as 30% of nominal load current (r = 0.30).',
      prompt: 'Calculate the required buck inductance L in microhenries (µH).',
      answer: 7.01,
      tolerance: 0.1,
      unit: 'µH',
      derivation: [
        { step: '1. Calculate duty cycle D', math: 'D = \\frac{V_{out}}{V_{in}} = \\frac{3.30\\ \\text{V}}{14.0\\ \\text{V}} = 0.2357', desc: 'Ideal buck step-down ratio.' },
        { step: '2. Determine target peak-to-peak inductor ripple ΔI_L', math: '\\Delta I_L = 0.30 \\cdot I_{out} = 0.30 \\cdot 2.40\\ \\text{A} = 0.720\\ \\text{A}', desc: 'Specified 30% ripple current.' },
        { step: '3. Calculate required inductance using Volt-Second equation', math: 'L = \\frac{(V_{in} - V_{out}) \\cdot D}{f_{sw} \\cdot \\Delta I_L} = \\frac{(14.0 - 3.30) \\cdot 0.2357}{(500 \\times 10^3\\ \\text{Hz}) \\cdot 0.720\\ \\text{A}} = \\frac{2.522}{360,000} = 7.006 \\times 10^{-6}\\ \\text{H} = 7.01\\ \\mu\\text{H}', desc: 'Required inductor value is 7.01 µH.' }
      ]
    }
  },
  {
    id: 'elec_10_project_frontend',
    trackId: 'electronics',
    lessonNumber: 10,
    title: 'Project: Low-Noise Sensor Frontend & Power Subsystem',
    subtitle: 'Integrated design synthesis: active filtering, impedance buffering, and rail regulation',
    spec: 'Multi-stage conditioning subsystem for an industrial high-temperature thermocouple sensor',
    objective: 'Synthesize circuit stages into a functional end-to-end device, calculating total gain, cutoff frequency, and power consumption.',
    simulation: {
      renderer: 'renderKVLNetwork',
      controls: [
        { id: 'Vs', label: 'Bridge Excitation V', min: 2.5, max: 10, step: 0.5, default: 5, unit: 'V' },
        { id: 'R1', label: 'Filter R (kΩ)', min: 1, max: 50, step: 1, default: 10, unit: 'kΩ' },
        { id: 'R2', label: 'Filter C (nF)', min: 10, max: 200, step: 10, default: 47, unit: 'nF' },
        { id: 'R3', label: 'Op-Amp Gain Av', min: 10, max: 500, step: 10, default: 100, unit: 'V/V' }
      ]
    },
    theory: {
      law: 'Full-Chain Subsystem Signal-to-Noise & Filter Synthesis',
      equation: 'V_{out}(t) = A_v \\int_{-\\infty}^t h(t - \\tau) V_{sensor}(\\tau) d\\tau, \\quad f_c = \\frac{1}{2\\pi R C}, \\quad SNR = 20 \\log_{10}\\left(\\frac{V_{signal}}{V_{noise}}\\right)',
      explanation: 'In physical sensor electronics, raw transducer voltages are prone to common-mode 50/60 Hz mains interference, radio pickup, and thermal Johnson-Nyquist noise. A complete frontend integrates a low-noise instrument preamplifier, active anti-aliasing low-pass filter, and dedicated low-noise LDO power regulator.',
      symbols: [
        { sym: 'h(t)', name: 'Impulse Response', unit: 's⁻¹', desc: 'Time-domain transfer kernel of active analog filter' },
        { sym: 'f_c', name: 'Cutoff Frequency (-3dB)', unit: 'Hz', desc: 'Corner frequency attenuating high-frequency out-of-band noise' },
        { sym: 'SNR', name: 'Signal-to-Noise Ratio', unit: 'dB', desc: 'Ratio of target signal amplitude to root-mean-square noise' }
      ],
      deepDive: 'Bypass capacitors (0.1 µF ceramic parallel with 10 µF tantalum) must be placed within 3 mm of op-amp supply pins to suppress parasitic rail impedance.'
    },
    problem: {
      scenario: 'An industrial pressure transducer produces a differential full-scale output of 20.0 mV. The signal is conditioned by a low-pass Sallen-Key active filter with R = 15.0 kΩ and C = 22.0 nF, followed by an instrumentation amplifier with gain A_v = 150.0.',
      prompt: 'Calculate the -3dB filter cutoff frequency f_c in Hertz (Hz).',
      answer: 482.3,
      tolerance: 2.0,
      unit: 'Hz',
      derivation: [
        { step: '1. Apply the single-pole RC corner frequency formula', math: 'f_c = \\frac{1}{2 \\pi R C}', desc: 'Frequency where filter response drops by -3.01 dB.' },
        { step: '2. Substitute component values', math: 'f_c = \\frac{1}{2 \\cdot \\pi \\cdot (15.0 \\times 10^3\\ \\Omega) \\cdot (22.0 \\times 10^{-9}\\ \\text{F})} = \\frac{1}{2 \\cdot \\pi \\cdot 3.30 \\times 10^{-4}} = \\frac{1}{2.0734 \\times 10^{-3}} = 482.3\\ \\text{Hz}', desc: 'Cutoff frequency is 482.3 Hz.' }
      ]
    }
  }
];
