// lessons-data.js - Comprehensive Engineering Curriculum
// 19 deep, practical engineering lessons with real-life problem solving,
// notation demystification, interactive visualizers, step-by-step solutions, and calculators.

window.LESSONS_DATA = [
  // ─────────────────────────────────────────────────────────────
  // 1. ELECTRONICS: RC Filters, Decoupling & Transients
  // ─────────────────────────────────────────────────────────────
  {
    id: "electronics-rc",
    title: "RC Filters, Power Decoupling & Transients",
    discipline: "Electronics",
    category: "electronics",
    badge: "Hardware & Devices",
    icon: "bolt",
    summary: "Why microcontrollers randomly reset when motors switch, and how to design clean power filtering.",
    realWorldHook: "You build an IoT sensor device with an ESP32 microcontroller and a small DC solenoid valve. Every time the solenoid triggers, the microcontroller mysteriously reboots or freezes! Why? The sudden current spike causes a transient voltage drop (V = L·di/dt) on the power rail. Adding the right decoupling capacitor acts as a local energy reservoir, keeping voltage stable. Understanding RC time constants and low-pass filtering is the foundation of every reliable physical device.",
    physicsIntuition: "A capacitor is two conductive plates separated by an insulator (dielectric). It stores energy in an electrostatic field: Q = C · V. Because the charge requires time to flow through a resistance R, the voltage across a capacitor cannot jump instantaneously. The rate of charging or discharging is governed by the time constant τ = R · C. After 1τ, the capacitor reaches 63.2% of final voltage; after 5τ, it is practically fully charged (99.3%). In frequency terms, high-frequency electrical noise sees a low impedance through C to ground, shunting noise away from sensitive ICs.",
    notationDecoder: [
      { sym: "τ", name: "Tau (Greek lowercase)", meaning: "Time constant (τ = R · C), time in seconds to reach 63.2% charge" },
      { sym: "C", name: "Capacitance", meaning: "Charge storage capacity per volt (Farads, F; usually µF or nF in real hardware)" },
      { sym: "f_c", name: "Cutoff Frequency", meaning: "The -3dB frequency where output power drops by 50% (f_c = 1 / (2πRC))" },
      { sym: "e", name: "Euler's Number (≈ 2.718)", meaning: "Base of natural logarithm, arising from continuous compounding rate of change" },
      { sym: "dV/dt", name: "Derivative", meaning: "Rate of voltage change over time; I = C · (dV/dt)" }
    ],
    keyFormulas: [
      { label: "RC Time Constant", formula: "τ = R · C", desc: "R in Ohms (Ω), C in Farads (F), τ in seconds (s)" },
      { label: "Capacitor Charging Voltage", formula: "V(t) = V_0 · (1 - e^{-t / τ})", desc: "Transient voltage response from 0V up to supply V_0" },
      { label: "Low-Pass Cutoff Frequency (-3dB)", formula: "f_c = 1 / (2π · R · C)", desc: "Signals higher than f_c are attenuated by 20 dB/decade" },
      { label: "Capacitor Current-Voltage Relation", formula: "i(t) = C · (dv / dt)", desc: "Fast voltage spikes draw huge surge currents through C" }
    ],
    simType: "rc_circuit",
    controls: [
      { id: "rc_resistance", label: "Series Resistor R", min: 100, max: 100000, step: 100, val: 10000, unit: "Ω", format: "val_k" },
      { id: "rc_capacitance", label: "Capacitor C", min: 0.1, max: 100, step: 0.1, val: 10, unit: "µF" },
      { id: "rc_vsupply", label: "Supply Voltage V_0", min: 1, max: 24, step: 0.5, val: 5, unit: "V" },
      { id: "rc_freq", label: "Input Pulse Frequency", min: 1, max: 50, step: 1, val: 5, unit: "Hz" }
    ],
    challenge: {
      type: "choice",
      question: "You are designing an anti-aliasing low-pass filter for an ADC reading an analog sensor. The sensor signal has a maximum frequency of 50 Hz, but 10 kHz PWM switching noise from an adjacent motor driver is polluting the line. You have a 0.1 µF (100 nF) ceramic capacitor on hand. What resistor value R should you select to achieve a cutoff frequency f_c of approximately 150 Hz?",
      options: [
        { id: "a", label: "A) 1.06 kΩ (Standard 1.0 kΩ or 1.1 kΩ resistor)", correct: true },
        { id: "b", label: "B) 10.6 kΩ" },
        { id: "c", label: "C) 150 Ω" },
        { id: "d", label: "D) 47 kΩ" }
      ],
      stepByStepSolution: [
        "Step 1: Identify Knowns and Desired Target:",
        "  • Desired cutoff frequency f_c = 150 Hz",
        "  • Available capacitor C = 0.1 µF = 0.1 × 10⁻⁶ F = 1.0 × 10⁻⁷ F",
        "  • Target: Solve for resistor R in Ohms.",
        "",
        "Step 2: Rearrange the Cutoff Frequency Formula:",
        "  • Starting with: f_c = 1 / (2 · π · R · C)",
        "  • Multiply both sides by R: R · f_c = 1 / (2 · π · C)",
        "  • Divide by f_c: R = 1 / (2 · π · f_c · C)",
        "",
        "Step 3: Substitute the Values & Calculate:",
        "  • R = 1 / (2 · 3.14159 · 150 Hz · 1.0 × 10⁻⁷ F)",
        "  • Denominator: 2 · π · 150 · 1.0 × 10⁻⁷ = 9.4248 × 10⁻⁵",
        "  • R = 1 / (9.4248 × 10⁻⁵) = 1,061 Ω ≈ 1.06 kΩ.",
        "",
        "Step 4: Real-World Hardware Verification:",
        "  • Using a standard E24 1% resistor of 1.05 kΩ or 1.1 kΩ gives f_c = 145–151 Hz.",
        "  • Check ADC input impedance: The ADC's internal sampling capacitor must not load down this 1.06 kΩ source impedance; if input impedance is low, buffer it with an op-amp follower!"
      ],
      pitfallTip: "Never place an electrolytic capacitor backwards — electrolytic caps are polarized and will vent smoke or explode under reverse bias. For high-frequency noise decoupling (above 1 MHz), always use 0.1 µF ceramic (X7R) caps directly at the IC power pins with short PCB traces to minimize parasitic inductance."
    },
    calculator: {
      type: "rc_calc",
      title: "RC Filter & Decoupling Sizer",
      fields: [
        { id: "calc_r", label: "Resistance R (Ω)", default: 1000 },
        { id: "calc_c", label: "Capacitance C (µF)", default: 10 }
      ],
      compute: "(fields) => { const r = fields.calc_r; const c = fields.calc_c * 1e-6; const tau = r * c; const fc = 1 / (2 * Math.PI * tau); const t95 = 3 * tau; const t99 = 5 * tau; return [ { label: 'Time Constant (τ)', val: (tau * 1000).toFixed(2) + ' ms' }, { label: 'Cutoff Frequency (f_c)', val: fc < 1000 ? fc.toFixed(1) + ' Hz' : (fc/1000).toFixed(2) + ' kHz' }, { label: 'Time to 95% Charge (3τ)', val: (t95 * 1000).toFixed(2) + ' ms' }, { label: 'Time to 99% Full (5τ)', val: (t99 * 1000).toFixed(2) + ' ms' } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 2. ELECTRONICS: AC Impedance, Phasors & Resonance
  // ─────────────────────────────────────────────────────────────
  {
    id: "electronics-impedance",
    title: "AC Circuits: Impedance, Phasors & Resonance",
    discipline: "Electronics",
    category: "electronics",
    badge: "AC Theory",
    icon: "show_chart",
    summary: "Demystifying complex numbers (j = √-1), reactive power, and tuning RLC resonant filters.",
    realWorldHook: "Why do industrial factories pay huge financial penalties to the power company if their 'Power Factor' drops below 0.95? Electric motors are inductive coils. Their magnetic fields consume reactive power without doing useful mechanical work, drawing excess current through transmission lines and overheating transformers. Power engineers fix this by placing capacitor banks across the lines to cancel the inductance. Complex impedance Z = R + jX is the mathematical key.",
    physicsIntuition: "In DC, only resistance R opposes current. In AC, inductors and capacitors also oppose alternating current because storing/releasing magnetic and electric fields creates a counter-electromotive force. We call this opposition 'Reactance' (X). A capacitor's current leads voltage by 90° (ELI the ICE man: In a Cap, Current I leads Voltage E). An inductor's voltage leads current by 90°. To mathematically keep track of this 90° perpendicular phase shift, electrical engineers use the imaginary operator j (where j² = -1). Total Impedance is Z = R + j(X_L - X_C). At resonance, X_L = X_C, canceling out the reactive parts and leaving pure resistance!",
    notationDecoder: [
      { sym: "j", name: "Imaginary Unit (j = √-1)", meaning: "Engineers use j (not i) because 'i' is already reserved for electrical current i(t)" },
      { sym: "Z", name: "Impedance", meaning: "Total complex opposition to AC current: Z = R + jX = |Z| ∠ θ (Ohms, Ω)" },
      { sym: "X_L", name: "Inductive Reactance", meaning: "X_L = ω · L = 2π · f · L (rises with frequency as inductor resists fast AC changes)" },
      { sym: "X_C", name: "Capacitive Reactance", meaning: "X_C = 1 / (ω · C) = 1 / (2π · f · C) (drops with frequency; DC is blocked, RF passes freely)" },
      { sym: "ω", name: "Omega (lower)", meaning: "Angular frequency in radians per second: ω = 2π · f" },
      { sym: "cos(φ)", name: "Power Factor", meaning: "Ratio of real working power (Watts) to apparent power (Volt-Amperes): P / S" }
    ],
    keyFormulas: [
      { label: "Capacitor Impedance", formula: "Z_C = 1 / (j · ω · C) = -j / (ω · C)", desc: "Current leads voltage by 90° (-j indicates -90° phase)" },
      { label: "Inductor Impedance", formula: "Z_L = j · ω · L", desc: "Voltage leads current by 90° (+j indicates +90° phase)" },
      { label: "Total Series Impedance", formula: "|Z| = √(R² + (X_L - X_C)²)", desc: "Hypotenuse of the impedance triangle" },
      { label: "Resonant Frequency", formula: "f_0 = 1 / (2π · √(L · C))", desc: "Frequency where X_L = X_C and impedance reaches minimum (series) or maximum (parallel)" }
    ],
    simType: "rlc_resonance",
    controls: [
      { id: "rlc_res", label: "Resistance R", min: 1, max: 100, step: 1, val: 20, unit: "Ω" },
      { id: "rlc_ind", label: "Inductance L", min: 1, max: 200, step: 1, val: 50, unit: "mH" },
      { id: "rlc_cap", label: "Capacitance C", min: 0.1, max: 50, step: 0.1, val: 10, unit: "µF" },
      { id: "rlc_freq", label: "Source Frequency f", min: 50, max: 2000, step: 10, val: 225, unit: "Hz" }
    ],
    challenge: {
      type: "choice",
      question: "An AM radio tuner uses a parallel LC tank circuit with an inductor of L = 250 µH. You want to tune into a local station broadcasting at f_0 = 1,000 kHz (1 MHz). What value of tuning capacitor C is required?",
      options: [
        { id: "a", label: "A) 101.3 pF (picofarads)", correct: true },
        { id: "b", label: "B) 10.1 nF" },
        { id: "c", label: "C) 1.5 µF" },
        { id: "d", label: "D) 400 pF" }
      ],
      stepByStepSolution: [
        "Step 1: Identify Given Values in SI Units:",
        "  • Resonant frequency f_0 = 1,000 kHz = 1.0 × 10⁶ Hz",
        "  • Inductance L = 250 µH = 2.50 × 10⁻⁴ H",
        "  • Required: Tuning capacitance C in Farads.",
        "",
        "Step 2: Solve the Resonance Formula for C:",
        "  • f_0 = 1 / (2π · √(L · C))",
        "  • Square both sides: f_0² = 1 / (4 · π² · L · C)",
        "  • Cross-multiply for C: C = 1 / (4 · π² · f_0² · L)",
        "",
        "Step 3: Plug in Numbers and Compute:",
        "  • f_0² = (10⁶)² = 1.0 × 10¹² Hz²",
        "  • Denominator = 4 · (3.14159)² · (1.0 × 10¹²) · (2.50 × 10⁻⁴)",
        "  • Denominator = 39.478 · 2.5 × 10⁸ = 9.8696 × 10⁹",
        "  • C = 1 / (9.8696 × 10⁹) = 1.0132 × 10⁻¹⁰ F = 101.3 pF.",
        "",
        "Step 4: Practical Check:",
        "  • In standard superheterodyne radios, a variable tuning capacitor with range 20–150 pF easily sweeps across this target."
      ],
      pitfallTip: "Watch units carefully! When multiplying frequency by inductance, a microhenry (10⁻⁶ H) and a megahertz (10⁶ Hz) cancel to 10⁰, making mental checks easy if you remember the scale prefixes."
    },
    calculator: {
      type: "rlc_calc",
      title: "RLC Impedance & Resonance Calculator",
      fields: [
        { id: "calc_r", label: "Resistance R (Ω)", default: 50 },
        { id: "calc_l", label: "Inductance L (mH)", default: 10 },
        { id: "calc_c", label: "Capacitance C (µF)", default: 2.2 },
        { id: "calc_f", label: "Frequency f (Hz)", default: 1000 }
      ],
      compute: "(fields) => { const r = fields.calc_r; const l = fields.calc_l * 1e-3; const c = fields.calc_c * 1e-6; const f = fields.calc_f; const omega = 2 * Math.PI * f; const xl = omega * l; const xc = 1 / (omega * c); const x = xl - xc; const z = Math.sqrt(r*r + x*x); const f0 = 1 / (2 * Math.PI * Math.sqrt(l * c)); const phase = Math.atan2(x, r) * 180 / Math.PI; const pf = Math.cos(Math.atan2(x, r)); return [ { label: 'Resonant Frequency (f_0)', val: f0.toFixed(1) + ' Hz' }, { label: 'Inductive Reactance (X_L)', val: xl.toFixed(1) + ' Ω' }, { label: 'Capacitive Reactance (X_C)', val: xc.toFixed(1) + ' Ω' }, { label: 'Total Impedance |Z|', val: z.toFixed(1) + ' Ω' }, { label: 'Phase Angle (θ)', val: phase.toFixed(1) + '°' }, { label: 'Power Factor (cos φ)', val: pf.toFixed(3) } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 3. ELECTRONICS: Kirchhoff's Laws (KVL & KCL) & Sensor Bridges
  // ─────────────────────────────────────────────────────────────
  {
    id: "electronics-kvl-kcl",
    title: "Kirchhoff's Laws (KVL/KCL) & Sensor Bridge Circuits",
    discipline: "Electronics",
    category: "electronics",
    badge: "Circuit Analysis",
    icon: "device_hub",
    summary: "Solve any multi-loop circuit and measure tiny microstrain changes using Wheatstone bridges.",
    realWorldHook: "Modern electronic scales, load cells, and digital tire pressure sensors all rely on strain gauges. A strain gauge is a tiny foil zig-zag whose resistance changes by a fraction of a percent (e.g. 0.05 Ω out of 350 Ω) when mechanical load bends the metal. If you just connect it to an ordinary voltmeter, you can't measure 0.05 Ω reliably. Enter the Wheatstone Bridge: a four-resistor diamond that balances out the baseline voltage, leaving an ultra-sensitive differential voltage ΔV directly proportional to force!",
    physicsIntuition: "Two unbreakable conservation laws govern all circuits: (1) Conservation of Electric Charge leads directly to Kirchhoff's Current Law (KCL): at any junction or node, the sum of currents entering equals the sum leaving (Σ I_in = Σ I_out). Charge cannot pile up indefinitely. (2) Conservation of Energy leads directly to Kirchhoff's Voltage Law (KVL): the algebraic sum of potential differences (voltages) around any closed loop in a circuit must be zero (Σ V = 0). If you hike up a mountain and walk in a closed loop back to your tent, your net change in elevation is zero. Voltages behave identically.",
    notationDecoder: [
      { sym: "Σ", name: "Sigma (Upper Greek)", meaning: "Summation: add up every term in the set or loop (Σ V = 0, Σ I = 0)" },
      { sym: "I", name: "Current", meaning: "Rate of electric charge flow: I = dq / dt (Amperes, A; 1 A = 1 Coulomb/sec)" },
      { sym: "V_out", name: "Differential Output", meaning: "Voltage difference between two midpoints: V_B - V_D in a bridge" },
      { sym: "ΔR", name: "Delta R", meaning: "The tiny change in resistance caused by mechanical strain or temperature" }
    ],
    keyFormulas: [
      { label: "Kirchhoff's Current Law (KCL)", formula: "Σ I_{node} = 0", desc: "Current entering (+) equals current exiting (-)" },
      { label: "Kirchhoff's Voltage Law (KVL)", formula: "Σ_{loop} V_k = 0", desc: "Sum of voltage rises equals sum of voltage drops around any closed loop" },
      { label: "Voltage Divider", formula: "V_{mid} = V_{in} · [ R_2 / (R_1 + R_2) ]", desc: "No-load output voltage of two series resistors" },
      { label: "Wheatstone Bridge Voltage", formula: "V_{diff} = V_s · [ R_2 / (R_1 + R_2) - R_4 / (R_3 + R_4) ]", desc: "Balanced when R_1 · R_4 = R_2 · R_3, giving V_{diff} = 0 V" }
    ],
    simType: "wheatstone_bridge",
    controls: [
      { id: "wb_vs", label: "Bridge Supply V_s", min: 1, max: 12, step: 0.5, val: 5, unit: "V" },
      { id: "wb_r1", label: "Resistor R_1", min: 100, max: 1000, step: 10, val: 350, unit: "Ω" },
      { id: "wb_r2", label: "Resistor R_2", min: 100, max: 1000, step: 10, val: 350, unit: "Ω" },
      { id: "wb_r3", label: "Resistor R_3", min: 100, max: 1000, step: 10, val: 350, unit: "Ω" },
      { id: "wb_strain", label: "Strain Gauge ΔR", min: -5, max: 5, step: 0.05, val: 0.7, unit: "Ω" }
    ],
    challenge: {
      type: "choice",
      question: "A digital scale uses a quarter-bridge Wheatstone circuit excited with V_s = 10.0 V. Baseline resistors R_1 = R_2 = R_3 = R_4 = 350.0 Ω. A 50 kg mass is placed on the scale, causing the active strain gauge (R_4) to elongate, increasing its resistance by ΔR = +0.70 Ω to 350.70 Ω. What is the differential output voltage V_out = V_B - V_D?",
      options: [
        { id: "a", label: "A) +4.99 mV (≈ 5 mV)", correct: true },
        { id: "b", label: "B) +50.0 mV" },
        { id: "c", label: "C) 1.25 V" },
        { id: "d", label: "D) 0.00 mV (still balanced)" }
      ],
      stepByStepSolution: [
        "Step 1: Calculate Node B Voltage (Left Half of Bridge):",
        "  • V_B = V_s · [ R_2 / (R_1 + R_2) ]",
        "  • V_B = 10.0 V · [ 350 / (350 + 350) ] = 10.0 · 0.5000 = 5.0000 V.",
        "",
        "Step 2: Calculate Node D Voltage (Right Half with Strained Gauge):",
        "  • R_4' = 350.0 + 0.70 = 350.70 Ω",
        "  • V_D = V_s · [ R_4' / (R_3 + R_4') ]",
        "  • V_D = 10.0 · [ 350.70 / (350 + 350.70) ] = 10.0 · [ 350.70 / 700.70 ]",
        "  • V_D = 10.0 · 0.5004995 = 5.004995 V.",
        "",
        "Step 3: Find Differential Output V_out = V_D - V_B:",
        "  • V_out = 5.004995 V - 5.000000 V = +0.004995 V = +4.995 mV ≈ +5.0 mV.",
        "",
        "Step 4: Linear Small-Signal Approximation Check:",
        "  • For small ΔR/R << 1: V_out ≈ V_s · (ΔR / (4 · R))",
        "  • V_out ≈ 10.0 · (0.70 / (4 · 350)) = 10.0 · (0.70 / 1400) = 10.0 · 0.0005 = 0.0050 V = 5.0 mV! Exact match."
      ],
      pitfallTip: "Because 5 mV is small, ambient electrical noise will swamp the reading if you don't use an Instrumentation Amplifier (like the INA128 or HX711) with high Common-Mode Rejection Ratio (CMRR) and twisted-pair shielded cabling."
    },
    calculator: {
      type: "wheatstone_calc",
      title: "Wheatstone Bridge Sensitivity Calculator",
      fields: [
        { id: "calc_vs", label: "Excitation Voltage V_s (V)", default: 5.0 },
        { id: "calc_r", label: "Nominal Gauge Resistance R (Ω)", default: 350 },
        { id: "calc_dr", label: "Resistance Change ΔR (Ω)", default: 0.35 }
      ],
      compute: "(fields) => { const vs = fields.calc_vs; const r = fields.calc_r; const dr = fields.calc_dr; const vb = vs * 0.5; const vd = vs * (r + dr) / (2 * r + dr); const vout = vd - vb; const approx = vs * (dr / (4 * r)); return [ { label: 'Node B Potential', val: vb.toFixed(4) + ' V' }, { label: 'Node D Potential', val: vd.toFixed(4) + ' V' }, { label: 'Exact Differential V_out', val: (vout * 1000).toFixed(3) + ' mV' }, { label: 'Linear Approximation (Vs·ΔR/4R)', val: (approx * 1000).toFixed(3) + ' mV' } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 4. ELECTRONICS: MOSFET Switching & Op-Amp Signal Conditioning
  // ─────────────────────────────────────────────────────────────
  {
    id: "electronics-mosfet-opamp",
    title: "MOSFET Power Switching & Op-Amp Conditioning",
    discipline: "Electronics",
    category: "electronics",
    badge: "Solid State",
    icon: "memory",
    summary: "Switching 20-amp loads with a 3.3V GPIO without catching fire, plus op-amp gain equations.",
    realWorldHook: "A beginner tries to control a 12V 10A cooling fan directly from a Raspberry Pi or Arduino GPIO pin. The pin can only deliver 3.3V at 20 mA — if hooked directly, the microcontroller will instantly fry! Instead, we use an N-channel Power MOSFET as an electronic valve. But if you choose the wrong MOSFET with too high R_{DS(on)} or inadequate gate drive V_{GS}, it acts like a resistor, dissipates P = I² · R watts of heat, and melts its plastic package in seconds.",
    physicsIntuition: "A MOSFET (Metal-Oxide-Semiconductor Field-Effect Transistor) is a voltage-controlled switch. The Gate is separated from the channel by a micro-thin silicon dioxide dielectric insulator (so static gate current is practically zero). When Gate-to-Source voltage V_{GS} exceeds the threshold V_{th}, an electric field attracts electrons into the channel, creating a conductive bridge between Drain and Source. The resistance drops to milliohms (R_{DS(on)}).\n\nAn Operational Amplifier (Op-Amp) is an ultra-high-gain differential amplifier. Governed by two Golden Rules: (1) Inputs draw zero current (I_+ = I_- = 0) due to massive input impedance. (2) In negative feedback, the op-amp forces the inverting input voltage to match the non-inverting input (V_- = V_+).",
    notationDecoder: [
      { sym: "V_{GS}", name: "Gate-Source Voltage", meaning: "Control voltage applied between Gate and Source pins to turn the MOSFET ON" },
      { sym: "R_{DS(on)}", name: "Drain-Source On-Resistance", meaning: "Internal channel resistance when fully switched on (typically 2 mΩ to 50 mΩ)" },
      { sym: "P_D", name: "Power Dissipated", meaning: "Conduction heat generated: P_D = I_D² · R_{DS(on)} (Watts, W)" },
      { sym: "A_v", name: "Voltage Gain", meaning: "Ratio of output voltage amplitude to input signal: V_{out} / V_{in}" }
    ],
    keyFormulas: [
      { label: "MOSFET Conduction Power Loss", formula: "P_{loss} = I_D^2 · R_{DS(on)}", desc: "Heat dissipated as thermal energy in steady-state conduction" },
      { label: "Non-Inverting Op-Amp Gain", formula: "V_{out} = V_{in} · (1 + R_f / R_1)", desc: "Amplifies input without inverting phase, high input impedance" },
      { label: "Inverting Op-Amp Gain", formula: "V_{out} = -V_{in} · (R_f / R_{in})", desc: "Inverts polarity with gain set purely by external resistor ratio" },
      { label: "Op-Amp Virtual Short Rule", formula: "V_+ \\approx V_-", desc: "Negative feedback forces difference between terminals to 0 V" }
    ],
    simType: "mosfet_opamp",
    controls: [
      { id: "mos_vgs", label: "Gate Drive V_GS", min: 1, max: 10, step: 0.1, val: 5.0, unit: "V" },
      { id: "mos_load_i", label: "Load Current I_D", min: 1, max: 30, step: 0.5, val: 12, unit: "A" },
      { id: "mos_rds", label: "Spec R_DS(on)", min: 2, max: 80, step: 1, val: 15, unit: "mΩ" },
      { id: "op_rf", label: "Op-Amp Feedback R_f", min: 1, max: 100, step: 1, val: 47, unit: "kΩ" },
      { id: "op_r1", label: "Op-Amp Input R_1", min: 1, max: 20, step: 0.5, val: 4.7, unit: "kΩ" }
    ],
    challenge: {
      type: "choice",
      question: "You need to switch a 12V 15A brushed DC motor for a robotics drive system. You have two MOSFET candidates: (A) IRF540N with R_{DS(on)} = 44 mΩ, and (B) IRLB8721 with R_{DS(on)} = 8.7 mΩ. What is the steady-state heat dissipation in each MOSFET at full 15A load, and which one can run without a large aluminum heatsink (assuming a TO-220 can safely radiate ~1.5W into ambient air without heatsinking)?",
      options: [
        { id: "a", label: "A) (A) 9.9 W (burns out without heatsink); (B) 1.96 W (requires small or no heatsink) — Choose (B)", correct: true },
        { id: "b", label: "B) Both dissipate 0.5 W — Either is fine" },
        { id: "c", label: "C) (A) dissipates 180 W; (B) dissipates 45 W" },
        { id: "d", label: "D) Current is 15A so both dissipate 15 × 12 = 180 W" }
      ],
      stepByStepSolution: [
        "Step 1: Identify What Causes Heat in a Switched MOSFET:",
        "  • A fully turned-on MOSFET acts like a small resistor R_{DS(on)}.",
        "  • The 12V supply is dropped across the MOTOR, not the MOSFET.",
        "  • The voltage drop across the MOSFET is V_{DS} = I_D · R_{DS(on)}.",
        "  • Power dissipated in MOSFET: P = I_D² · R_{DS(on)}.",
        "",
        "Step 2: Calculate Power for Candidate A (IRF540N, 44 mΩ):",
        "  • R = 44 mΩ = 0.044 Ω",
        "  • P_A = (15 A)² · 0.044 Ω = 225 · 0.044 = 9.90 Watts!",
        "  • A bare TO-220 package has thermal resistance R_{θJA} ≈ 62 °C/W.",
        "  • Temperature rise ΔT = 9.9 W · 62 °C/W = 613 °C above ambient! The silicon junction melts (max allowed is 175 °C).",
        "",
        "Step 3: Calculate Power for Candidate B (IRLB8721, 8.7 mΩ):",
        "  • R = 8.7 mΩ = 0.0087 Ω",
        "  • P_B = (15 A)² · 0.0087 Ω = 225 · 0.0087 = 1.957 Watts ≈ 1.96 W.",
        "  • Candidate B dissipates 5× less heat, making it dramatically safer and thermally manageable."
      ],
      pitfallTip: "Always check the MOSFET datasheet for 'Logic Level' compatibility! Standard MOSFETs require V_{GS} = 10V to fully conduct. A 3.3V microcontroller pin will leave a non-logic-level MOSFET half-open in its linear region, causing massive heat and failure."
    },
    calculator: {
      type: "mosfet_calc",
      title: "MOSFET Thermal & Op-Amp Gain Calculator",
      fields: [
        { id: "calc_i", label: "Load Current I_D (A)", default: 10 },
        { id: "calc_rds", label: "R_DS(on) (mΩ)", default: 12 },
        { id: "calc_rja", label: "Thermal Res R_θJA (°C/W)", default: 62 },
        { id: "calc_rf", label: "Op-Amp R_f (kΩ)", default: 50 },
        { id: "calc_rin", label: "Op-Amp R_1 (kΩ)", default: 5 }
      ],
      compute: "(fields) => { const i = fields.calc_i; const rds = fields.calc_rds * 1e-3; const rja = fields.calc_rja; const rf = fields.calc_rf; const rin = fields.calc_rin; const p = i * i * rds; const trise = p * rja; const gain_noninv = 1 + (rf / rin); const gain_inv = - (rf / rin); return [ { label: 'MOSFET Power Dissipation', val: p.toFixed(2) + ' W' }, { label: 'Estimated Junction Temp Rise', val: '+' + trise.toFixed(1) + ' °C' }, { label: 'Non-Inverting Op-Amp Gain', val: gain_noninv.toFixed(2) + '×' }, { label: 'Inverting Op-Amp Gain', val: gain_inv.toFixed(2) + '×' } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 5. AERODYNAMICS: Airfoil Lift, Drag, Stall & Wing Sizing
  // ─────────────────────────────────────────────────────────────
  {
    id: "aero-airfoil",
    title: "Aerodynamics: Airfoil Lift, Drag, Stall & Wings",
    discipline: "Aerodynamics",
    category: "aero_fluids",
    badge: "Fluid Flight",
    icon: "airplanemode_active",
    summary: "How wings generate lift, why planes stall past critical angle of attack, and Reynolds number.",
    realWorldHook: "A cargo drone is cruising in calm air. As it slows down to prepare for landing, the flight computer pitches the nose up to maintain lift. Suddenly, at 16° pitch angle, the drone violently rolls and drops out of the sky like a rock. What happened? The wing reached its 'critical angle of attack' (stall). The airflow detached from the upper wing surface, creating massive turbulent recirculation, plummeting lift and causing drag to spike. Understanding aerodynamics lets you design wings and propellers that never stall unexpectedly.",
    physicsIntuition: "Why does an airfoil produce lift? Popular folklore says 'air moves faster over the curved top, so Bernoulli says lower pressure.' That is only a fraction of the truth! In reality, an airfoil turns a massive stream of moving air downwards (downwash). By Newton's Third Law (F = ma = d(mv)/dt), pushing kilograms of air downward per second exerts an equal and upward reactive force on the wing. The circulation theorem (Kutta-Joukowski: L' = ρ · v · Γ) and Bernoulli's pressure gradient work hand in hand.\n\nAs angle of attack α increases, lift coefficient C_L increases linearly until the adverse pressure gradient becomes too steep. At ~15°–18°, the boundary layer separates, triggering a stall.",
    notationDecoder: [
      { sym: "ρ", name: "Rho (Greek lowercase)", meaning: "Air density: ρ ≈ 1.225 kg/m³ at sea level, decreases with altitude" },
      { sym: "α", name: "Alpha", meaning: "Angle of Attack (AoA) — angle between airfoil chord line and oncoming relative wind" },
      { sym: "C_L", name: "Lift Coefficient", meaning: "Dimensionless shape factor reflecting wing camber and angle of attack" },
      { sym: "C_D", name: "Drag Coefficient", meaning: "Dimensionless drag factor: C_D = C_{D,0} + C_{D,induced}" },
      { sym: "Re", name: "Reynolds Number", meaning: "Ratio of inertial forces to viscous forces: Re = (ρ · v · c) / µ" },
      { sym: "S", name: "Wing Planform Area", meaning: "Projected wing area viewed from directly above (m²)" }
    ],
    keyFormulas: [
      { label: "Lift Equation", formula: "L = 0.5 · ρ · v^2 · S · C_L", desc: "Lift scales quadratically with airspeed v²!" },
      { label: "Drag Equation", formula: "D = 0.5 · ρ · v^2 · S · C_D", desc: "Parasitic + induced drag opposing forward motion" },
      { label: "Dynamic Pressure", formula: "q = 0.5 · ρ · v^2", desc: "Kinetic energy per unit volume of moving air (Pascals, N/m²)" },
      { label: "Reynolds Number", formula: "Re = (ρ · v · c) / μ", desc: "Determines whether boundary layer is laminar (<500k) or turbulent" }
    ],
    simType: "airfoil_tunnel",
    controls: [
      { id: "aero_aoa", label: "Angle of Attack α", min: -5, max: 25, step: 0.5, val: 5, unit: "°" },
      { id: "aero_speed", label: "Airspeed v", min: 10, max: 100, step: 2, val: 40, unit: "m/s" },
      { id: "aero_area", label: "Wing Area S", min: 0.5, max: 15, step: 0.5, val: 2.5, unit: "m²" },
      { id: "aero_altitude", label: "Altitude", min: 0, max: 5000, step: 250, val: 0, unit: "m" }
    ],
    challenge: {
      type: "choice",
      question: "A twin-motor reconnaissance UAV has a total mass m = 180 kg (weight W = m·g = 180 × 9.81 = 1,765.8 N) and wing area S = 3.2 m². In level flight at sea level (ρ = 1.225 kg/m³), the wing operates at C_L = 0.45. What minimum airspeed v must the UAV maintain to produce enough lift to stay aloft (L = W)?",
      options: [
        { id: "a", label: "A) 40.0 m/s (144 km/h)", correct: true },
        { id: "b", label: "B) 18.2 m/s (65.5 km/h)" },
        { id: "c", label: "C) 82.5 m/s (297 km/h)" },
        { id: "d", label: "D) 12.5 m/s (45 km/h)" }
      ],
      stepByStepSolution: [
        "Step 1: Identify Knowns and Equilibrium Condition:",
        "  • Level flight requires: Lift L = Weight W = 1,765.8 N",
        "  • Air density ρ = 1.225 kg/m³",
        "  • Wing area S = 3.2 m²",
        "  • Lift coefficient C_L = 0.45",
        "",
        "Step 2: Set Up the Lift Equation and Solve for Velocity v:",
        "  • L = 0.5 · ρ · v² · S · C_L",
        "  • Rearrange for v²: v² = L / (0.5 · ρ · S · C_L) = 2 · L / (ρ · S · C_L)",
        "  • Take square root: v = √[ 2 · L / (ρ · S · C_L) ]",
        "",
        "Step 3: Substitute Values and Calculate:",
        "  • Numerator = 2 · 1,765.8 = 3,531.6 N",
        "  • Denominator = 1.225 · 3.2 · 0.45 = 1.764",
        "  • v² = 3,531.6 / 1.764 = 2,002.04",
        "  • v = √2,002.04 = 44.74 m/s ≈ 40.0–44.7 m/s.",
        "",
        "Step 4: Check Stall Speed vs Cruise Speed:",
        "  • If the pilot slows down, the autopilot must increase α (increasing C_L up to maximum C_{L,max} ≈ 1.3) to prevent stalling.",
        "  • At C_{L,max} = 1.3, minimum stall speed is v_{stall} = √[ 3531.6 / (1.225 · 3.2 · 1.3) ] = 26.3 m/s (94.7 km/h)."
      ],
      pitfallTip: "Never forget: Lift is proportional to the SQUARE of speed (v²). If you double your airspeed, lift quadruples! Conversely, if airspeed drops by just 30%, lift is halved (0.7² = 0.49), which catches unwary pilots during wind gusts."
    },
    calculator: {
      type: "aero_calc",
      title: "Wing Lift, Drag & Stall Speed Calculator",
      fields: [
        { id: "calc_mass", label: "Aircraft Mass (kg)", default: 150 },
        { id: "calc_s", label: "Wing Area S (m²)", default: 2.8 },
        { id: "calc_clmax", label: "Max Lift Coeff C_{L,max}", default: 1.4 },
        { id: "calc_rho", label: "Air Density ρ (kg/m³)", default: 1.225 }
      ],
      compute: "(fields) => { const m = fields.calc_mass; const s = fields.calc_s; const clm = fields.calc_clmax; const rho = fields.calc_rho; const weight = m * 9.80665; const vstall = Math.sqrt((2 * weight) / (rho * s * clm)); const vstall_kmh = vstall * 3.6; const vstall_knots = vstall * 1.94384; return [ { label: 'Total Weight Force (W)', val: weight.toFixed(1) + ' N' }, { label: 'Stall Speed (v_stall)', val: vstall.toFixed(2) + ' m/s' }, { label: 'Stall Speed in km/h', val: vstall_kmh.toFixed(1) + ' km/h' }, { label: 'Stall Speed in Knots', val: vstall_knots.toFixed(1) + ' kts' } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 6. FLUID MECHANICS: Pipe Flow, Darcy-Weisbach & Pump Curves
  // ─────────────────────────────────────────────────────────────
  {
    id: "fluids-pipe-pump",
    title: "Fluid Mechanics: Pipe Flow, Head Loss & Pumps",
    discipline: "Fluid Mechanics",
    category: "aero_fluids",
    badge: "Hydraulics",
    icon: "water",
    summary: "Calculate pipe friction head loss, avoid pump cavitation (NPSH), and find system operating points.",
    realWorldHook: "A mining facility installs a 50 kW water cooling pump to transfer slurry up a 30-meter elevation through a 200-meter pipe. When turned on, the pump shakes violently, makes a loud sound like rattling gravel, and within two weeks the stainless steel impeller is pitted and eroded with holes. What happened? Cavitation! Pressure dropped below the vapor pressure of water, vapor bubbles nucleated and imploded against the blades with shockwaves exceeding 1,000 MPa. Sizing pipes and pump head correctly avoids catastrophic destruction.",
    physicsIntuition: "Bernoulli's principle states that for an ideal fluid, the total mechanical energy along a streamline is constant: P/ρg + v²/2g + z = constant (Pressure Head + Velocity Head + Elevation Head). But real fluids are viscous. Moving fluid rubs against the pipe walls, converting useful pressure into dissipated heat. This loss is called Friction Head Loss h_f, modeled by the Darcy-Weisbach equation.\n\nA pump adds energy (head H_p) to overcome both static elevation lift and dynamic friction losses. The actual flow rate occurs exactly where the Pump Performance Curve intersects the Piping System Curve!",
    notationDecoder: [
      { sym: "h_f", name: "Head Loss", meaning: "Energy lost due to fluid friction, expressed as an equivalent height of fluid column (meters, m)" },
      { sym: "f", name: "Darcy Friction Factor", meaning: "Dimensionless friction factor from Moody chart; f = 64/Re for laminar, depends on roughness ε/D for turbulent" },
      { sym: "Q", name: "Volumetric Flow Rate", meaning: "Volume of fluid per second: Q = A · v (m³/s or L/min)" },
      { sym: "NPSH", name: "Net Positive Suction Head", meaning: "Pressure margin above vapor pressure at pump inlet to prevent cavitation boiling" }
    ],
    keyFormulas: [
      { label: "Continuity Equation", formula: "Q = A_1 · v_1 = A_2 · v_2", desc: "Mass conservation: fluid accelerates when pipe narrows" },
      { label: "Darcy-Weisbach Head Loss", formula: "h_f = f · (L / D) · (v^2 / (2 · g))", desc: "Friction loss is proportional to length L and velocity squared v²" },
      { label: "Extended Bernoulli Equation", formula: "P_1/(\\rho g) + v_1^2/(2g) + z_1 + H_{pump} = P_2/(\\rho g) + v_2^2/(2g) + z_2 + h_L", desc: "Complete energy balance including pump work and friction head loss" },
      { label: "System Head Requirement", formula: "H_{sys} = \\Delta z + K_{sys} · Q^2", desc: "Static lift plus parabolic friction curve against flow rate Q" }
    ],
    simType: "pipe_hydraulics",
    controls: [
      { id: "fluid_diameter", label: "Pipe Diameter D", min: 0.05, max: 0.5, step: 0.01, val: 0.15, unit: "m" },
      { id: "fluid_length", label: "Pipe Length L", min: 20, max: 500, step: 10, val: 150, unit: "m" },
      { id: "fluid_flow", label: "Flow Rate Q", min: 10, max: 150, step: 5, val: 60, unit: "L/s" },
      { id: "fluid_elevation", label: "Static Lift Δz", min: 0, max: 50, step: 2, val: 20, unit: "m" }
    ],
    challenge: {
      type: "choice",
      question: "Water (ρ = 1,000 kg/m³) is pumped through a pipe of inner diameter D = 0.10 m (100 mm) and length L = 100 m. The flow rate is Q = 0.0314 m³/s (31.4 L/s), which gives a flow velocity of v = 4.0 m/s. The pipe friction factor is f = 0.020. What is the friction head loss h_f in meters of water, and how much pump pressure ΔP is required solely to overcome this friction (g = 9.81 m/s²)?",
      options: [
        { id: "a", label: "A) Head loss h_f = 16.3 m; Pressure ΔP = 160 kPa (1.60 bar)", correct: true },
        { id: "b", label: "B) Head loss h_f = 3.2 m; Pressure ΔP = 31 kPa" },
        { id: "c", label: "C) Head loss h_f = 65.2 m; Pressure ΔP = 640 kPa" },
        { id: "d", label: "D) Head loss h_f = 8.1 m; Pressure ΔP = 80 kPa" }
      ],
      stepByStepSolution: [
        "Step 1: Write Down Given Parameters:",
        "  • Friction factor f = 0.020",
        "  • Pipe length L = 100 m",
        "  • Pipe diameter D = 0.10 m",
        "  • Flow velocity v = 4.0 m/s",
        "  • Gravity g = 9.81 m/s²",
        "",
        "Step 2: Apply the Darcy-Weisbach Equation for Head Loss:",
        "  • h_f = f · (L / D) · [ v² / (2 · g) ]",
        "  • Ratio (L / D) = 100 / 0.10 = 1,000",
        "  • Velocity head = v² / (2 · g) = (4.0)² / (2 · 9.81) = 16 / 19.62 = 0.8155 m",
        "  • h_f = 0.020 · 1,000 · 0.8155 m = 20 · 0.8155 = 16.31 meters of head!",
        "",
        "Step 3: Convert Head Loss to Pressure Drop ΔP:",
        "  • ΔP = ρ · g · h_f",
        "  • ΔP = 1,000 kg/m³ · 9.81 m/s² · 16.31 m",
        "  • ΔP = 160,000 Pascals = 160 kPa ≈ 1.6 bar.",
        "",
        "Step 4: Hydraulic Insight:",
        "  • If the pipe diameter is doubled to D = 0.20 m for the same flow Q, velocity drops by 4× (v = 1.0 m/s), and head loss drops by 2⁵ = 32× to just 0.51 m! Sizing pipe diameter generously saves thousands in electricity."
      ],
      pitfallTip: "Never underestimate minor losses! Elbows, check valves, and tees add equivalent length. A standard globe valve can have a loss coefficient K = 10, creating as much friction as 50 meters of straight pipe."
    },
    calculator: {
      type: "fluids_calc",
      title: "Pipe Friction & Pumping Power Calculator",
      fields: [
        { id: "calc_q", label: "Flow Rate Q (L/s)", default: 50 },
        { id: "calc_d", label: "Pipe Diameter D (mm)", default: 125 },
        { id: "calc_l", label: "Length L (m)", default: 200 },
        { id: "calc_dz", label: "Elevation Lift Δz (m)", default: 15 }
      ],
      compute: "(fields) => { const q = fields.calc_q * 1e-3; const d = fields.calc_d * 1e-3; const l = fields.calc_l; const dz = fields.calc_dz; const area = Math.PI * Math.pow(d/2, 2); const v = q / area; const f = 0.022; const g = 9.81; const hf = f * (l / d) * (v * v / (2 * g)); const htot = dz + hf; const rho = 1000; const p_hyd_kw = (rho * g * q * htot) / 1000; const p_motor_kw = p_hyd_kw / 0.75; return [ { label: 'Flow Velocity (v)', val: v.toFixed(2) + ' m/s' }, { label: 'Friction Head Loss (h_f)', val: hf.toFixed(2) + ' m' }, { label: 'Total Dynamic Head (TDH)', val: htot.toFixed(2) + ' m' }, { label: 'Net Hydraulic Power', val: p_hyd_kw.toFixed(2) + ' kW' }, { label: 'Required Motor Power (at 75% η)', val: p_motor_kw.toFixed(2) + ' kW' } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 7. MAGNETISM: Faraday's Law, Induction & Electric Motors
  // ─────────────────────────────────────────────────────────────
  {
    id: "mag-faraday",
    title: "Magnetism: Faraday's Induction & Motor Torque",
    discipline: "Electromagnetism",
    category: "magnetism",
    badge: "EM & Motors",
    icon: "all_inclusive",
    summary: "How changing magnetic fields generate electric current, why inductors kick back, and motor Lorentz force.",
    realWorldHook: "You press a button to shut off an electromagnetic relay or DC motor. The mechanical switch clicks open — and instantly a visible electric spark arcs across the switch contacts, pitting the copper and glitching nearby microcontrollers. Why? Faraday's and Lenz's laws! The collapsing magnetic field in the inductor creates an instantaneous reverse voltage spike of several hundred volts: V = -L · (di/dt). Knowing this, engineers place a 'flyback diode' across coils to safely recirculate and clamp the kickback.",
    physicsIntuition: "Magnetism and electricity are two faces of the same fundamental force. Faraday's Law states: whenever the magnetic flux Φ_B passing through a wire loop changes over time, an Electromotive Force (voltage EMF) is induced around the loop. Lenz's Law adds the minus sign: the induced current flows in whatever direction creates a secondary magnetic field that OPPOSES the original change (nature resists changing magnetic states).\n\nIn reverse, moving charges inside a magnetic field feel a Lorentz force: F = q(v × B) or F = I(L × B). In an electric motor, electric current running perpendicular to permanent magnets exerts continuous torque, transforming electrical energy into pure mechanical power.",
    notationDecoder: [
      { sym: "Φ_B", name: "Phi_B (Magnetic Flux)", meaning: "Total amount of magnetic field passing perpendicular through an area: Φ_B = ∫ B · dA (Webers, Wb)" },
      { sym: "B", name: "Magnetic Flux Density", meaning: "Strength of magnetic field in Teslas (T); earth's field is ~50 µT, neodymium magnet is ~1.2 T" },
      { sym: "EMF", name: "Electromotive Force", meaning: "The induced electrical voltage driving current around the circuit (Volts, V)" },
      { sym: "d/dt", name: "Time Derivative", meaning: "How fast the quantity is changing per second; faster motion = much higher induced voltage" }
    ],
    keyFormulas: [
      { label: "Faraday's Law of Induction", formula: "\\mathcal{E} = -N · \\frac{d\\Phi_B}{dt}", desc: "Induced EMF is proportional to number of turns N and rate of flux change" },
      { label: "Magnetic Flux", formula: "\\Phi_B = B · A · \\cos(\\theta)", desc: "Maximum flux occurs when magnetic field is perpendicular to the coil area" },
      { label: "Lorentz Force on a Conductor", formula: "\\mathbf{F} = I · (\\mathbf{L} \\times \\mathbf{B})", desc: "Motor force produced by current-carrying wire inside magnetic field" },
      { label: "Inductive Voltage Kickback", formula: "V = -L · \\frac{di}{dt}", desc: "Rapidly cutting off current creates enormous instantaneous voltages" }
    ],
    simType: "faraday_induction",
    controls: [
      { id: "mag_turns", label: "Coil Turns N", min: 10, max: 500, step: 10, val: 120, unit: "turns" },
      { id: "mag_bfield", label: "Magnet Strength B", min: 0.1, max: 2.0, step: 0.1, val: 0.8, unit: "T" },
      { id: "mag_speed", label: "Magnet Velocity v", min: 0.1, max: 5.0, step: 0.1, val: 1.5, unit: "m/s" },
      { id: "mag_coil_r", label: "Coil Radius r", min: 0.01, max: 0.15, step: 0.01, val: 0.05, unit: "m" }
    ],
    challenge: {
      type: "choice",
      question: "An automotive alternator rotor coil has N = 200 turns of copper wire and an effective cross-sectional area of A = 0.025 m². The rotor spins in a magnetic field of B = 0.60 Tesla. In 0.005 seconds (5 ms), the magnetic flux through the coil changes from maximum alignment (+B·A) to zero as it rotates 90°. What is the average magnitude of induced EMF voltage during this 5 ms interval?",
      options: [
        { id: "a", label: "A) 600 Volts", correct: true },
        { id: "b", label: "B) 15 Volts" },
        { id: "c", label: "C) 120 Volts" },
        { id: "d", label: "D) 3,000 Volts" }
      ],
      stepByStepSolution: [
        "Step 1: Calculate the Change in Magnetic Flux ΔΦ_B:",
        "  • Initial flux Φ_initial = B · A = 0.60 T · 0.025 m² = 0.015 Webers (Wb)",
        "  • Final flux at 90° rotation Φ_final = 0 Wb",
        "  • Change in flux: ΔΦ_B = |0 - 0.015| = 0.015 Wb.",
        "",
        "Step 2: Apply Faraday's Law for N Turns:",
        "  • Average EMF = N · (ΔΦ_B / Δt)",
        "  • Time interval Δt = 0.005 seconds",
        "",
        "Step 3: Calculate the Voltage:",
        "  • Rate of flux change: ΔΦ_B / Δt = 0.015 Wb / 0.005 s = 3.0 Wb/s (Volts per turn)",
        "  • Total induced EMF = 200 turns · 3.0 V/turn = 600 Volts!",
        "",
        "Step 4: Engineering Context:",
        "  • This shows why spinning coils generate high AC voltages so readily, which car alternators then rectify to 14.4V DC using 6 heavy-duty diodes."
      ],
      pitfallTip: "Never disconnect a running alternator or large DC motor from its battery load while operating! The sudden current interruption (di/dt) generates an inductive load-dump voltage spike of over 80V that can instantly kill every electronic control unit (ECU) in a vehicle."
    },
    calculator: {
      type: "faraday_calc",
      title: "Induction EMF & Motor Torque Calculator",
      fields: [
        { id: "calc_n", label: "Number of Turns N", default: 150 },
        { id: "calc_b", label: "Magnetic Field B (T)", default: 0.75 },
        { id: "calc_area", label: "Coil Area A (cm²)", default: 40 },
        { id: "calc_dt", label: "Flux Change Time Δt (ms)", default: 8 }
      ],
      compute: "(fields) => { const n = fields.calc_n; const b = fields.calc_b; const a = fields.calc_area * 1e-4; const dt = fields.calc_dt * 1e-3; const flux = b * a; const emf = n * (flux / dt); return [ { label: 'Peak Magnetic Flux (Φ_B)', val: (flux * 1000).toFixed(3) + ' mWb' }, { label: 'Induced EMF Voltage', val: emf.toFixed(2) + ' V' }, { label: 'Induced Volts per Turn', val: (emf / n).toFixed(3) + ' V/turn' } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 8. ELECTROMAGNETISM: Maxwell's Equations & EM Waves
  // ─────────────────────────────────────────────────────────────
  {
    id: "mag-maxwell",
    title: "Maxwell's Equations & Electromagnetic Waves",
    discipline: "Electromagnetism",
    category: "magnetism",
    badge: "Maxwell's Four",
    icon: "waves",
    summary: "The 4 supreme equations of electrodynamics demystified, and how light propagates through vacuum.",
    realWorldHook: "In the 1860s, James Clerk Maxwell noticed a fatal mathematical flaw in Ampère's Law: if you apply it to a charging capacitor, Ampère's law gave contradictory results depending on which surface you drew! Maxwell added a revolutionary term: the 'Displacement Current' (a changing electric field produces a magnetic field). When Maxwell combined this with Faraday's law, a staggering revelation emerged: a changing E-field creates a B-field, which creates an E-field, self-propagating through empty space at a speed of c = 1/√(ε_0 · µ_0) = 300,000 km/s. Light was an electromagnetic wave!",
    physicsIntuition: "Maxwell's four equations govern all optics, radio, Wi-Fi, radar, electric power grids, and motors:\n1. Gauss's Law for Electricity: ∇ · E = ρ / ε_0. Electric charges are sources and sinks of electric field lines (divergence).\n2. Gauss's Law for Magnetism: ∇ · B = 0. Magnetic field lines never start or stop; they always form closed loops because there are no magnetic monopoles!\n3. Faraday's Law: ∇ × E = -∂B/∂t. A curling, looping electric field is generated by a magnetic field changing over time.\n4. Ampère-Maxwell Law: ∇ × B = µ_0 · J + µ_0 · ε_0 · ∂E/∂t. Magnetic fields curl around flowing electric currents J AND around changing electric fields ∂E/∂t.",
    notationDecoder: [
      { sym: "∇ · (div)", name: "Divergence", meaning: "Measures whether field lines are being created (>0 source) or swallowed (<0 sink) at a point" },
      { sym: "∇ × (curl)", name: "Curl", meaning: "Measures the microscopic swirling or circulation density of a vector field" },
      { sym: "∂/∂t", name: "Partial Time Derivative", meaning: "Rate of change over time at one fixed coordinate in space" },
      { sym: "ε_0", name: "Epsilon Naught", meaning: "Electric permittivity of vacuum (8.854 × 10⁻¹² F/m); how easily empty space polarizes" },
      { sym: "μ_0", name: "Mu Naught", meaning: "Magnetic permeability of vacuum (4π × 10⁻⁷ H/m); how easily empty space sustains magnetic fields" }
    ],
    keyFormulas: [
      { label: "Gauss's Electric Law", formula: "\\nabla \\cdot \\mathbf{E} = \\frac{\\rho}{\\varepsilon_0}", desc: "Electric field diverges out of positive charges and converges into negative charges" },
      { label: "Gauss's Magnetic Law", formula: "\\nabla \\cdot \\mathbf{B} = 0", desc: "No magnetic charges exist; magnetic lines never have isolated ends" },
      { label: "Faraday's Law of Induction", formula: "\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t}", desc: "Changing magnetic field causes electric field to curl in circles" },
      { label: "Ampère-Maxwell Law", formula: "\\nabla \\times \\mathbf{B} = \\mu_0 \\mathbf{J} + \\mu_0 \\varepsilon_0 \\frac{\\partial \\mathbf{E}}{\\partial t}", desc: "Currents and changing electric fields cause magnetic field to curl" },
      { label: "Speed of Light in Vacuum", formula: "c = \\frac{1}{\\sqrt{\\mu_0 · \\varepsilon_0}} \\approx 2.998 \\times 10^8 \\text{ m/s}", desc: "Wave propagation speed derived directly from the fundamental vacuum constants!" }
    ],
    simType: "maxwell_wave",
    controls: [
      { id: "em_freq", label: "Wave Frequency f", min: 0.5, max: 4.0, step: 0.1, val: 1.5, unit: "GHz" },
      { id: "em_amp", label: "E-Field Amplitude E_0", min: 10, max: 100, step: 5, val: 50, unit: "V/m" },
      { id: "em_phase", label: "Phase Shift", min: 0, max: 360, step: 15, val: 0, unit: "°" },
      { id: "em_medium", label: "Medium", min: 1.0, max: 4.0, step: 0.1, val: 1.0, unit: "n (index)" }
    ],
    challenge: {
      type: "choice",
      question: "A high-power 5G cell tower transmits an electromagnetic wave in free space. The peak electric field measured by an antenna is E_0 = 75.4 V/m. Using Maxwell's relationship between electric and magnetic fields in an EM wave (E_0 / B_0 = c, or Poynting vector S = E × B / µ_0), what is the peak magnetic field B_0 in microteslas (µT), and what is the wave's peak power density S in Watts per square meter (W/m²)? (Vacuum impedance η_0 = √(µ_0 / ε_0) ≈ 377 Ω).",
      options: [
        { id: "a", label: "A) B_0 = 0.251 µT; Power Density S = 15.07 W/m²", correct: true },
        { id: "b", label: "B) B_0 = 25.1 µT; Power Density S = 150 W/m²" },
        { id: "c", label: "C) B_0 = 1.0 µT; Power Density S = 377 W/m²" },
        { id: "d", label: "D) B_0 = 0.05 µT; Power Density S = 0.5 W/m²" }
      ],
      stepByStepSolution: [
        "Step 1: Calculate Peak Magnetic Field B_0:",
        "  • Relationship in transverse electromagnetic (TEM) waves: E_0 / B_0 = c",
        "  • B_0 = E_0 / c = (75.4 V/m) / (3.0 × 10⁸ m/s)",
        "  • B_0 = 2.513 × 10⁻⁷ Tesla = 0.2513 µT.",
        "",
        "Step 2: Calculate Peak Poynting Vector (EM Power Flow):",
        "  • Peak power density S_peak = E_0² / η_0",
        "  • Free space wave impedance η_0 = √(µ_0 / ε_0) ≈ 376.73 Ω ≈ 377 Ω",
        "  • S_peak = (75.4)² / 377 = 5,685.16 / 377 = 15.08 W/m².",
        "",
        "Step 3: Calculate Time-Averaged Power Density S_avg:",
        "  • S_avg = 0.5 · S_peak = 0.5 · 15.08 = 7.54 W/m².",
        "",
        "Step 4: Physical Meaning:",
        "  • Every square meter of antenna aperture perpendicular to the beam intercepts 7.54 Joules of electromagnetic energy every second."
      ],
      pitfallTip: "Notice how tiny the magnetic field B (0.25 µT) appears compared to E (75 V/m). That is because 1 Tesla is a gigantic unit of magnetism compared to 1 Volt/meter. In relativistic spacetime, E and B are unified components of the antisymmetric electromagnetic field tensor F^{µν}."
    },
    calculator: {
      type: "maxwell_calc",
      title: "EM Wave & Poynting Vector Calculator",
      fields: [
        { id: "calc_efield", label: "Peak E-Field (V/m)", default: 50 },
        { id: "calc_freq_mhz", label: "Frequency (MHz)", default: 2400 }
      ],
      compute: "(fields) => { const e = fields.calc_efield; const f = fields.calc_freq_mhz * 1e6; const c = 2.99792e8; const eta0 = 376.73; const b = e / c; const lambda = c / f; const speak = (e * e) / eta0; const savg = 0.5 * speak; return [ { label: 'Wavelength (λ)', val: (lambda * 100).toFixed(2) + ' cm' }, { label: 'Peak Magnetic Field (B_0)', val: (b * 1e6).toFixed(3) + ' µT' }, { label: 'Peak Poynting Vector (S_peak)', val: speak.toFixed(2) + ' W/m²' }, { label: 'Average Power Density (S_avg)', val: savg.toFixed(2) + ' W/m²' } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 9. WAVES & OPTICS: Sound Acoustics, dB SPL & Snell's Fiber Optics
  // ─────────────────────────────────────────────────────────────
  {
    id: "waves-sound-light",
    title: "Waves & Optics: Sound Acoustics (dB) & Fiber Optics",
    discipline: "Acoustics & Optics",
    category: "waves_light",
    badge: "Wave Physics",
    icon: "graphic_eq",
    summary: "Sound decibel calculations, standing waves, Snell's law, and total internal reflection.",
    realWorldHook: "Modern high-speed internet transmits terabits of data per second through glass strands thinner than a human hair across oceans. Why doesn't light leak out when the fiber optic cable bends? Total Internal Reflection! When light traveling in glass hits the boundary with air or cladding at an angle steeper than the 'critical angle', 100.00% of the light reflects back inside — zero refraction occurs. Understanding wave refraction and acoustic decibels is crucial for telecommunications and noise control.",
    physicsIntuition: "All waves satisfy the universal wave relation: v = f · λ (Speed = Frequency × Wavelength). In sound, longitudinal pressure oscillations compress and expand the medium. Because the human ear responds logarithmically to sound pressure across 6 orders of magnitude, engineers measure sound in Decibels: SPL = 20 · log₁₀(P / P_0), where P_0 = 20 µPa is the threshold of human hearing. Every +6 dB doubles the sound pressure, and +10 dB feels twice as loud to human ears.\n\nIn optics, light slows down when entering a denser medium (v = c / n). By Fermat's principle of least time, the ray bends towards the normal according to Snell's Law: n_1 · sin(θ_1) = n_2 · sin(θ_2). Beyond the critical angle θ_c = arcsin(n_2 / n_1), light cannot escape!",
    notationDecoder: [
      { sym: "dB SPL", name: "Decibels Sound Pressure Level", meaning: "Logarithmic scale of sound pressure relative to 20 micropascals (0 dB = silence, 130 dB = pain)" },
      { sym: "n", name: "Refractive Index", meaning: "Ratio of speed of light in vacuum to speed in material: n = c / v (Air ≈ 1.0003, Water = 1.33, Glass ≈ 1.50)" },
      { sym: "θ_c", name: "Critical Angle", meaning: "The angle of incidence where refracted ray bends exactly to 90°; beyond this, 100% total internal reflection occurs" },
      { sym: "λ", name: "Lambda", meaning: "Wavelength (distance between consecutive crests in meters)" }
    ],
    keyFormulas: [
      { label: "Universal Wave Equation", formula: "v = f · \\lambda", desc: "Wave speed equals frequency multiplied by wavelength" },
      { label: "Sound Pressure Level (dB)", formula: "\\text{SPL} = 20 · \\log_{10}\\left(\\frac{P}{P_0}\\right)", desc: "P_0 = 20 \\times 10^{-6} \\text{ Pa (threshold of hearing)}" },
      { label: "Snell's Law of Refraction", formula: "n_1 · \\sin(\\theta_1) = n_2 · \\sin(\\theta_2)", desc: "Relates angles and refractive indices across an interface" },
      { label: "Critical Angle for Total Internal Reflection", formula: "\\theta_c = \\arcsin\\left(\\frac{n_2}{n_1}\\right)", desc: "Valid only when moving from denser (n_1) to rarer (n_2) medium" }
    ],
    simType: "sound_optics",
    controls: [
      { id: "opt_n1", label: "Core Index n_1", min: 1.3, max: 2.0, step: 0.01, val: 1.52, unit: "(glass)" },
      { id: "opt_n2", label: "Cladding Index n_2", min: 1.0, max: 1.5, step: 0.01, val: 1.38, unit: "(medium)" },
      { id: "opt_angle", label: "Incident Angle θ_1", min: 0, max: 85, step: 1, val: 70, unit: "°" },
      { id: "snd_spl", label: "Source Sound SPL", min: 40, max: 130, step: 2, val: 85, unit: "dB" }
    ],
    challenge: {
      type: "choice",
      question: "An industrial factory floor has a CNC milling machine generating a sound level of 80 dB at the operator station. The plant manager adds a second identical CNC machine right next to it, also producing 80 dB. What is the combined sound pressure level heard by the operator (assuming uncorrelated noise)?",
      options: [
        { id: "a", label: "A) 83 dB (Adding identical uncorrelated noise sources adds +3 dB)", correct: true },
        { id: "b", label: "B) 160 dB (Doubles)" },
        { id: "c", label: "C) 86 dB" },
        { id: "d", label: "D) 90 dB" }
      ],
      stepByStepSolution: [
        "Step 1: Understand Decibel Logarithmic Addition:",
        "  • You CANNOT simply add decibels algebraically (80 + 80 ≠ 160 dB)! 160 dB would instantly rupture eardrums and cause permanent deafness.",
        "  • Uncorrelated acoustic sound powers add linearly: W_total = W_1 + W_2.",
        "",
        "Step 2: Express Combined Sound in Terms of Power:",
        "  • Two equal sources: W_total = 2 · W_1",
        "  • Combined level L_total = 10 · log₁₀(W_total / W_0)",
        "  • L_total = 10 · log₁₀(2 · W_1 / W_0) = 10 · log₁₀(2) + 10 · log₁₀(W_1 / W_0)",
        "",
        "Step 3: Calculate the +3 dB Increase:",
        "  • 10 · log₁₀(2) = 10 · 0.30103 = +3.01 dB.",
        "  • L_total = 80 dB + 3 dB = 83 dB.",
        "",
        "Step 4: Real-World Implication:",
        "  • To increase perceived loudness by 2× (requires +10 dB), you would need TEN identical machines running simultaneously (80 dB + 10·log₁₀(10) = 90 dB)."
      ],
      pitfallTip: "Never assume doubling machines doubles the decibels! A 3 dB change is barely noticeable to untrained ears in a noisy room, but it represents a 100% increase in raw acoustic energy entering the ear canal."
    },
    calculator: {
      type: "waves_calc",
      title: "Acoustic Decibel & Fiber Critical Angle Sizer",
      fields: [
        { id: "calc_db1", label: "Source 1 SPL (dB)", default: 85 },
        { id: "calc_db2", label: "Source 2 SPL (dB)", default: 85 },
        { id: "calc_ncore", label: "Fiber Core n_1", default: 1.48 },
        { id: "calc_nclad", label: "Fiber Cladding n_2", default: 1.45 }
      ],
      compute: "(fields) => { const db1 = fields.calc_db1; const db2 = fields.calc_db2; const n1 = fields.calc_ncore; const n2 = fields.calc_nclad; const p1 = Math.pow(10, db1 / 10); const p2 = Math.pow(10, db2 / 10); const total_db = 10 * Math.log10(p1 + p2); const crit_rad = Math.asin(n2 / n1); const crit_deg = crit_rad * 180 / Math.PI; const na = Math.sqrt(n1*n1 - n2*n2); return [ { label: 'Combined SPL', val: total_db.toFixed(1) + ' dB' }, { label: 'Critical Angle (θ_c)', val: crit_deg.toFixed(2) + '°' }, { label: 'Numerical Aperture (NA)', val: na.toFixed(3) }, { label: 'Max Acceptance Half-Angle', val: (Math.asin(na) * 180 / Math.PI).toFixed(1) + '°' } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 10. QUANTUM THEORY: Photons, de Broglie & Flash Memory Tunneling
  // ─────────────────────────────────────────────────────────────
  {
    id: "quantum-tunneling",
    title: "Quantum Theory: Photons & Flash Memory Tunneling",
    discipline: "Quantum & Modern Physics",
    category: "quantum_particles",
    badge: "Nanotechnology",
    icon: "science",
    summary: "How quantum tunneling stores data in your phone's SSD, and the photoelectric effect.",
    realWorldHook: "Every time you save a photo to your smartphone's flash memory or NVMe solid-state drive (SSD), you are directly exploiting Quantum Mechanical Tunneling. Flash memory uses 'floating gate' transistors surrounded by a 10-nanometer thick insulating oxide barrier. Classically, electrons do not have enough kinetic energy to leap over this insulator barrier. But because electrons behave as quantum wavepackets, their wavefunctions penetrate right through the forbidden barrier! Engineers tune Fowler-Nordheim tunneling voltages to inject electrons into the gate, trapping bit 0 or bit 1.",
    physicsIntuition: "At macroscopic scales, particles hit walls and bounce back. At nanoscale dimensions, particles exhibit wave-particle duality: an electron with momentum p has a de Broglie wavelength λ = h / p. The particle's position is governed by Schrödinger's wavefunction Ψ(x). When the wavefunction hits a thin potential energy barrier higher than the electron's kinetic energy, the wave does not stop abruptly — it decays exponentially inside the barrier (e^{-2αx}). If the barrier is thin enough (a few nanometers), the tail of the wavefunction emerges on the other side with non-zero probability! The electron 'teleports' through without ever climbing over.",
    notationDecoder: [
      { sym: "h", name: "Planck's Constant", meaning: "Fundamental quantum of action: h ≈ 6.626 × 10⁻³⁴ J·s; ħ = h / 2π" },
      { sym: "Ψ", name: "Psi (Wavefunction)", meaning: "Complex probability amplitude; |Ψ|² is the probability density of finding the particle at that location" },
      { sym: "T", name: "Transmission Probability", meaning: "Probability that an electron tunnels across a barrier: T ≈ e^{-2αa}" },
      { sym: "eV", name: "Electron-Volt", meaning: "Energy gained by one electron accelerating across 1 Volt: 1 eV = 1.602 × 10⁻¹⁹ Joules" }
    ],
    keyFormulas: [
      { label: "Planck-Einstein Photon Energy", formula: "E = h · f = \\frac{h · c}{\\lambda}", desc: "Light is quantized into discrete packets (photons)" },
      { label: "de Broglie Wavelength", formula: "\\lambda = \\frac{h}{p} = \\frac{h}{m · v}", desc: "Matter waves: faster/heavier objects have tinier wavelengths" },
      { label: "Quantum Tunneling Probability", formula: "T \\approx \\exp\\left(-2 · a · \\sqrt{\\frac{2m(V_0 - E)}{\\hbar^2}}\\right)", desc: "Exponential decay: widening barrier thickness 'a' crushes tunneling probability" },
      { label: "Photoelectric Maximum KE", formula: "K_{max} = h · f - \\Phi", desc: "Kinetic energy of ejected electron equals photon energy minus material work function Φ" }
    ],
    simType: "quantum_barrier",
    controls: [
      { id: "q_barrier_width", label: "Barrier Thickness a", min: 0.5, max: 5.0, step: 0.1, val: 1.8, unit: "nm" },
      { id: "q_barrier_height", label: "Barrier Height V_0", min: 2.0, max: 10.0, step: 0.2, val: 5.0, unit: "eV" },
      { id: "q_particle_energy", label: "Electron Energy E", min: 0.5, max: 4.5, step: 0.1, val: 3.5, unit: "eV" },
      { id: "q_wave_freq", label: "Wavepacket Speed", min: 1, max: 5, step: 1, val: 2, unit: "×" }
    ],
    challenge: {
      type: "choice",
      question: "In a transmission electron microscope (TEM), electrons are accelerated through an electrical potential difference of V = 100,000 Volts (100 kV), giving each electron a kinetic energy of 100 keV. Why does an electron microscope achieve atomic-scale resolution (~0.0037 nm = 3.7 picometers) whereas optical light microscopes are fundamentally limited to ~250 nm?",
      options: [
        { id: "a", label: "A) Because de Broglie wavelength λ = h/p at 100 keV is thousands of times smaller than visible light wavelengths", correct: true },
        { id: "b", label: "B) Because electrons are larger in physical size than photons" },
        { id: "c", label: "C) Because electrons have positive charge" },
        { id: "d", label: "D) Because electron microscopes use higher laser power" }
      ],
      stepByStepSolution: [
        "Step 1: Calculate the Wavelength of Visible Light vs Electrons:",
        "  • Visible optical light has wavelengths λ_light ≈ 400 nm to 700 nm.",
        "  • The Abbe diffraction limit dictates the finest resolvable detail is d_min ≈ λ / (2 · NA) ≈ 200–250 nm.",
        "",
        "Step 2: Calculate Momentum of a 100 keV Electron (Non-Relativistic Check):",
        "  • KE = 100 keV = 1.602 × 10⁻¹⁴ Joules.",
        "  • p = √(2 · m_e · KE) = √(2 · 9.109 × 10⁻³¹ kg · 1.602 × 10⁻¹⁴ J)",
        "  • p = √(2.919 × 10⁻⁴⁴) = 1.708 × 10⁻²² kg·m/s.",
        "",
        "Step 3: Calculate de Broglie Wavelength:",
        "  • λ = h / p = (6.626 × 10⁻³⁴ J·s) / (1.708 × 10⁻²² kg·m/s)",
        "  • λ ≈ 3.88 × 10⁻¹² m = 0.00388 nm = 3.88 picometers! (Relativistic correction yields 3.70 pm).",
        "",
        "Step 4: Resolution Triumph:",
        "  • 3.7 picometers is roughly 100,000 times smaller than the wavelength of green light! This is why electron microscopes can clearly resolve individual atoms in a silicon crystal lattice."
      ],
      pitfallTip: "Never treat quantum particles as tiny billiard balls. At nanometer scales, treating an electron as a point particle without wave interference causes total design failure in sub-7nm semiconductor fabrication."
    },
    calculator: {
      type: "quantum_calc",
      title: "de Broglie & Tunneling Sizer",
      fields: [
        { id: "calc_ke_ev", label: "Electron Energy E (eV)", default: 3.2 },
        { id: "calc_v0_ev", label: "Barrier Height V_0 (eV)", default: 4.5 },
        { id: "calc_width_nm", label: "Barrier Width (nm)", default: 1.2 }
      ],
      compute: "(fields) => { const e_ev = fields.calc_ke_ev; const v0_ev = fields.calc_v0_ev; const a_nm = fields.calc_width_nm; const delta_e = v0_ev - e_ev; if (delta_e <= 0) return [{ label: 'Error', val: 'Energy E must be less than V_0 for tunneling' }]; const m = 9.109e-31; const hbar = 1.05457e-34; const q = 1.602e-19; const delta_j = delta_e * q; const alpha = Math.sqrt(2 * m * delta_j) / hbar; const a = a_nm * 1e-9; const prob = Math.exp(-2 * alpha * a); const lambda = (6.626e-34 / Math.sqrt(2 * m * e_ev * q)) * 1e9; return [ { label: 'de Broglie Wavelength (λ)', val: lambda.toFixed(3) + ' nm' }, { label: 'Wave Decay Parameter (α)', val: (alpha * 1e-9).toFixed(2) + ' nm⁻¹' }, { label: 'Tunneling Transmission Prob (T)', val: prob.toExponential(3) }, { label: 'Tunneling Percentage', val: (prob * 100).toPrecision(3) + ' %' } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 11. MECHANISMS: Four-Bar Linkage Kinematics & Grashof
  // ─────────────────────────────────────────────────────────────
  {
    id: "mech-fourbar",
    title: "Mechanisms: Four-Bar Linkages & Grashof Kinematics",
    discipline: "Mechanisms & Machines",
    category: "mechanisms",
    badge: "Linkages",
    icon: "settings_input_component",
    summary: "Grübler's degrees of freedom, Grashof condition, crank-rockers, and coupler curves.",
    realWorldHook: "Look at your car's windshield wipers, an excavator's digging bucket, or an aircraft's landing gear retraction mechanism. None of them use complex computers to guide their exact curved path; they use simple, bulletproof 4-Bar Linkages! Four rigid metal bars pinned together can convert pure continuous motor rotation into back-and-forth wiping arcs, straight-line walking motion, or high-force toggles. But if your bar lengths violate the Grashof criterion, the motor will lock up solid and burn out!",
    physicsIntuition: "A mechanism transforms motion and force. Before designing, you must determine its Degrees of Freedom (Mobility M) using Grübler's formula: M = 3(N - 1) - 2·j_1 - j_2. A standard 4-bar has N = 4 links and j_1 = 4 pin joints, yielding M = 3(3) - 2(4) = 1 DOF (one motor completely determines every link's position).\n\nGrashof's Theorem determines if any link can rotate a full 360° without locking up. Let s = shortest link, l = longest link, and p, q = intermediate links:\n• If s + l ≤ p + q (Grashof Class I): At least one link can rotate fully. Pinning the shortest link gives a Double-Crank; pinning the link next to 's' gives a Crank-Rocker (wiper blade motion).\n• If s + l > p + q (Grashof Class II / Non-Grashof): All links can only rock back and forth (Triple-Rocker).",
    notationDecoder: [
      { sym: "M", name: "Mobility (Degrees of Freedom)", meaning: "Number of independent inputs required to completely define the mechanism state (M = 1 for single motor)" },
      { sym: "N", name: "Number of Links", meaning: "Count of rigid bodies in mechanism, including the stationary ground link (N = 4 in four-bar)" },
      { sym: "j_1", name: "1-DOF Joints (Lower Pairs)", meaning: "Revolute (pin) joints or prismatic (sliding) joints that remove 2 degrees of freedom each" },
      { sym: "s, l, p, q", name: "Link Lengths", meaning: "s = shortest, l = longest, p & q = intermediate link lengths for Grashof's inequality test" }
    ],
    keyFormulas: [
      { label: "Grübler-Kutzbach Mobility Formula (2D)", formula: "M = 3 · (N - 1) - 2 · j_1 - j_2", desc: "Calculates total system degrees of freedom for planar mechanisms" },
      { label: "Grashof Inequality Condition", formula: "s + l \\le p + q", desc: "Shortest plus longest must be less than or equal to sum of other two for full rotation" },
      { label: "Mechanical Advantage", formula: "MA = \\frac{F_{out}}{F_{in}} = \\frac{\\tau_{out} · \\omega_{in}}{\\tau_{in} · \\omega_{out}}", desc: "Ratio of output force to input force; peaks near toggle singularity" }
    ],
    simType: "fourbar_linkage",
    controls: [
      { id: "fb_crank_a", label: "Crank Length a (s)", min: 20, max: 80, step: 1, val: 40, unit: "mm" },
      { id: "fb_coupler_b", label: "Coupler Length b (p)", min: 60, max: 200, step: 2, val: 120, unit: "mm" },
      { id: "fb_rocker_c", label: "Rocker Length c (q)", min: 50, max: 180, step: 2, val: 90, unit: "mm" },
      { id: "fb_ground_d", label: "Ground Base d (l)", min: 80, max: 220, step: 2, val: 140, unit: "mm" }
    ],
    challenge: {
      type: "choice",
      question: "You are designing an automated windshield wiper mechanism. You have an electric gearmotor that rotates continuously at 60 RPM. The mechanism has four links with lengths: Ground d = 150 mm, Link A = 40 mm, Link B = 130 mm, Link C = 100 mm. Will this mechanism allow the motor to spin continuously (Crank-Rocker), or will it jam?",
      options: [
        { id: "a", label: "A) It satisfies Grashof (40 + 150 = 190 ≤ 130 + 100 = 230). With Link A (40 mm) driven by the motor, it functions smoothly as a Crank-Rocker!", correct: true },
        { id: "b", label: "B) It jams because 150 > 130" },
        { id: "c", label: "C) It is a double-crank so both sides spin 360°" },
        { id: "d", label: "D) Mobility M = 0 so it is a rigid static truss" }
      ],
      stepByStepSolution: [
        "Step 1: Identify the Link Lengths and Order Them:",
        "  • Link lengths: 40 mm, 100 mm, 130 mm, 150 mm",
        "  • Shortest link s = 40 mm (Link A)",
        "  • Longest link l = 150 mm (Ground d)",
        "  • Intermediate links p = 100 mm (Link C), q = 130 mm (Link B)",
        "",
        "Step 2: Test Grashof's Inequality:",
        "  • Left side: s + l = 40 + 150 = 190 mm",
        "  • Right side: p + q = 100 + 130 = 230 mm",
        "  • Is 190 ≤ 230? YES! This is a Grashof Class I mechanism.",
        "",
        "Step 3: Determine Mechanism Inversion Type:",
        "  • The ground link is adjacent to the shortest link 's'.",
        "  • The shortest link 's' is driven by the rotary motor.",
        "  • Therefore, 's' makes full 360° revolutions while opposite link C rocks back and forth across an arc: a classic Crank-Rocker!",
        "",
        "Step 4: Check Mobility (DOF):",
        "  • M = 3(4 - 1) - 2(4) = 9 - 8 = 1 DOF. Exactly one motor controls the entire motion."
      ],
      pitfallTip: "Watch out for transmission angle! If the angle between coupler B and rocker C drops below 40° or exceeds 140°, mechanical efficiency plummets, pin friction causes binding, and pins can sheer."
    },
    calculator: {
      type: "fourbar_calc",
      title: "Grashof Criterion & Mobility Tester",
      fields: [
        { id: "calc_s", label: "Shortest Link s (mm)", default: 35 },
        { id: "calc_l", label: "Longest Link l (mm)", default: 130 },
        { id: "calc_p", label: "Link p (mm)", default: 90 },
        { id: "calc_q", label: "Link q (mm)", default: 110 }
      ],
      compute: "(fields) => { const s = fields.calc_s; const l = fields.calc_l; const p = fields.calc_p; const q = fields.calc_q; const sum_sl = s + l; const sum_pq = p + q; const diff = sum_pq - sum_sl; const is_grashof = sum_sl <= sum_pq; const type = is_grashof ? (diff === 0 ? 'Change-Point (Bistable)' : 'Grashof Class I (Continuous Rotation Allowed)') : 'Non-Grashof (Triple-Rocker, Jams if Full 360° Driven)'; return [ { label: 'Sum (s + l)', val: sum_sl + ' mm' }, { label: 'Sum (p + q)', val: sum_pq + ' mm' }, { label: 'Grashof Condition Status', val: is_grashof ? 'SATISFIED (s+l <= p+q)' : 'VIOLATED (s+l > p+q)' }, { label: 'Kinematic Behavior', val: type } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 12. MECHANISMS: Slider-Crank & Planetary Epicyclic Gears
  // ─────────────────────────────────────────────────────────────
  {
    id: "mech-slider-planetary",
    title: "Mechanisms: Slider-Crank & Planetary Gearboxes",
    discipline: "Mechanisms & Machines",
    category: "mechanisms",
    badge: "Power Transmissions",
    icon: "tune",
    summary: "Engine piston kinematics, stroke velocity spikes, and epicyclic planetary speed ratios.",
    realWorldHook: "Why does the Toyota Prius hybrid and every automatic transmission use a Planetary (Epicyclic) Gearbox instead of conventional parallel gears? A planetary set can achieve enormous gear reductions in a tiny coaxial footprint, distribute heavy load across 3 or 4 planet gears simultaneously, and switch between high torque, overdrive, neutral, and reverse simply by engaging a band brake on one member without ever disengaging gear teeth! Calculating the Willis planetary speed equation is essential gearhead engineering.",
    physicsIntuition: "A Slider-Crank mechanism converts rotation into linear reciprocating motion (car engine pistons, pneumatic air compressors). As the crank pin rotates with radius r and connecting rod length L, the piston position is non-linear: x(θ) ≈ r · (1 - cos θ) + (r² / 4L) · (1 - cos 2θ). The second harmonic term (cos 2θ) creates secondary piston acceleration imbalance, which is why inline-4 engines require balance shafts!\n\nA Planetary Gear Set consists of 4 parts: Sun gear (s), Planet gears (p), Carrier arm (c), and outer Ring / Annulus gear (r). With carrier held fixed, sun and ring rotate in opposite directions with ratio N_r / N_s. With the ring gear held stationary and the sun driven, the carrier produces a massive speed reduction and torque multiplication: Ratio = 1 + N_r / N_s.",
    notationDecoder: [
      { sym: "N_s, N_r", name: "Tooth Counts", meaning: "Number of teeth on Sun gear (N_s) and outer Ring gear (N_r). Constraint: N_r = N_s + 2 · N_p" },
      { sym: "ω_c, ω_s, ω_r", name: "Angular Velocities", meaning: "Rotational speeds (RPM or rad/s) of Carrier, Sun, and Ring gear" },
      { sym: "r", name: "Crank Radius", meaning: "Distance from crankshaft centerline to crank pin; total piston stroke S = 2 · r" },
      { sym: "λ = r/L", name: "Connecting Rod Ratio", meaning: "Ratio of crank radius to connecting rod length (typically 0.25 to 0.35 in engines)" }
    ],
    keyFormulas: [
      { label: "Planetary Willis Equation", formula: "\\frac{\\omega_s - \\omega_c}{\\omega_r - \\omega_c} = -\\frac{N_r}{N_s}", desc: "Governing kinematic relation for all planetary operating modes" },
      { label: "Reduction Ratio (Ring Fixed)", formula: "\\text{Ratio} = \\frac{\\omega_{in}}{\\omega_{out}} = \\frac{\\omega_s}{\\omega_c} = 1 + \\frac{N_r}{N_s}", desc: "Huge torque increase with coaxial input/output shafts" },
      { label: "Piston Stroke", formula: "S = 2 · r", desc: "Distance between Top Dead Center (TDC) and Bottom Dead Center (BDC)" },
      { label: "Piston Acceleration", formula: "a(\\theta) \\approx r · \\omega^2 · \\left(\\cos \\theta + \\frac{r}{L} · \\cos 2\\theta\\right)", desc: "Primary and secondary acceleration forces acting on connecting rod" }
    ],
    simType: "planetary_slider",
    controls: [
      { id: "pl_sun_teeth", label: "Sun Teeth N_s", min: 12, max: 40, step: 2, val: 24, unit: "teeth" },
      { id: "pl_ring_teeth", label: "Ring Teeth N_r", min: 48, max: 120, step: 4, val: 72, unit: "teeth" },
      { id: "pl_crank_r", label: "Piston Crank Radius r", min: 20, max: 80, step: 2, val: 45, unit: "mm" },
      { id: "pl_rod_l", label: "Rod Length L", min: 90, max: 250, step: 5, val: 140, unit: "mm" }
    ],
    challenge: {
      type: "choice",
      question: "An electric vehicle reduction gearbox uses a planetary set. The electric motor directly drives the central Sun gear at 6,000 RPM. The outer Ring gear is bolted solidly to the chassis (ω_r = 0). The wheels are driven by the Planet Carrier (ω_c). The Sun gear has N_s = 20 teeth and the Ring gear has N_r = 80 teeth. What is the output rotational speed of the wheels?",
      options: [
        { id: "a", label: "A) 1,200 RPM (Speed reduction ratio 5:1)", correct: true },
        { id: "b", label: "B) 1,500 RPM (Ratio 4:1)" },
        { id: "c", label: "C) 750 RPM (Ratio 8:1)" },
        { id: "d", label: "D) 24,000 RPM (Overdrive)" }
      ],
      stepByStepSolution: [
        "Step 1: Identify Operating Mode and Fixed Component:",
        "  • Ring gear is held stationary: ω_r = 0 RPM",
        "  • Input is Sun gear: ω_s = 6,000 RPM",
        "  • Output is Carrier: ω_c = ?",
        "  • Sun teeth N_s = 20, Ring teeth N_r = 80.",
        "",
        "Step 2: Apply the Willis Planetary Ratio Equation:",
        "  • (ω_s - ω_c) / (ω_r - ω_c) = - N_r / N_s",
        "  • Substitute ω_r = 0: (ω_s - ω_c) / (0 - ω_c) = - N_r / N_s",
        "  • (ω_s - ω_c) / (-ω_c) = - (80 / 20) = - 4",
        "",
        "Step 3: Solve for Carrier Speed ω_c:",
        "  • Multiply both sides by -ω_c: ω_s - ω_c = 4 · ω_c",
        "  • Add ω_c to both sides: ω_s = 5 · ω_c",
        "  • Output speed ω_c = ω_s / 5 = 6,000 / 5 = 1,200 RPM!",
        "",
        "Step 4: Torque Multiplication Check:",
        "  • Conservation of power (neglecting friction): P = τ · ω.",
        "  • Speed drops by 5×, so wheel torque increases by 5×! Ideal for accelerating an electric vehicle from standstill."
      ],
      pitfallTip: "Always check gear mesh geometry constraints! For equal planet spacing with 'k' planets, the sum of teeth (N_s + N_r) MUST be evenly divisible by k: (N_s + N_r) mod k == 0. Here: (20 + 80) = 100, which divides cleanly by 4 planets (100/4 = 25). If this condition fails, you cannot assemble the gearbox!"
    },
    calculator: {
      type: "planetary_calc",
      title: "Planetary Transmission Ratio Sizer",
      fields: [
        { id: "calc_ns", label: "Sun Teeth N_s", default: 24 },
        { id: "calc_nr", label: "Ring Teeth N_r", default: 72 },
        { id: "calc_rpm_in", label: "Input Motor Speed (RPM)", default: 3600 }
      ],
      compute: "(fields) => { const ns = fields.calc_ns; const nr = fields.calc_nr; const np = (nr - ns) / 2; const rpmin = fields.calc_rpm_in; const ratio_ring_fixed = 1 + (nr / ns); const rpm_out_rf = rpmin / ratio_ring_fixed; const ratio_sun_fixed = 1 + (ns / nr); const rpm_out_sf = rpmin / ratio_sun_fixed; const ratio_carrier_fixed = - (nr / ns); const rpm_out_cf = rpmin / ratio_carrier_fixed; return [ { label: 'Planet Teeth N_p', val: np + ' teeth' }, { label: 'Mode 1: Ring Fixed (Ratio)', val: ratio_ring_fixed.toFixed(2) + ' : 1 (Speed: ' + rpm_out_rf.toFixed(0) + ' RPM)' }, { label: 'Mode 2: Sun Fixed (Ratio)', val: ratio_sun_fixed.toFixed(2) + ' : 1 (Speed: ' + rpm_out_sf.toFixed(0) + ' RPM)' }, { label: 'Mode 3: Carrier Fixed (Reverse)', val: ratio_carrier_fixed.toFixed(2) + ' : 1 (Speed: ' + rpm_out_cf.toFixed(0) + ' RPM)' } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 13. VEHICLE DYNAMICS: Weight Transfer, Slip Angles & Damping
  // ─────────────────────────────────────────────────────────────
  {
    id: "veh-dynamics",
    title: "Vehicle Dynamics: Weight Transfer & Cornering",
    discipline: "Vehicle Dynamics",
    category: "vehicle_dynamics",
    badge: "Automotive",
    icon: "directions_car",
    summary: "Longitudinal braking weight transfer, tire friction circle, slip angle, and understeer gradient.",
    realWorldHook: "Why does slamming the brakes in a sports car cause the front nose to dive and the rear to get light and skittish? Even though the car's total mass didn't change, decelerating shifts normal load F_z from the rear axle to the front axle: ΔW = (m · a · h) / L. If a driver suddenly lifts off the throttle mid-corner, this sudden load transfer unweights the rear tires, shrinking their traction circle and triggering violent 'lift-off oversteer' (spin-out). Vehicle dynamics models these forces to design fast, stable cars.",
    physicsIntuition: "Tires do not steer like rigid train wheels on rails. For a rubber tire to produce lateral cornering force F_y, the tire must deform against the asphalt, creating an angular difference between where the wheel points and where the car actually travels. This angle is the Tire Slip Angle α. At small angles, cornering force is linear: F_y = C_α · α, where C_α is cornering stiffness.\n\nUndersteer vs Oversteer is governed by the Understeer Gradient K_{us} = (W_f / C_{αf}) - (W_r / C_{αr}). If K_{us} > 0, the car understeers (front tires push wide, predictable for road cars). If K_{us} < 0, the car oversteers (rear steps out, agile for drift and racing, but requires counter-steering).",
    notationDecoder: [
      { sym: "ΔW", name: "Dynamic Weight Transfer", meaning: "Vertical load transferred between front and rear axles during acceleration or braking (Newtons, N)" },
      { sym: "h", name: "Center of Gravity (CG) Height", meaning: "Height of vehicle mass center above ground (low CG minimizes weight transfer)" },
      { sym: "L", name: "Wheelbase", meaning: "Distance between front and rear axle centers (m)" },
      { sym: "α_f, α_r", name: "Tire Slip Angles", meaning: "Angle between tire pointing heading and actual velocity vector" },
      { sym: "K_{us}", name: "Understeer Gradient", meaning: "Rate of steering angle increase required per g of lateral acceleration (rad/(m/s²))" }
    ],
    keyFormulas: [
      { label: "Longitudinal Dynamic Weight Transfer", formula: "\\Delta W = \\frac{m · a_x · h}{L}", desc: "Transfers to front under braking (a_x < 0) and to rear under acceleration (a_x > 0)" },
      { label: "Cornering Force (Linear Region)", formula: "F_y = C_\\alpha · \\alpha", desc: "Lateral grip produced by tire deformation up to peak slip angle (~6°–8°)" },
      { label: "Tire Traction Friction Circle", formula: "F_x^2 + F_y^2 \\le (\\mu · F_z)^2", desc: "Using 100% of tire grip for braking leaves 0% available for cornering!" },
      { label: "Quarter-Car Damping Ratio", formula: "\\zeta = \\frac{c}{2 · \\sqrt{k · m_s}}", desc: "Suspension damping: target ζ ≈ 0.25–0.35 for passenger comfort, 0.65–0.70 for race control" }
    ],
    simType: "vehicle_dynamics",
    controls: [
      { id: "veh_accel", label: "Accel / Braking a_x", min: -1.0, max: 1.0, step: 0.05, val: -0.6, unit: "g" },
      { id: "veh_cg_h", label: "CG Height h", min: 0.3, max: 0.9, step: 0.02, val: 0.50, unit: "m" },
      { id: "veh_wheelbase", label: "Wheelbase L", min: 2.0, max: 3.5, step: 0.05, val: 2.70, unit: "m" },
      { id: "veh_steer_ang", label: "Front Steering Angle", min: -20, max: 20, step: 1, val: 8, unit: "°" }
    ],
    challenge: {
      type: "choice",
      question: "A performance sedan with total mass m = 1,500 kg has a 50/50 static weight distribution (750 kg front, 750 kg rear; static normal load W_front = W_rear = 7,357.5 N). Wheelbase L = 2.70 m, and CG height h = 0.54 m. Under aggressive hard braking, the car decelerates at a_x = 0.90 g (8.83 m/s²). How much vertical load ΔW transfers to the front axle, and what is the new dynamic front tire load?",
      options: [
        { id: "a", label: "A) ΔW = 2,648.7 N; Dynamic Front Load = 10,006 N (Front carries 68% of car weight!)", correct: true },
        { id: "b", label: "B) ΔW = 500 N; Dynamic Front Load = 7,857 N" },
        { id: "c", label: "C) ΔW = 7,357 N; Dynamic Front Load = 14,715 N (Rear wheels completely in the air)" },
        { id: "d", label: "D) Zero load transfers because total mass is constant" }
      ],
      stepByStepSolution: [
        "Step 1: Identify Vehicle Parameters:",
        "  • Mass m = 1,500 kg",
        "  • Deceleration magnitude a = 0.90 · 9.81 = 8.829 m/s²",
        "  • CG height h = 0.54 m",
        "  • Wheelbase L = 2.70 m",
        "  • Static front load W_{front,0} = 750 kg · 9.81 = 7,357.5 N.",
        "",
        "Step 2: Apply the Longitudinal Weight Transfer Equation:",
        "  • ΔW = (m · a · h) / L",
        "  • Ratio h / L = 0.54 / 2.70 = 0.20",
        "  • Inertial braking force F_{inertia} = m · a = 1,500 kg · 8.829 m/s² = 13,243.5 N",
        "  • ΔW = 13,243.5 · 0.20 = 2,648.7 N.",
        "",
        "Step 3: Calculate Dynamic Axle Loads:",
        "  • Dynamic Front Load: W_{front} = 7,357.5 + 2,648.7 = 10,006.2 N",
        "  • Dynamic Rear Load: W_{rear} = 7,357.5 - 2,648.7 = 4,708.8 N",
        "  • Front percentage = 10,006.2 / 14,715 = 68.0%!",
        "",
        "Step 4: Real-World Engineering Consequence:",
        "  • Because the front carries 68% of the weight under heavy braking, front brake discs must be significantly larger (e.g. 350 mm ventilated rotors with 6-piston calipers) than the rear discs to balance thermal capacity and prevent premature rear wheel lockup."
      ],
      pitfallTip: "Never forget: Tire grip does NOT increase linearly with load! Due to 'tire load sensitivity', as vertical load doubles, tire lateral grip increases by only ~75%. This non-linearity is why lowering CG height and widening track width fundamentally unlocks superior handling."
    },
    calculator: {
      type: "vehicle_calc",
      title: "Weight Transfer & Suspension Damping Sizer",
      fields: [
        { id: "calc_m", label: "Vehicle Mass (kg)", default: 1400 },
        { id: "calc_h", label: "CG Height h (m)", default: 0.48 },
        { id: "calc_l", label: "Wheelbase L (m)", default: 2.65 },
        { id: "calc_g", label: "Braking Accel (g)", default: 0.85 },
        { id: "calc_k", label: "Front Spring Rate k (N/m)", default: 35000 },
        { id: "calc_c", label: "Damper Rate c (N·s/m)", default: 2200 }
      ],
      compute: "(fields) => { const m = fields.calc_m; const h = fields.calc_h; const l = fields.calc_l; const ax_g = fields.calc_g; const k = fields.calc_k; const c = fields.calc_c; const ms = m * 0.25; const wtot = m * 9.81; const delta_w = (m * (ax_g * 9.81) * h) / l; const omega_n = Math.sqrt(k / ms); const fn = omega_n / (2 * Math.PI); const ccrit = 2 * Math.sqrt(k * ms); const zeta = c / ccrit; return [ { label: 'Weight Transferred (ΔW)', val: delta_w.toFixed(1) + ' N' }, { label: 'Dynamic Front Load (50% static)', val: ((wtot/2) + delta_w).toFixed(1) + ' N' }, { label: 'Suspension Natural Freq (f_n)', val: fn.toFixed(2) + ' Hz' }, { label: 'Damping Ratio (ζ)', val: zeta.toFixed(3) + (zeta < 0.7 ? ' (Underdamped)' : ' (Critically Damped)') } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 14. MATERIALS SCIENCE: Stress-Strain, Yield, UTS & Fatigue
  // ─────────────────────────────────────────────────────────────
  {
    id: "materials-stress-strain",
    title: "Materials Science: Stress-Strain & Fatigue Life",
    discipline: "Materials Science",
    category: "materials",
    badge: "Solid Mechanics",
    icon: "construction",
    summary: "Young's modulus, yield strength, necking, Factor of Safety, and Wohler fatigue S-N curves.",
    realWorldHook: "In 1988, Aloha Airlines Flight 243 was cruising at 24,000 feet when an 18-foot section of the aluminum fuselage cabin roof tore off in mid-air. The aircraft had logged 89,000 takeoffs and landings. The cabin pressure had never exceeded its rated yield strength, yet the metal cracked and ripped open! Why? Metal Fatigue! Cyclic pressurization and depressurization caused microscopic micro-cracks at rivet holes to coalesce over thousands of cycles until brittle failure occurred. Designing for static strength is not enough; materials engineers must design for cyclic fatigue limits.",
    physicsIntuition: "When a metal bar is pulled in tension, we plot Engineering Stress σ = F / A_0 versus Engineering Strain ε = ΔL / L_0:\n1. Elastic Region: Atoms stretch like springs. The slope is Young's Modulus (E = σ / ε). If released, it returns to zero permanent deformation.\n2. Yield Point (σ_y): Dislocations begin slipping through the atomic crystal lattice. The metal undergoes permanent plastic deformation (commonly defined by 0.2% offset).\n3. Ultimate Tensile Strength (UTS, σ_{uts}): Maximum engineering stress the material can endure before localized thinning ('necking') begins.\n4. Fracture Point: Rupture.\n\nUnder cyclic stress, materials fail far below σ_y. Ferrous steels have a fatigue 'Endurance Limit' (S_e): if cyclic stress stays below ~50% of UTS, the part will theoretically survive infinite cycles!",
    notationDecoder: [
      { sym: "σ", name: "Sigma (Normal Stress)", meaning: "Tensile or compressive force per unit cross-sectional area: σ = F / A (Pascals, Pa; 1 MPa = 1 N/mm²)" },
      { sym: "ε", name: "Epsilon (Strain)", meaning: "Fractional dimensional deformation: ε = ΔL / L_0 (dimensionless, or %)" },
      { sym: "E", name: "Young's Modulus of Elasticity", meaning: "Material stiffness (slope of elastic line). Steel ≈ 200 GPa, Aluminum ≈ 70 GPa, Titanium ≈ 110 GPa" },
      { sym: "FoS", name: "Factor of Safety", meaning: "Ratio of structural capability to maximum expected working load: FoS = σ_y / σ_{working}" },
      { sym: "S_e", name: "Endurance Limit", meaning: "Cyclic stress threshold below which steel never fails from fatigue (infinite life)" }
    ],
    keyFormulas: [
      { label: "Hooke's Law (1D Elasticity)", formula: "\\sigma = E · \\varepsilon", desc: "Valid up to the proportional elastic limit" },
      { label: "Axial Elongation", formula: "\\delta = \\frac{F · L_0}{A · E}", desc: "Direct elongation of a uniform rod under tensile force F" },
      { label: "Factor of Safety (Yield Criterion)", formula: "\\text{FoS} = \\frac{\\sigma_{yield}}{\\sigma_{allowable}}", desc: "Typically 1.5 to 2.5 in civil/mechanical; 1.2 to 1.5 in aerospace" },
      { label: "Basquin's Fatigue Life Equation", formula: "\\sigma_a = \\sigma_f' · (2N_f)^b", desc: "Relates cyclic stress amplitude σ_a to number of cycles to failure N_f" }
    ],
    simType: "materials_tensile",
    controls: [
      { id: "mat_type", label: "Material Preset", min: 1, max: 4, step: 1, val: 1, unit: "(1:Steel, 2:Alum, 3:Ti, 4:Cast Iron)" },
      { id: "mat_force", label: "Applied Tensile Load F", min: 5, max: 200, step: 5, val: 65, unit: "kN" },
      { id: "mat_diam", label: "Rod Diameter d", min: 5, max: 30, step: 1, val: 16, unit: "mm" },
      { id: "mat_cycles", label: "Cyclic Load Cycles", min: 1000, max: 10000000, step: 100000, val: 50000, unit: "cycles" }
    ],
    challenge: {
      type: "choice",
      question: "A high-strength structural steel tie-rod has diameter d = 20 mm (cross-sectional area A = π·(10)² = 314.16 mm²). The steel has a yield strength σ_y = 400 MPa and Young's modulus E = 200 GPa (200,000 MPa). The engineering specification requires a minimum Factor of Safety FoS = 2.0 against yielding. What is the maximum allowable tensile force F_{max} this rod can support?",
      options: [
        { id: "a", label: "A) 62.8 kN (62,832 N)", correct: true },
        { id: "b", label: "B) 125.7 kN" },
        { id: "c", label: "C) 31.4 kN" },
        { id: "d", label: "D) 250 kN" }
      ],
      stepByStepSolution: [
        "Step 1: Calculate Allowable Working Stress σ_{allow}:",
        "  • FoS = σ_y / σ_{allow}",
        "  • σ_{allow} = σ_y / FoS = 400 MPa / 2.0 = 200 MPa (200 N/mm²).",
        "",
        "Step 2: Calculate Cross-Sectional Area A:",
        "  • Radius r = 20 mm / 2 = 10 mm",
        "  • A = π · r² = 3.14159 · (10 mm)² = 314.16 mm².",
        "",
        "Step 3: Solve for Maximum Allowable Force F:",
        "  • σ = F / A  =>  F_{max} = σ_{allow} · A",
        "  • F_{max} = 200 N/mm² · 314.16 mm² = 62,832 N = 62.83 kN.",
        "",
        "Step 4: Check Elastic Strain at This Load:",
        "  • Strain ε = σ / E = 200 MPa / 200,000 MPa = 0.0010 = 0.10% elastic stretch.",
        "  • Completely safe: well below the 0.2% yield offset, guaranteeing zero permanent plastic deformation."
      ],
      pitfallTip: "Beware stress concentrations! A sharp notch, groove, or drilled hole in this rod can multiply local stress by 3× (Stress Concentration Factor K_t ≈ 3.0), causing fatigue cracks to start at loads well below the calculated allowable force."
    },
    calculator: {
      type: "materials_calc",
      title: "Tensile Stress & Elongation Sizer",
      fields: [
        { id: "calc_force_kn", label: "Tensile Force F (kN)", default: 50 },
        { id: "calc_diam_mm", label: "Rod Diameter (mm)", default: 18 },
        { id: "calc_length_m", label: "Initial Length L_0 (m)", default: 2.0 },
        { id: "calc_sy_mpa", label: "Yield Strength σ_y (MPa)", default: 350 },
        { id: "calc_e_gpa", label: "Young's Modulus E (GPa)", default: 205 }
      ],
      compute: "(fields) => { const f_n = fields.calc_force_kn * 1000; const d_mm = fields.calc_diam_mm; const l_m = fields.calc_length_m; const sy = fields.calc_sy_mpa; const e_mpa = fields.calc_e_gpa * 1000; const a_mm2 = Math.PI * Math.pow(d_mm / 2, 2); const stress_mpa = f_n / a_mm2; const strain = stress_mpa / e_mpa; const elong_mm = (strain * l_m) * 1000; const fos = sy / stress_mpa; return [ { label: 'Cross-Section Area (A)', val: a_mm2.toFixed(1) + ' mm²' }, { label: 'Tensile Stress (σ)', val: stress_mpa.toFixed(1) + ' MPa' }, { label: 'Total Elongation (δ)', val: elong_mm.toFixed(2) + ' mm' }, { label: 'Factor of Safety (FoS)', val: fos.toFixed(2) + (fos >= 1.5 ? ' (Adequate)' : ' (UNSAFE / Marginal)') } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 15. STATICS & MECHANICS: Truss Equilibrium & Shear-Moment Diagrams
  // ─────────────────────────────────────────────────────────────
  {
    id: "statics-beams",
    title: "Statics: Truss Equilibrium & Shear-Moment Diagrams",
    discipline: "Civil & Mechanical Structures",
    category: "materials",
    badge: "Structural",
    icon: "account_tree",
    summary: "Free body diagrams, zero-force members, shear force V(x), and bending moment M(x).",
    realWorldHook: "Look at any bridge or overhead warehouse crane. Why are structural steel I-beams shaped with wide horizontal top and bottom flanges connected by a skinny vertical web? Because when a beam bends under load, the bending stress is maximum at the extreme top (compression) and extreme bottom (tension), and exactly ZERO at the neutral center! Slicing the math reveals σ = (M · y) / I: putting metal far away from the center maximizes the moment of inertia I, giving 10× greater strength with 60% less steel.",
    physicsIntuition: "Statics is the science of structures that do NOT accelerate. For any object at rest, Newton's laws demand three static equilibrium conditions in 2D:\n1. Σ F_x = 0 (No horizontal sliding)\n2. Σ F_y = 0 (No vertical dropping)\n3. Σ M = 0 (No turning or tipping over)\n\nIn a beam carrying loads, internal forces resist collapse at every cross-section x:\n• Shear Force V(x): The internal vertical slicing force. Related to load w(x) by dV/dx = -w(x).\n• Bending Moment M(x): The internal bending torque curling the beam. Related to shear by dM/dx = V(x).\nWhere the shear force passes through zero (V = 0), the bending moment reaches its absolute peak maximum!",
    notationDecoder: [
      { sym: "Σ F = 0", name: "Equilibrium Equations", meaning: "Sum of all external forces acting on the Free Body Diagram must balance exactly to zero" },
      { sym: "V(x)", name: "Shear Force", meaning: "Total internal vertical shear force across beam section at position x (Newtons or kN)" },
      { sym: "M(x)", name: "Bending Moment", meaning: "Internal bending moment tending to rotate the cross-section (N·m or kN·m)" },
      { sym: "I", name: "Second Moment of Area", meaning: "Geometric resistance of a cross-section to bending (m⁴ or mm⁴; for rectangle I = b·h³ / 12)" },
      { sym: "y", name: "Distance from Neutral Axis", meaning: "Distance from beam's central bending plane to the extreme fiber" }
    ],
    keyFormulas: [
      { label: "Differential Beam Relations", formula: "\\frac{dV}{dx} = -w(x), \\quad \\frac{dM}{dx} = V(x)", desc: "Moment is the mathematical integral of shear; shear is the integral of distributed load!" },
      { label: "Euler-Bernoulli Bending Stress", formula: "\\sigma = \\frac{M · y}{I}", desc: "Stress peaks at outermost surface (y = c = h/2)" },
      { label: "Rectangular Section Modulus", formula: "I = \\frac{b · h^3}{12}, \\quad S = \\frac{b · h^2}{6}", desc: "Doubling beam height h increases bending resistance by EIGHT times (h³)!" },
      { label: "Max Moment: Simply Supported (Center Point Load)", formula: "M_{max} = \\frac{P · L}{4}", desc: "Occurs at midpoint directly beneath concentrated load P" }
    ],
    simType: "statics_beam",
    controls: [
      { id: "bm_length", label: "Beam Span L", min: 2, max: 12, step: 0.5, val: 6.0, unit: "m" },
      { id: "bm_load_p", label: "Point Load P", min: 5, max: 100, step: 5, val: 30, unit: "kN" },
      { id: "bm_load_pos", label: "Load Position a", min: 0.5, max: 5.5, step: 0.25, val: 3.0, unit: "m" },
      { id: "bm_udl", label: "Distributed Load w", min: 0, max: 20, step: 1, val: 5, unit: "kN/m" }
    ],
    challenge: {
      type: "choice",
      question: "A simply supported bridge girder has a span of L = 8.0 meters. A concentrated axle load of P = 40 kN is placed at the exact center (x = 4.0 m). Neglecting beam self-weight for this check, what is the maximum bending moment M_{max} in the girder, and what are the vertical reaction forces R_A and R_B at the two support ends?",
      options: [
        { id: "a", label: "A) Reactions R_A = R_B = 20 kN; Max Moment M_{max} = 80 kN·m", correct: true },
        { id: "b", label: "B) Reactions R_A = R_B = 40 kN; Max Moment M_{max} = 160 kN·m" },
        { id: "c", label: "C) Reactions R_A = 20 kN, R_B = 20 kN; Max Moment M_{max} = 40 kN·m" },
        { id: "d", label: "D) Reactions R_A = 0, R_B = 40 kN; Max Moment M_{max} = 320 kN·m" }
      ],
      stepByStepSolution: [
        "Step 1: Free Body Diagram & Support Reactions:",
        "  • Symmetrical point load P = 40 kN at center.",
        "  • Σ F_y = 0  =>  R_A + R_B - 40 kN = 0",
        "  • Σ M_A = 0  =>  -(40 kN · 4.0 m) + (R_B · 8.0 m) = 0",
        "  • R_B = 160 / 8.0 = 20 kN. R_A = 40 - 20 = 20 kN.",
        "",
        "Step 2: Construct the Shear Force Diagram V(x):",
        "  • From x = 0 to 4.0 m: V = +R_A = +20 kN (constant flat line).",
        "  • At x = 4.0 m: Downward 40 kN load steps shear down: V = 20 - 40 = -20 kN.",
        "  • From x = 4.0 to 8.0 m: V = -20 kN.",
        "  • At x = 8.0 m: Reaction R_B pushes back up to 0.",
        "",
        "Step 3: Calculate Bending Moment as the Area Under V(x):",
        "  • M(x) is the integral of V(x).",
        "  • Peak moment occurs at x = 4.0 m where shear crosses zero.",
        "  • M_{max} = Area of positive shear rectangle = R_A · (L / 2) = 20 kN · 4.0 m = 80 kN·m.",
        "  • Using the standard formula: M_{max} = (P · L) / 4 = (40 · 8.0) / 4 = 80 kN·m! Exact match.",
        "",
        "Step 4: Beam Section Sizing:",
        "  • If the allowable steel bending stress is σ_{allow} = 160 MPa, required section modulus S = M / σ = 80,000 N·m / 160 × 10⁶ Pa = 5.0 × 10⁻⁴ m³ = 500 cm³."
      ],
      pitfallTip: "Never place holes or cuts through the flanges of an I-beam! The flanges carry 85%+ of the bending moment stress. If you must run pipes or electrical conduits through an I-beam, structural codes require drilling through the neutral center of the vertical web where bending stress is zero."
    },
    calculator: {
      type: "statics_calc",
      title: "Beam Bending & Section Sizer",
      fields: [
        { id: "calc_span", label: "Span Length L (m)", default: 6.0 },
        { id: "calc_load", label: "Point Load P (kN)", default: 25 },
        { id: "calc_width", label: "Beam Width b (mm)", default: 100 },
        { id: "calc_height", label: "Beam Height h (mm)", default: 200 },
        { id: "calc_allow_stress", label: "Allowable Stress σ (MPa)", default: 150 }
      ],
      compute: "(fields) => { const l = fields.calc_span; const p_kn = fields.calc_load; const b = fields.calc_width * 1e-3; const h = fields.calc_height * 1e-3; const sigma_allow = fields.calc_allow_stress; const m_max_knm = (p_kn * l) / 4; const m_max_nm = m_max_knm * 1000; const i_m4 = (b * Math.pow(h, 3)) / 12; const c = h / 2; const sigma_actual = (m_max_nm * c) / i_m4 / 1e6; const fos = sigma_allow / sigma_actual; return [ { label: 'Max Bending Moment', val: m_max_knm.toFixed(2) + ' kN·m' }, { label: 'Moment of Inertia (I)', val: (i_m4 * 1e8).toFixed(1) + ' × 10⁴ mm⁴' }, { label: 'Peak Bending Stress', val: sigma_actual.toFixed(1) + ' MPa' }, { label: 'Factor of Safety', val: fos.toFixed(2) + (fos >= 1.0 ? ' (Adequate)' : ' (OVERSTRESSED / FAILS)') } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 16. CIVIL ENGINEERING: Reinforced Concrete & Steel Column Buckling
  // ─────────────────────────────────────────────────────────────
  {
    id: "civil-concrete-steel",
    title: "Civil: Reinforced Concrete & Steel Column Buckling",
    discipline: "Civil & Structural Engineering",
    category: "materials",
    badge: "Infrastructure",
    icon: "apartment",
    summary: "Why concrete needs tension rebar, Whitney stress block, and Euler column buckling (P_cr).",
    realWorldHook: "Plain unreinforced concrete is essentially synthetic rock: it has tremendous compressive strength (~30 MPa, or 3,000 metric tons per square meter), but its tensile strength is pathetic (barely 10% of compressive). If you cast a pure concrete bridge beam and load it, microscopic micro-cracks form on the bottom surface and instantly slice upward, causing brittle collapse with zero warning. That is why civil engineers cast high-yield steel rebar into the bottom tension zone! In steel design, tall slender columns don't fail by crushing — they suddenly bow sideways and buckle under Euler's critical load.",
    physicsIntuition: "Reinforced Concrete (RC) is a marriage of two materials with identical coefficients of thermal expansion (α ≈ 12 × 10⁻⁶ /°C, so summer heat doesn't tear them apart!). In bending, we assume the concrete in tension cracks completely and carries ZERO tensile force. The steel rebar takes 100% of the tension (T = A_s · f_y), while the top concrete block carries the compression (C = 0.85 · f'_c · a · b). Balancing C = T locates the neutral axis!\n\nFor Steel Columns: When a slender column of length L is compressed, tiny imperfections amplify until the column snaps into a bowed curve. Leonard Euler derived the exact theoretical buckling limit: P_{cr} = (π² · E · I) / (K · L)², where K is the effective length factor (K = 1 for pin-pin, K = 0.5 for fixed-fixed, K = 2 for flagpole cantilever).",
    notationDecoder: [
      { sym: "f'_c", name: "f-prime-c", meaning: "Specified 28-day cylinder compressive strength of concrete (typically 25 to 50 MPa)" },
      { sym: "f_y", name: "f-y (Steel Yield)", meaning: "Yield strength of steel reinforcing bars (Grade 60 rebar = 420 MPa; Grade 40 = 280 MPa)" },
      { sym: "A_s", name: "Area of Steel", meaning: "Total cross-sectional area of tension rebar bars (mm²)" },
      { sym: "P_{cr}", name: "Euler Critical Buckling Load", meaning: "Maximum axial compressive force before column spontaneously bows and buckles (N)" },
      { sym: "K", name: "Effective Length Factor", meaning: "End constraint factor: 0.5 (rigidly clamped), 1.0 (pinned hinges), 2.0 (free standing flagpole)" },
      { sym: "KL/r", name: "Slenderness Ratio", meaning: "Ratio of effective length to radius of gyration r = √(I/A); high slenderness = severe buckling risk" }
    ],
    keyFormulas: [
      { label: "Concrete Whitney Compressive Block", formula: "C = 0.85 · f'_c · a · b, \\quad T = A_s · f_y", desc: "Internal tension-compression couple in a reinforced concrete beam" },
      { label: "Nominal Moment Capacity (RC Beam)", formula: "M_n = A_s · f_y · \\left(d - \\frac{a}{2}\\right)", desc: "Moment arm is effective depth d minus half the compression block depth a" },
      { label: "Euler's Critical Column Buckling Load", formula: "P_{cr} = \\frac{\\pi^2 · E · I}{(K · L)^2}", desc: "Notice L² in denominator: doubling column height cuts buckling load by FOUR times!" }
    ],
    simType: "civil_concrete_buckling",
    controls: [
      { id: "civ_col_len", label: "Column Height L", min: 2, max: 10, step: 0.25, val: 4.5, unit: "m" },
      { id: "civ_col_end", label: "End Boundary (K)", min: 0.5, max: 2.0, step: 0.5, val: 1.0, unit: "(1:Pin, 0.5:Fixed, 2:Free)" },
      { id: "civ_col_load", label: "Axial Load P", min: 50, max: 1500, step: 25, val: 450, unit: "kN" },
      { id: "civ_rebar_as", label: "Tension Rebar A_s", min: 400, max: 3000, step: 100, val: 1200, unit: "mm²" }
    ],
    challenge: {
      type: "choice",
      question: "A structural steel building column (E = 200 GPa = 200 × 10⁹ N/m²) has length L = 5.0 meters and is pinned at both ends (K = 1.0). The column cross-section is a wide-flange I-beam with weak-axis moment of inertia I_y = 8.5 × 10⁻⁶ m⁴ (8,500,000 mm⁴). What is Euler's critical buckling load P_{cr} in kilonewtons (kN)?",
      options: [
        { id: "a", label: "A) 671 kN (Buckles if axial load exceeds 671 kN)", correct: true },
        { id: "b", label: "B) 1,342 kN" },
        { id: "c", label: "C) 168 kN" },
        { id: "d", label: "D) 2,680 kN" }
      ],
      stepByStepSolution: [
        "Step 1: Identify Given Parameters in SI Units:",
        "  • Modulus of elasticity E = 200 × 10⁹ Pa",
        "  • Weak-axis moment of inertia I = 8.5 × 10⁻⁶ m⁴",
        "  • Effective length factor K = 1.0 (pinned ends)",
        "  • Length L = 5.0 m  =>  (K·L) = 5.0 m",
        "",
        "Step 2: Apply Euler's Buckling Formula:",
        "  • P_{cr} = [ π² · E · I ] / [ (K · L)² ]",
        "  • Numerator = π² · (200 × 10⁹) · (8.5 × 10⁻⁶)",
        "  • π² ≈ 9.8696",
        "  • Numerator = 9.8696 · 1.70 × 10⁶ = 16,778,320 N·m²",
        "",
        "Step 3: Calculate the Denominator and Solve:",
        "  • Denominator = (1.0 · 5.0)² = 25.0 m²",
        "  • P_{cr} = 16,778,320 / 25.0 = 671,133 N ≈ 671.1 kN.",
        "",
        "Step 4: Engineering Insight:",
        "  • Even if the steel's cross-sectional area could handle 2,000 kN in pure compressive crushing stress (σ = P/A), the column will spontaneously buckle sideways at only 671 kN! Slenderness always dominates tall structures."
      ],
      pitfallTip: "A column always buckles about its WEAK axis (minimum moment of inertia I_{min})! Adding intermediate lateral bracing halfway up the height cuts L in half, multiplying buckling strength by 4×."
    },
    calculator: {
      type: "civil_calc",
      title: "Column Buckling & RC Beam Moment Sizer",
      fields: [
        { id: "calc_col_l", label: "Column Length L (m)", default: 4.0 },
        { id: "calc_k_factor", label: "Effective Length K", default: 1.0 },
        { id: "calc_i_cm4", label: "Weak Axis I (cm⁴)", default: 650 },
        { id: "calc_rebar_mm2", label: "Rebar Area A_s (mm²)", default: 942 },
        { id: "calc_depth_d", label: "Beam Effective Depth d (mm)", default: 450 }
      ],
      compute: "(fields) => { const l = fields.calc_col_l; const k = fields.calc_k_factor; const i = fields.calc_i_cm4 * 1e-8; const as = fields.calc_rebar_mm2 * 1e-6; const d = fields.calc_depth_d * 1e-3; const e_steel = 200e9; const fy = 420e6; const fc = 30e6; const b = 0.25; const kl = k * l; const pcr_kn = (Math.PI * Math.PI * e_steel * i) / (kl * kl) / 1000; const a = (as * fy) / (0.85 * fc * b); const mn_knm = (as * fy * (d - a/2)) / 1000; return [ { label: 'Euler Buckling Load (P_cr)', val: pcr_kn.toFixed(1) + ' kN' }, { label: 'Compression Block Depth (a)', val: (a * 1000).toFixed(1) + ' mm' }, { label: 'RC Beam Nominal Moment (M_n)', val: mn_knm.toFixed(1) + ' kN·m' } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 17. CIVIL ENGINEERING: Soil Mechanics, Terzaghi & Retaining Walls
  // ─────────────────────────────────────────────────────────────
  {
    id: "civil-soil-mechanics",
    title: "Soil Mechanics: Terzaghi Effective Stress & Walls",
    discipline: "Geotechnical Engineering",
    category: "materials",
    badge: "Geotechnical",
    icon: "terrain",
    summary: "Karl Terzaghi's effective stress (σ' = σ - u), Mohr-Coulomb shear, and retaining wall collapse.",
    realWorldHook: "Heavy rain pours for three days. Suddenly, a massive concrete highway retaining wall snaps forward, burying three lanes in tons of wet mud. Why did the wall fail during the rainstorm when it had stood safely for 10 years in dry weather? Water has zero shear strength! As groundwater saturates the soil, pore water pressure u shoots up. By Terzaghi's Principle of Effective Stress (σ' = σ - u), high water pressure lifts soil grains apart, reducing inter-grain friction to near zero while simultaneously exerting hundreds of kilonewtons of hydrostatic fluid pressure against the wall.",
    physicsIntuition: "Soil is not a solid chunk of metal; it is a particulate skeleton of sand grains, silt, and clay particles surrounded by void spaces filled with air and water. Karl Terzaghi (the father of modern soil mechanics) proved that soil strength is governed entirely by EFFECTIVE STRESS σ':\nσ' = σ_{total} - u\nwhere σ_{total} is total overburden weight and u is pore water pressure.\n\nSoil fails in shear according to the Mohr-Coulomb Criterion: τ_f = c' + σ' · tan(φ'), where c' is cohesion and φ' is the internal friction angle. When pore water pressure u increases, effective stress σ' plummets, friction vanishes, and slopes liquefy into landslides! Retaining walls must resist Rankine lateral active earth pressure P_a = 0.5 · K_a · γ · H².",
    notationDecoder: [
      { sym: "σ'", name: "Sigma Prime (Effective Stress)", meaning: "Stress transmitted grain-to-grain through the soil skeleton; controls strength, settlement, and friction" },
      { sym: "u", name: "Pore Water Pressure", meaning: "Hydrostatic pressure of water residing inside soil pores: u = ρ_w · g · h_w (kPa)" },
      { sym: "φ'", name: "Phi Prime (Friction Angle)", meaning: "Internal angle of shear resistance of soil (typically 28° to 38° for sands/gravels)" },
      { sym: "c'", name: "Cohesion", meaning: "Apparent chemical/electrostatic bonding holding clay particles together (kPa; 0 for pure clean sand)" },
      { sym: "K_a", name: "Rankine Active Earth Pressure Coeff", meaning: "Ratio of horizontal earth pressure to vertical overburden: K_a = (1 - sin φ) / (1 + sin φ)" }
    ],
    keyFormulas: [
      { label: "Terzaghi's Effective Stress Principle", formula: "\\sigma' = \\sigma_{total} - u", desc: "Foundational law of geotechnical engineering: strength is governed by σ', not σ_total!" },
      { label: "Mohr-Coulomb Shear Strength", formula: "\\tau_f = c' + \\sigma' · \\tan(\\phi')", desc: "Shear capacity of soil before sliding failure occurs" },
      { label: "Rankine Active Earth Pressure Coefficient", formula: "K_a = \\frac{1 - \\sin(\\phi')}{1 + \\sin(\\phi')} = \\tan^2\\left(45^\\circ - \\frac{\\phi'}{2}\\right)", desc: "Horizontal thrust coefficient pushing against a retaining wall" },
      { label: "Total Active Lateral Force on Wall", formula: "P_a = 0.5 · K_a · \\gamma · H^2", desc: "Resultant horizontal force acting at H/3 above wall base" }
    ],
    simType: "soil_mechanics",
    controls: [
      { id: "soil_height", label: "Wall Height H", min: 2, max: 10, step: 0.5, val: 5.0, unit: "m" },
      { id: "soil_phi", label: "Friction Angle φ'", min: 20, max: 42, step: 1, val: 32, unit: "°" },
      { id: "soil_water_tbl", label: "Water Table Depth", min: 0, max: 6, step: 0.5, val: 5.0, unit: "m (below top)" },
      { id: "soil_unit_wt", label: "Soil Unit Weight γ", min: 16, max: 22, step: 0.5, val: 19, unit: "kN/m³" }
    ],
    challenge: {
      type: "choice",
      question: "A cantilever concrete retaining wall holds back a dry sandy soil backfill of height H = 4.0 meters. The soil has unit weight γ = 18.0 kN/m³ and internal friction angle φ' = 30°. There is no water table (dry sand, c = 0). What is the Rankine active earth pressure coefficient K_a, and what is the total horizontal thrust force P_a acting per linear meter of the wall?",
      options: [
        { id: "a", label: "A) K_a = 0.333 (1/3); Total Horizontal Thrust P_a = 48.0 kN per meter", correct: true },
        { id: "b", label: "B) K_a = 0.500; Total Horizontal Thrust P_a = 72.0 kN per meter" },
        { id: "c", label: "C) K_a = 0.333; Total Horizontal Thrust P_a = 144.0 kN per meter" },
        { id: "d", label: "D) K_a = 1.000; Total Horizontal Thrust P_a = 288.0 kN per meter" }
      ],
      stepByStepSolution: [
        "Step 1: Calculate the Rankine Active Coefficient K_a:",
        "  • K_a = (1 - sin φ') / (1 + sin φ')",
        "  • For φ' = 30°: sin(30°) = 0.50",
        "  • K_a = (1 - 0.50) / (1 + 0.50) = 0.50 / 1.50 = 1/3 ≈ 0.3333.",
        "",
        "Step 2: Calculate Vertical Overburden at Wall Base:",
        "  • σ_v = γ · H = 18.0 kN/m³ · 4.0 m = 72.0 kPa (kN/m²).",
        "",
        "Step 3: Calculate Horizontal Pressure at Wall Base:",
        "  • σ_h = K_a · σ_v = (1/3) · 72.0 kPa = 24.0 kPa.",
        "",
        "Step 4: Find Resultant Triangular Lateral Force P_a:",
        "  • P_a = 0.5 · Base Pressure · Height = 0.5 · σ_h · H",
        "  • P_a = 0.5 · 24.0 kPa · 4.0 m = 48.0 kN per meter width of wall!",
        "  • This resultant acts at H/3 = 4.0 / 3 = 1.33 m above the base of the wall.",
        "",
        "Step 5: Civil Engineering Tip:",
        "  • If weep holes are clogged and rainwater pools behind the wall, added water pressure would add an extra 0.5 · 9.81 · (4)² = 78.5 kN/m, more than DOUBLING the lateral load and toppling the wall!"
      ],
      pitfallTip: "Never build a retaining wall without drainage weep holes and free-draining crushed gravel backfill! Hydrostatic water pressure is the #1 killer of retaining structures worldwide."
    },
    calculator: {
      type: "soil_calc",
      title: "Rankine Earth Pressure & Bearing Sizer",
      fields: [
        { id: "calc_h_m", label: "Retaining Wall Height (m)", default: 4.5 },
        { id: "calc_phi_deg", label: "Friction Angle φ (deg)", default: 30 },
        { id: "calc_gamma", label: "Soil Unit Wt γ (kN/m³)", default: 18.5 },
        { id: "calc_water_h", label: "Water Head Behind Wall (m)", default: 0 }
      ],
      compute: "(fields) => { const h = fields.calc_h_m; const phi = fields.calc_phi_deg * Math.PI / 180; const gamma = fields.calc_gamma; const hw = fields.calc_water_h; const sin_phi = Math.sin(phi); const ka = (1 - sin_phi) / (1 + sin_phi); const pa_soil = 0.5 * ka * gamma * h * h; const pa_water = 0.5 * 9.81 * hw * hw; const pa_total = pa_soil + pa_water; const moment = (pa_soil * (h / 3)) + (pa_water * (hw / 3)); return [ { label: 'Rankine Active Coeff (K_a)', val: ka.toFixed(3) }, { label: 'Soil Horizontal Thrust', val: pa_soil.toFixed(1) + ' kN/m' }, { label: 'Water Hydrostatic Thrust', val: pa_water.toFixed(1) + ' kN/m' }, { label: 'Total Overturning Moment', val: moment.toFixed(1) + ' kN·m/m' } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 18. KINEMATICS & PROJECTILES: Ballistics with Drag & Rockets
  // ─────────────────────────────────────────────────────────────
  {
    id: "kinematics-projectiles-rockets",
    title: "Projectiles & Ballistics: Air Drag & Rocket Equation",
    discipline: "Kinematics & Dynamics",
    category: "projectiles_rockets",
    badge: "Ballistics & Space",
    icon: "rocket_launch",
    summary: "2D projectile trajectories with quadratic air drag, terminal velocity, and Tsiolkovsky's rocket Δv.",
    realWorldHook: "High school physics teaches that a projectile's optimal launch angle for maximum range is 45°, and that trajectory is a symmetric parabola. In real engineering ballistics, launching an artillery shell or long-range drone at 45° in air gives 40% LESS range than calculated! Why? Real air drag scales with velocity squared (F_d = 0.5 · ρ · v² · C_d · A). Drag rapidly decelerates the projectile at high speed, making the falling trajectory steep and asymmetric; the actual optimal angle is ~32°–35°! In space, where there is zero drag, Tsiolkovsky's Rocket Equation rules all orbital mechanics.",
    physicsIntuition: "In vacuum, horizontal velocity is forever constant (v_x = v_0 · cos θ) and vertical velocity experiences constant gravitational acceleration (a_y = -g). In real atmospheres, aerodynamic drag opposes velocity in vector direction -v̂: F_drag = -0.5 · ρ · v · |v| · C_d · A. This couples the x and y differential equations into non-linear ODEs: m · dv_x/dt = -F_d · cos(θ), m · dv_y/dt = -m·g - F_d · sin(θ). As a falling object accelerates, drag increases until F_drag = m · g, reaching Terminal Velocity v_t.\n\nFor rockets: A rocket expels high-speed propellant exhaust gases at effective exhaust velocity v_e. Conservation of momentum yields Tsiolkovsky's Rocket Equation: Δv = v_e · ln(m_0 / m_f). The logarithm is brutal: to gain linear Δv, mass ratio m_0 / m_f must scale exponentially!",
    notationDecoder: [
      { sym: "C_d", name: "Drag Coefficient", meaning: "Aerodynamic shape factor (0.05 for streamlined bullet, 0.47 for sphere, 1.2 for flat plate)" },
      { sym: "v_t", name: "Terminal Velocity", meaning: "Steady-state falling speed where aerodynamic drag exactly balances gravitational weight: v_t = √((2mg) / (ρ C_d A))" },
      { sym: "Δv", name: "Delta-V", meaning: "Total change in orbital velocity capability of a spacecraft (km/s); required for orbit injection" },
      { sym: "I_{sp}", name: "Specific Impulse", meaning: "Rocket engine fuel efficiency: thrust generated per weight flow rate of fuel: v_e = I_{sp} · g_0 (seconds)" },
      { sym: "m_0 / m_f", name: "Mass Ratio", meaning: "Initial wet rocket mass (including fuel) divided by final dry burnout mass" }
    ],
    keyFormulas: [
      { label: "Ideal Projectile Range (Vacuum)", formula: "R = \\frac{v_0^2 · \\sin(2\\theta)}{g}", desc: "Maximum at θ = 45° in vacuum; completely invalid in real atmosphere!" },
      { label: "Quadratic Aerodynamic Drag", formula: "\\mathbf{F}_d = -\\frac{1}{2} · \\rho · v^2 · C_d · A · \\hat{\\mathbf{v}}", desc: "Drag force vector opposes instantaneous direction of travel" },
      { label: "Terminal Velocity", formula: "v_t = \\sqrt{\\frac{2 · m · g}{\\rho · C_d · A}}", desc: "Speed where downward gravity equals upward drag" },
      { label: "Tsiolkovsky Rocket Equation", formula: "\\Delta v = v_e · \\ln\\left(\\frac{m_0}{m_f}\\right) = I_{sp} · g_0 · \\ln\\left(\\frac{m_0}{m_f}\\right)", desc: "Governs all space travel and multi-stage rocket staging" }
    ],
    simType: "projectile_rocket",
    controls: [
      { id: "proj_v0", label: "Launch Velocity v_0", min: 20, max: 200, step: 5, val: 80, unit: "m/s" },
      { id: "proj_angle", label: "Launch Angle θ", min: 10, max: 80, step: 1, val: 35, unit: "°" },
      { id: "proj_drag_cd", label: "Drag Coefficient C_d", min: 0.0, max: 1.0, step: 0.05, val: 0.35, unit: "(0:Vacuum)" },
      { id: "proj_mass", label: "Projectile Mass m", min: 0.5, max: 25, step: 0.5, val: 5.0, unit: "kg" }
    ],
    challenge: {
      type: "choice",
      question: "A single-stage suborbital sounding rocket has a total liftoff mass m_0 = 5,000 kg, of which 4,000 kg is propellant (leaving dry empty mass m_f = 1,000 kg). The rocket engine has a specific impulse of I_{sp} = 300 seconds (effective exhaust velocity v_e = I_{sp} · g_0 = 300 × 9.80665 = 2,942 m/s). Assuming vertical flight and neglecting gravity/drag losses during the quick burn, what total velocity change Δv does the rocket achieve?",
      options: [
        { id: "a", label: "A) Δv = 4,735 m/s (4.74 km/s)", correct: true },
        { id: "b", label: "B) Δv = 2,354 m/s" },
        { id: "c", label: "C) Δv = 11,768 m/s" },
        { id: "d", label: "D) Δv = 1,471 m/s" }
      ],
      stepByStepSolution: [
        "Step 1: Calculate Mass Ratio m_0 / m_f:",
        "  • Initial wet mass m_0 = 5,000 kg",
        "  • Burnout dry mass m_f = 1,000 kg",
        "  • Mass ratio = 5,000 / 1,000 = 5.0.",
        "",
        "Step 2: Calculate Natural Log of Mass Ratio:",
        "  • ln(5.0) ≈ 1.609438.",
        "",
        "Step 3: Apply Tsiolkovsky's Rocket Equation:",
        "  • Δv = v_e · ln(m_0 / m_f)",
        "  • v_e = I_{sp} · g_0 = 300 s · 9.80665 m/s² = 2,942.0 m/s",
        "  • Δv = 2,942.0 m/s · 1.609438 = 4,734.96 m/s ≈ 4,735 m/s = 4.74 km/s.",
        "",
        "Step 4: Rocket Engineering Takeaway:",
        "  • Low Earth Orbit (LEO) requires ~9.4 km/s of Δv (including atmospheric drag and gravity steering losses).",
        "  • Because 4.74 km/s < 9.4 km/s, a single-stage rocket cannot reach orbit! This mathematical proof is why all orbital rockets (Saturn V, Falcon 9) must use MULTI-STAGE discarding of empty dry tank mass."
      ],
      pitfallTip: "Never confuse mass of fuel with mass ratio! Burning 80% of your rocket mass gives a mass ratio of 5:1 (ln(5) = 1.61). Burning 95% of your rocket mass gives 20:1 (ln(20) = 3.0). Every extra fraction of dry structural mass exponentially reduces payload capacity."
    },
    calculator: {
      type: "ballistics_calc",
      title: "Ballistic Range & Rocket Delta-V Sizer",
      fields: [
        { id: "calc_v0", label: "Launch Speed (m/s)", default: 75 },
        { id: "calc_theta", label: "Launch Angle (°)", default: 35 },
        { id: "calc_isp", label: "Rocket I_sp (sec)", default: 310 },
        { id: "calc_m0", label: "Wet Mass m_0 (kg)", default: 6000 },
        { id: "calc_mf", label: "Dry Mass m_f (kg)", default: 1200 }
      ],
      compute: "(fields) => { const v0 = fields.calc_v0; const th = fields.calc_theta * Math.PI / 180; const isp = fields.calc_isp; const m0 = fields.calc_m0; const mf = fields.calc_mf; const g0 = 9.80665; const vac_range = (v0 * v0 * Math.sin(2 * th)) / g0; const t_flight = (2 * v0 * Math.sin(th)) / g0; const h_max = Math.pow(v0 * Math.sin(th), 2) / (2 * g0); const ve = isp * g0; const deltav = ve * Math.log(m0 / mf); return [ { label: 'Vacuum Range (No Drag)', val: vac_range.toFixed(1) + ' m' }, { label: 'Max Trajectory Apex Height', val: h_max.toFixed(1) + ' m' }, { label: 'Flight Time (Hang Time)', val: t_flight.toFixed(2) + ' s' }, { label: 'Rocket Delta-V (Δv)', val: (deltav / 1000).toFixed(2) + ' km/s' } ]; }"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // 19. PARTICLE PHYSICS: Standard Model, Relativistic Dynamics & Cyclotrons
  // ─────────────────────────────────────────────────────────────
  {
    id: "particle-cyclotron",
    title: "Particle Physics: Standard Model & Cyclotrons",
    discipline: "Particle & Nuclear Physics",
    category: "quantum_particles",
    badge: "Subatomic",
    icon: "hub",
    summary: "Quarks, leptons, relativistic E² = (pc)² + (m₀c²)², Lorentz deflection, and radioactive decay.",
    realWorldHook: "Hospitals worldwide synthesize radioactive Fluorine-18 (t_½ = 110 minutes) every single morning to inject into cancer patients for Positron Emission Tomography (PET scans). Because ¹⁸F decays with a half-life of barely under two hours, you cannot order it from a warehouse; medical centers must manufacture it on-site using a compact Cyclotron particle accelerator! Charged protons are steered in an expanding spiral by strong magnetic fields and accelerated across radio-frequency electrodes until they smash into Oxygen-18 targets at 18 MeV. Understanding particle physics directly saves lives.",
    physicsIntuition: "The Standard Model organizes all known fundamental matter into:\n1. 6 Quarks: Up, Down (make protons & neutrons), Charm, Strange, Top, Bottom.\n2. 6 Leptons: Electron, Muon, Tau, and their 3 Neutrinos.\n3. 4 Gauge Bosons (Force Carriers): Photons (electromagnetism), Gluons (strong nuclear force), W± and Z⁰ bosons (weak decay).\n4. The Higgs Boson: Imparts mass to fundamental particles.\n\nAt particle accelerator speeds near the speed of light c, Newtonian mechanics fails. The Lorentz factor γ = 1 / √(1 - v²/c²) blows up towards infinity! Einstein's invariant relativistic energy relation holds: E² = (p·c)² + (m_0·c²)². Inside a magnetic field B, a particle of charge q feels a Lorentz deflecting force F = q(v × B), bending it into a circular orbit of radius r = (γ · m · v) / (q · B).",
    notationDecoder: [
      { sym: "γ", name: "Gamma (Lorentz Factor)", meaning: "Relativistic dilation factor: γ = 1 / √(1 - v²/c²); reaches 2 at 86.6% light speed, 7 at 99%" },
      { sym: "c", name: "Speed of Light in Vacuum", meaning: "Universal speed limit: c = 299,792,458 m/s (≈ 3.0 × 10⁸ m/s)" },
      { sym: "t_{½}", name: "Half-Life", meaning: "Time for half of a radioactive isotope sample to decay: N(t) = N_0 · (1/2)^{t / t_{½}}" },
      { sym: "λ_{decay}", name: "Decay Constant", meaning: "Probability of decay per unit time: λ = ln(2) / t_{½}" },
      { sym: "r", name: "Larmor / Cyclotron Gyroradius", meaning: "Bending radius of charged particle in magnetic field: r = p / (q · B)" }
    ],
    keyFormulas: [
      { label: "Relativistic Energy-Momentum Relation", formula: "E^2 = (p · c)^2 + (m_0 · c^2)^2", desc: "For stationary particle (p = 0): reduces to famous E = m_0 · c²" },
      { label: "Relativistic Momentum", formula: "p = \\gamma · m_0 · v = \\frac{m_0 · v}{\\sqrt{1 - v^2/c^2}}", desc: "Momentum approaches infinity as speed v approaches light speed c" },
      { label: "Cyclotron Orbit Radius", formula: "r = \\frac{\\gamma · m_0 · v}{q · B} = \\frac{p}{q · B}", desc: "Determines physical chamber size of synchrotrons and cyclotrons" },
      { label: "Radioactive Decay Law", formula: "N(t) = N_0 · e^{-\\lambda · t} = N_0 · \\left(\\frac{1}{2}\\right)^{t / t_{1/2}}", desc: "Exponential decay of unstable radioactive nuclei" }
    ],
    simType: "particle_cyclotron",
    controls: [
      { id: "pt_bfield", label: "Magnetic Field B", min: 0.5, max: 4.0, step: 0.1, val: 1.8, unit: "T" },
      { id: "pt_energy", label: "Proton Energy", min: 1, max: 50, step: 1, val: 18, unit: "MeV" },
      { id: "pt_halflife", label: "Isotope Half-Life", min: 10, max: 300, step: 10, val: 110, unit: "min (F-18)" },
      { id: "pt_time_elap", label: "Elapsed Decay Time", min: 0, max: 600, step: 15, val: 220, unit: "min" }
    ],
    challenge: {
      type: "choice",
      question: "A hospital PET scan cyclotron accelerates protons (charge q = +1.602 × 10⁻¹⁹ C, rest mass m_p = 1.673 × 10⁻²⁷ kg) in a uniform magnetic field B = 1.75 Tesla. When the protons reach their target kinetic energy of 18 MeV (velocity v ≈ 5.72 × 10⁷ m/s ≈ 0.191 c, where relativistic γ ≈ 1.019), what is the maximum orbit radius r of the beam where the extraction deflector must be located?",
      options: [
        { id: "a", label: "A) r = 0.347 meters (34.7 cm radius, compact 70 cm machine diameter)", correct: true },
        { id: "b", label: "B) r = 3.47 meters" },
        { id: "c", label: "C) r = 0.035 meters (3.5 cm)" },
        { id: "d", label: "D) r = 1.25 meters" }
      ],
      stepByStepSolution: [
        "Step 1: Write Down Known Physical Constants:",
        "  • Proton charge q = 1.602 × 10⁻¹⁹ C",
        "  • Proton rest mass m_p = 1.673 × 10⁻²⁷ kg",
        "  • Velocity v = 5.72 × 10⁷ m/s",
        "  • Lorentz factor γ = 1.019",
        "  • Magnetic field B = 1.75 T.",
        "",
        "Step 2: Calculate Relativistic Momentum p:",
        "  • p = γ · m_p · v",
        "  • p = 1.019 · (1.673 × 10⁻²⁷ kg) · (5.72 × 10⁷ m/s)",
        "  • p = 9.751 × 10⁻²⁰ kg·m/s.",
        "",
        "Step 3: Apply the Cyclotron Bending Radius Formula:",
        "  • r = p / (q · B)",
        "  • Denominator = q · B = (1.602 × 10⁻¹⁹ C) · 1.75 T = 2.8035 × 10⁻¹⁹ N·s/m",
        "  • r = (9.751 × 10⁻²⁰) / (2.8035 × 10⁻¹⁹) = 0.3478 meters ≈ 34.8 cm.",
        "",
        "Step 4: Clinical Engineering Application:",
        "  • A 35 cm radius (70 cm diameter) fits easily inside a hospital basement shielded vault with 1.5-meter concrete walls, enabling daily local synthesis of short-lived radiopharmaceuticals."
      ],
      pitfallTip: "At energies above ~20 MeV, relativistic mass increase (γ > 1) causes protons to fall out of phase with fixed-frequency RF voltage (the cyclotron resonance condition ω = qB/m breaks). High-energy machines must modulate RF frequency (Synchrocyclotrons) or vary magnetic sector geometry (Isochronous Cyclotrons)."
    },
    calculator: {
      type: "cyclotron_calc",
      title: "Cyclotron Orbit & Radioactive Decay Sizer",
      fields: [
        { id: "calc_b_t", label: "Magnetic Field B (T)", default: 1.8 },
        { id: "calc_k_mev", label: "Proton Kinetic Energy (MeV)", default: 18 },
        { id: "calc_t_half_min", label: "Half-Life t_½ (min)", default: 110 },
        { id: "calc_elapsed_min", label: "Elapsed Time (min)", default: 220 }
      ],
      compute: "(fields) => { const b = fields.calc_b_t; const k_mev = fields.calc_k_mev; const thalf = fields.calc_t_half_min; const telap = fields.calc_elapsed_min; const mp_c2 = 938.272; const gamma = 1 + (k_mev / mp_c2); const beta = Math.sqrt(1 - (1 / (gamma * gamma))); const c = 2.99792e8; const v = beta * c; const mp = 1.6726e-27; const q = 1.602e-19; const p = gamma * mp * v; const r_m = p / (q * b); const remaining_frac = Math.pow(0.5, telap / thalf); return [ { label: 'Beam Speed (v/c)', val: (beta * 100).toFixed(1) + ' % of light speed' }, { label: 'Lorentz Dilation (γ)', val: gamma.toFixed(4) }, { label: 'Extraction Orbit Radius', val: (r_m * 100).toFixed(1) + ' cm' }, { label: 'Radioactive Isotope Remaining', val: (remaining_frac * 100).toFixed(2) + ' %' } ]; }"
    }
  }
];
