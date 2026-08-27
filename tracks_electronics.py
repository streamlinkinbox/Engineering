# tracks_electronics.py
# Defines Track 3: DC Electronics, Track 4: AC Electronics, Track 5: Magnetism & Maxwell

from curriculum_base import make_track

def get_dc_electronics_track():
    lessons = [
        (
            "Voltage, Current & Electrical Power (V=IR, P=VI)", "Basic Circuit Laws",
            "The hydraulic pressure and flow analogy for electric potential and charge movement.",
            "A thin wire smokes and melts when carrying 10 Amps to a vehicle headlight because power loss P = I²R turns into destructive heat.",
            "Voltage is electric potential difference (Joules per Coulomb). Current is charge flow rate (Coulombs per second). Resistance opposes charge flow. Power dissipated as heat is P = V · I = I² · R.",
            [{"sym":"V","name":"Voltage","meaning":"Electric potential difference (Volts, V)"},{"sym":"I","name":"Current","meaning":"Charge flow rate (Amperes, A)"},{"sym":"R","name":"Resistance","meaning":"Opposition to current (Ohms, Ω)"}],
            [{"label":"Ohm's Law","math":"V = I · R","desc":"Linear relation in ohmic conductors"},{"label":"Joule's Heating Law","math":"P = V · I = I^2 · R","desc":"Electrical power dissipated as thermal heat"}],
            "rc_circuit",
            [{"id":"rc_resistance","label":"Resistance R","min":1,"max":100,"step":1,"val":24,"unit":"Ω"},{"id":"rc_vsupply","label":"Voltage V","min":1,"max":24,"step":1,"val":12,"unit":"V"}],
            [{"id":"dc1-p1","title":"Problem 1: Headlight Power","statement":"A 12V automotive bulb draws 5.0 Amps. What is its resistance and power?","options":[{"id":"a","label":"A) R = 2.4 Ω; Power = 60 Watts","correct":True},{"id":"b","label":"B) R = 60 Ω; Power = 2.4 Watts","correct":False}],"solution":["R = V / I = 12 / 5 = 2.4 Ω; P = V · I = 12 · 5 = 60 W."]}]
        ),
        (
            "Series & Parallel Resistors & Power Ratings", "Resistor Networks",
            "Combining resistors and choosing 1/4W vs 5W package sizes to prevent burnouts.",
            "Using parallel resistors to split high current and avoid exceeding the thermal wattage rating of tiny SMD surface-mount resistors.",
            "In series, currents are identical and resistances sum directly: R_eq = R1 + R2. In parallel, voltages are identical and conductances sum: 1/R_eq = 1/R1 + 1/R2.",
            [{"sym":"R_{eq}","name":"Equivalent Resistance","meaning":"Combined circuit resistance (Ω)"}],
            [{"label":"Parallel Resistor Formula","math":"\\frac{1}{R_{eq}} = \\frac{1}{R_1} + \\frac{1}{R_2}","desc":"Equivalent resistance is always smaller than the smallest branch"}],
            "rc_circuit",
            [{"id":"rc_resistance","label":"Branch R","min":10,"max":500,"step":10,"val":100,"unit":"Ω"}],
            [{"id":"dc2-p1","title":"Problem 1: Parallel Power Dissipation","statement":"Two 100 Ω resistors in parallel are connected across 10V. What is total power dissipated?","options":[{"id":"a","label":"A) 2.0 Watts (1.0 W in each resistor)","correct":True},{"id":"b","label":"B) 0.5 Watts","correct":False}],"solution":["R_eq = 100 / 2 = 50 Ω. P_tot = V² / R_eq = 100 / 50 = 2.0 W."]}]
        ),
        (
            "Capacitors: Electrostatic Energy Storage (Q = CV)", "Energy Storage",
            "How capacitors store electrons on dielectric-separated metal plates.",
            "Camera xenon flash tubes charging a 330V capacitor to release 50 Joules of light in 1 millisecond.",
            "A capacitor stores electric charge Q in an electrostatic field between conductors: Q = C · V. The stored potential energy is E = 1/2 C V².",
            [{"sym":"C","name":"Capacitance","meaning":"Charge storage capacity (Farads, F)"},{"sym":"Q","name":"Electric Charge","meaning":"Coulombs (C)"}],
            [{"label":"Capacitor Energy","math":"E = \\frac{1}{2} · C · V^2","desc":"Stored electrostatic energy in Joules"}],
            "rc_circuit",
            [{"id":"rc_capacitance","label":"Capacitance C","min":10,"max":1000,"step":50,"val":470,"unit":"µF"}],
            [{"id":"dc3-p1","title":"Problem 1: Energy in a Flash Capacitor","statement":"How much energy is stored in a 470 µF capacitor charged to 24V?","options":[{"id":"a","label":"A) 0.135 Joules","correct":True},{"id":"b","label":"B) 1.50 Joules","correct":False}],"solution":["E = 0.5 · (470e-6) · (24)² = 0.5 · 470e-6 · 576 = 0.1354 J."]}]
        ),
        (
            "RC Time Constant (τ = RC) & Transient Curves", "Transient Circuits",
            "The 63.2% rule of exponential charging curves in timing circuits.",
            "Microcontroller hardware reset pins using a 10k resistor and 1µF capacitor to hold the chip in reset during supply power-up.",
            "When charging through a resistor, capacitor voltage follows V(t) = V_0(1 - e^{-t/τ}). At t = 1τ, voltage reaches 63.2%. At t = 5τ, it reaches 99.3% (fully charged).",
            [{"sym":"τ","name":"Tau (Time Constant)","meaning":"τ = R · C in seconds (s)"}],
            [{"label":"Charging Equation","math":"V(t) = V_0 · (1 - e^{-t / \\tau})","desc":"Exponential transient response"}],
            "rc_circuit",
            [{"id":"rc_resistance","label":"Resistor R","min":1000,"max":50000,"step":1000,"val":10000,"unit":"Ω"},{"id":"rc_capacitance","label":"Capacitor C","min":1,"max":100,"step":5,"val":100,"unit":"µF"}],
            [{"id":"dc4-p1","title":"Problem 1: Calculating RC Charge Time","statement":"With R = 10 kΩ and C = 100 µF, what is τ, and when is it 99% charged?","options":[{"id":"a","label":"A) τ = 1.0 second; 99% charged at 5τ = 5.0 seconds","correct":True},{"id":"b","label":"B) τ = 10 seconds","correct":False}],"solution":["τ = 10,000 · 100e-6 = 1.0 s. Full charge occurs at 5τ = 5.0 s."]}]
        ),
        (
            "Power Rail Decoupling & Transients (I = C·dv/dt)", "Noise Suppression",
            "Why every digital IC requires a 0.1 µF ceramic capacitor right at its VCC pins.",
            "Microcontrollers crashing or rebooting spontaneously when adjacent inductive loads switch.",
            "When logic gates switch states in nanoseconds, rapid current spikes (di/dt) create inductive voltage drops V = L (di/dt) across PCB traces. A local ceramic bypass cap provides instant charge locally, clamping rail bounce.",
            [{"sym":"di/dt","name":"Current Slew Rate","meaning":"Rate of current change in Amps/second"}],
            [{"label":"Inductive Rail Bounce","math":"V_{spike} = L · \\frac{di}{dt}","desc":"Voltage glitch across trace parasitic inductance"}],
            "rc_circuit",
            [{"id":"rc_capacitance","label":"Bypass Cap C","min":0.01,"max":1.0,"step":0.01,"val":0.1,"unit":"µF"}],
            [{"id":"dc5-p1","title":"Problem 1: Inductive Spike Suppression","statement":"An IC switches 200 mA in 5 nanoseconds across 10 nH trace inductance. What voltage spike occurs without a capacitor?","options":[{"id":"a","label":"A) 0.40 Volts spike (V = L · di/dt)","correct":True},{"id":"b","label":"B) 0.001 Volts","correct":False}],"solution":["V = 10e-9 · (0.200 / 5e-9) = 0.40 V. A bypass capacitor eliminates this glitch!"]}]
        ),
        (
            "Kirchhoff's Current Law (KCL) & Nodal Analysis", "Circuit Conservation",
            "Total current entering a junction equals total current leaving.",
            "Analyzing multi-branch battery management systems (BMS) with solar and grid charging inputs.",
            "Conservation of electric charge dictates that charge cannot accumulate at an infinitesimal point node. Therefore, the algebraic sum of all currents at any circuit node must equal zero: Σ I = 0.",
            [{"sym":"Σ I","name":"Sum of Currents","meaning":"Net algebraic current entering/exiting node"}],
            [{"label":"Kirchhoff's Current Law","math":"\\sum I_{in} = \\sum I_{out}","desc":"Charge conservation at junctions"}],
            "wheatstone_bridge",
            [{"id":"wb_r1","label":"Branch R1","min":50,"max":500,"step":10,"val":200,"unit":"Ω"}],
            [{"id":"dc6-p1","title":"Problem 1: Junction Balance","statement":"Currents I1 = +3A and I2 = +5A enter a node. Branch 3 draws 2A out. What is I4?",
             "options":[{"id":"a","label":"A) I4 = 6A leaving the node","correct":True},{"id":"b","label":"B) I4 = 10A entering","correct":False}],"solution":["3 + 5 = 2 + I4 => I4 = 6 A leaving the node."]}]
        ),
        (
            "Kirchhoff's Voltage Law (KVL) & Mesh Loops", "Loop Potential",
            "The sum of voltages around any closed circuit loop equals zero.",
            "Calculating series LED current limiting resistors and transistor bias networks.",
            "Conservation of energy dictates that hiking in a complete loop back to your starting point results in zero net change in gravitational potential. Similarly, traversing any closed circuit loop gives Σ V = 0.",
            [{"sym":"Σ V","name":"Sum of Voltages","meaning":"Net voltage around closed loop"}],
            [{"label":"Kirchhoff's Voltage Law","math":"\\sum_{loop} V_k = 0","desc":"Energy conservation in closed loops"}],
            "wheatstone_bridge",
            [{"id":"wb_vs","label":"Loop Supply V_s","min":5,"max":24,"step":1,"val":12,"unit":"V"}],
            [{"id":"dc7-p1","title":"Problem 1: Series LED Resistor Sizing","statement":"A 12V supply powers a 2.0V red LED at 20 mA. What series resistor R is required?",
             "options":[{"id":"a","label":"A) 500 Ω (drops 10V at 20 mA)","correct":True},{"id":"b","label":"B) 600 Ω","correct":False}],"solution":["KVL: 12V - 2.0V - V_R = 0 => V_R = 10V. R = 10 / 0.020 = 500 Ω."]}]
        ),
        (
            "The Wheatstone Bridge: Reading Sensor Microstrains", "Differential Bridges",
            "Balancing voltages to measure milliohm resistance changes in load cells.",
            "Digital weighing scales and tire pressure sensors measuring micro-strain bending in metal beams.",
            "A Wheatstone bridge converts tiny fractional changes in resistance ΔR into a clean differential voltage V_out = V_s (ΔR / 4R), cancelling common-mode baseline offsets.",
            [{"sym":"ΔR","name":"Strain Resistance Change","meaning":"Fractional sensor change (Ω)"}],
            [{"label":"Bridge Differential Voltage","math":"V_{out} \\approx V_s · \\frac{\\Delta R}{4R}","desc":"Linear sensitivity relation for small strains"}],
            "wheatstone_bridge",
            [{"id":"wb_strain","label":"Gauge ΔR (Ω)","min":-2,"max":2,"step":0.1,"val":0.7,"unit":"Ω"}],
            [{"id":"dc8-p1","title":"Problem 1: Bridge Output Voltage","statement":"In a 350 Ω bridge with 10V supply, one gauge increases by 0.70 Ω. What is V_out?",
             "options":[{"id":"a","label":"A) 5.0 mV (V_s · ΔR / 4R)","correct":True},{"id":"b","label":"B) 50 mV","correct":False}],"solution":["V_out ≈ 10 · (0.70 / (4 · 350)) = 10 · (0.70 / 1400) = 0.005 V = 5.0 mV."]}]
        ),
        (
            "Diodes, Rectification & Flyback Protection", "Semiconductor Basics",
            "One-way valves for electric current and clamping inductive kickback spikes.",
            "Relay driver transistors blowing up unless protected by a reverse-biased flyback diode across the coil.",
            "A PN junction diode conducts when forward biased (V > 0.7V for silicon) and blocks reverse current. When an inductor is switched off, a flyback diode provides a recirculation path for current, clamping inductive kickback.",
            [{"sym":"V_f","name":"Forward Voltage Drop","meaning":"~0.7V for silicon, ~0.3V for Schottky"}],
            [{"label":"Diode Shockley Equation","math":"I = I_s · (e^{\\frac{V}{n V_T}} - 1)","desc":"Exponential current conduction"}],
            "mosfet_opamp",
            [{"id":"mos_vgs","label":"Bias Voltage","min":0,"max":5,"step":0.1,"val":3.3,"unit":"V"}],
            [{"id":"dc9-p1","title":"Problem 1: Flyback Diode Function","statement":"When an electromagnetic solenoid is suddenly switched off, what does the flyback diode do?",
             "options":[{"id":"a","label":"A) Recirculates current through coil, clamping reverse voltage to ~0.7V","correct":True},{"id":"b","label":"B) Cuts off battery power","correct":False}],"solution":["It clamps the collapsing magnetic field's high-voltage spike, saving the driver transistor."]}]
        ),
        (
            "Power MOSFETs as High-Efficiency Switches", "Power Transistors",
            "Switching 20A loads with 3.3V GPIOs with milliohm R_DS(on).",
            "Controlling electric scooter brushless motors with 98% efficiency without heat sinks.",
            "A MOSFET is a voltage-controlled switch. When gate voltage V_GS exceeds threshold, an inversion channel forms with resistance of only milliohms (R_DS(on)). Conduction power loss is P = I_D² · R_DS(on).",
            [{"sym":"R_{DS(on)}","name":"On-Resistance","meaning":"Drain-source channel resistance (mΩ)"},{"sym":"V_{GS}","name":"Gate-Source Voltage","meaning":"Control drive voltage (V)"}],
            [{"label":"MOSFET Conduction Power Loss","math":"P_{loss} = I_D^2 · R_{DS(on)}","desc":"Thermal heat dissipation"}],
            "mosfet_opamp",
            [{"id":"mos_load_i","label":"Load Current I_D (A)","min":1,"max":30,"step":1,"val":15,"unit":"A"},{"id":"mos_rds","label":"R_DS(on) (mΩ)","min":2,"max":50,"step":1,"val":10,"unit":"mΩ"}],
            [{"id":"dc10-p1","title":"Problem 1: MOSFET Power Loss","statement":"A MOSFET with R_DS(on) = 10 mΩ switches 15 Amps. What is its heat dissipation?",
             "options":[{"id":"a","label":"A) 2.25 Watts (P = I² R)","correct":True},{"id":"b","label":"B) 150 Watts","correct":False}],"solution":["P = (15)² · 0.010 = 225 · 0.010 = 2.25 W."]}]
        )
    ]
    return make_track(
        "electronics_dc", "DC Electronics & Hardware Design", "⚡", "Hardware",
        "Ohm's law, resistor networks, capacitor charge curves, KVL/KCL, and MOSFET switching.",
        "Capstone Project: Regulated 5V/3.3V Power Distribution Board",
        "Design an embedded power stage converting 12V automotive battery input down to clean 5V and 3.3V rails with decoupling, reverse-polarity diode protection, and a 15A MOSFET switch.",
        [{"label":"Output Ripple","req":"<= 20 mV"},{"label":"MOSFET Heat Loss","req":"<= 2.5 W"},{"label":"Efficiency","req":">= 88%"}],
        [{"id":"cap_dc_curr","label":"Rated Current (A)","min":5,"max":25,"step":1,"val":15,"unit":"A"},{"id":"cap_dc_vdrop","label":"LDO Headroom (V)","min":0.5,"max":3.0,"step":0.1,"val":1.2,"unit":"V"}],
        lessons
    )

def get_ac_electronics_track():
    lessons = [
        (
            "AC Sine Waves & RMS Voltage (V_rms = V_p / √2)", "AC Fundamentals",
            "Why household 120V/230V AC wall outlets actually peak at 170V/325V.",
            "Heating elements, light bulbs, and fuses respond to RMS effective heating power, not peak voltage.",
            "An AC sinusoidal voltage alternates polarity. Root-Mean-Square (RMS) voltage represents the equivalent DC voltage that delivers identical heating power to a resistive load: V_rms = V_peak / √2.",
            [{"sym":"V_{rms}","name":"RMS Voltage","meaning":"Effective DC-equivalent heating voltage"},{"sym":"V_{peak}","name":"Peak Amplitude","meaning":"Maximum voltage crest"}],
            [{"label":"RMS Voltage Relation","math":"V_{rms} = \\frac{V_{peak}}{\\sqrt{2}} \\approx 0.7071 · V_{peak}","desc":"For pure sinusoidal AC waves"}],
            "rlc_resonance",
            [{"id":"rlc_freq","label":"Frequency f (Hz)","min":50,"max":1000,"step":50,"val":220,"unit":"Hz"}],
            [{"id":"ac1-p1","title":"Problem 1: Calculating Peak AC Voltage","statement":"A 120V AC wall outlet has what peak voltage V_peak?",
             "options":[{"id":"a","label":"A) 169.7 Volts (120 · √2)","correct":True},{"id":"b","label":"B) 120 Volts","correct":False}],"solution":["V_peak = 120 · 1.4142 = 169.7 V."]}]
        ),
        (
            "The Imaginary Unit in Engineering: Why j = √-1", "Complex Numbers",
            "Using j instead of i to prevent confusion with electric current i(t).",
            "Multiplying a signal by j represents a 90° counter-clockwise rotation in the complex phasor plane.",
            "Electrical engineers use j = √-1 because the symbol 'i' is already reserved for time-varying electrical current i(t). Multiplying by j rotates a phasor 90° forward in phase.",
            [{"sym":"j","name":"Imaginary Unit","meaning":"j = √-1 (j² = -1)"}],
            [{"label":"Euler's Phasor Formula","math":"e^{j\\theta} = \\cos\\theta + j\\sin\\theta","desc":"Cartesian to polar conversion"}],
            "rlc_resonance",
            [{"id":"rlc_res","label":"Resistance R","min":5,"max":100,"step":5,"val":20,"unit":"Ω"}],
            [{"id":"ac2-p1","title":"Problem 1: Multiplying by j","statement":"What does multiplying a sinusoidal voltage signal by j do geometrically?",
             "options":[{"id":"a","label":"A) Shifts its phase forward by 90 degrees","correct":True},{"id":"b","label":"B) Doubles its frequency","correct":False}],"solution":["j = 1 ∠ 90°. Multiplying rotates the phasor by +90° in the complex plane."]}]
        ),
        (
            "Capacitive Reactance (X_C = 1/ωC) & -90° Phase Lag", "Capacitors in AC",
            "Why capacitors block DC (0 Hz) but pass high frequency RF signals freely.",
            "Audio tone controls bleeding high-frequency treble hiss to ground while preserving deep bass.",
            "In AC, a capacitor opposes current with reactance X_C = 1/(2π f C). Voltage lags current by 90° because charge must accumulate before voltage builds (ELI the ICE man).",
            [{"sym":"X_C","name":"Capacitive Reactance","meaning":"X_C = 1 / (ω · C) in Ohms (Ω)"}],
            [{"label":"Capacitive Reactance Formula","math":"X_C = \\frac{1}{2\\pi · f · C}","desc":"Drops as frequency rises"}],
            "rlc_resonance",
            [{"id":"rlc_cap","label":"Capacitance C","min":0.1,"max":20,"step":0.5,"val":10,"unit":"µF"}],
            [{"id":"ac3-p1","title":"Problem 1: Reactance at 1 kHz","statement":"What is the reactance of a 10 µF capacitor at 1,000 Hz?",
             "options":[{"id":"a","label":"A) 15.9 Ω","correct":True},{"id":"b","label":"B) 159 Ω","correct":False}],"solution":["X_C = 1 / (2π · 1000 · 10e-6) = 15.915 Ω."]}]
        ),
        (
            "Inductive Reactance (X_L = ωL) & +90° Phase Lead", "Inductors in AC",
            "Why inductors pass DC freely but choke out high-frequency AC ripple.",
            "Ferrite choke beads on USB cables suppressing megahertz radio frequency interference.",
            "An inductor opposes changes in current by inducing counter-EMF. Inductive reactance X_L = 2π f L rises linearly with frequency. Voltage leads current by 90°.",
            [{"sym":"X_L","name":"Inductive Reactance","meaning":"X_L = ω · L in Ohms (Ω)"}],
            [{"label":"Inductive Reactance Formula","math":"X_L = 2\\pi · f · L","desc":"Rises with frequency"}],
            "rlc_resonance",
            [{"id":"rlc_ind","label":"Inductance L","min":5,"max":200,"step":5,"val":50,"unit":"mH"}],
            [{"id":"ac4-p1","title":"Problem 1: Inductor Reactance at 60 Hz","statement":"What is the reactance of a 50 mH inductor at 60 Hz?",
             "options":[{"id":"a","label":"A) 18.8 Ω","correct":True},{"id":"b","label":"B) 300 Ω","correct":False}],"solution":["X_L = 2π · 60 · 0.050 = 18.85 Ω."]}]
        ),
        (
            "Complex Impedance (Z = R + jX) & Impedance Triangle", "AC Opposition",
            "Combining resistance and reactance via Pythagoras in the complex plane.",
            "Impedance matching in 50 Ω RF coaxial cables and audio transmission lines to prevent signal reflection.",
            "Total AC opposition is Impedance Z = R + j(X_L - X_C). Magnitude is |Z| = √(R² + X²). The phase angle θ = arctan(X/R) determines power factor.",
            [{"sym":"Z","name":"Impedance","meaning":"Complex AC opposition: |Z| ∠ θ (Ω)"}],
            [{"label":"Total Impedance Magnitude","math":"|Z| = \\sqrt{R^2 + (X_L - X_C)^2}","desc":"Hypotenuse of the impedance triangle"}],
            "rlc_resonance",
            [{"id":"rlc_res","label":"Resistor R","min":10,"max":100,"step":5,"val":30,"unit":"Ω"}],
            [{"id":"ac5-p1","title":"Problem 1: Total Impedance Magnitude","statement":"A circuit has R = 30 Ω and net reactance X = 40 Ω. What is |Z|?",
             "options":[{"id":"a","label":"A) 50 Ω (√(30² + 40²))","correct":True},{"id":"b","label":"B) 70 Ω","correct":False}],"solution":["|Z| = √(900 + 1600) = √2500 = 50 Ω."]}]
        ),
        (
            "Rotating Phasors & Polar Form (V = V_0 ∠ θ)", "Phasor Math",
            "Transforming difficult differential equations into simple algebra.",
            "Power grid synchronizers measuring phase angle difference before closing generator circuit breakers.",
            "A phasor represents a sinusoidal wave as a vector rotating in the complex plane at angular frequency ω. Complex arithmetic replaces differential calculus: V = I · Z.",
            [{"sym":"∠ θ","name":"Phase Angle","meaning":"Angular displacement in degrees or radians"}],
            [{"label":"Phasor Ohm's Law","math":"\\hat{V} = \\hat{I} · Z","desc":"Algebraic circuit analysis"}],
            "rlc_resonance",
            [{"id":"rlc_res","label":"Resistance R","min":10,"max":100,"step":5,"val":20,"unit":"Ω"}],
            [{"id":"ac6-p1","title":"Problem 1: Phasor Voltage Calculation","statement":"Current I = 2 ∠ -30° A flows through Z = 10 ∠ 45° Ω. What is voltage V?",
             "options":[{"id":"a","label":"A) V = 20 ∠ +15° Volts","correct":True},{"id":"b","label":"B) V = 20 ∠ -75° Volts","correct":False}],"solution":["V = I · Z = (2 · 10) ∠ (-30° + 45°) = 20 ∠ 15° V."]}]
        ),
        (
            "Real Power (W), Reactive Power (VAR) & Power Factor", "Power Engineering",
            "Why factories install giant capacitor banks to keep Power Factor >= 0.95.",
            "Industrial motors drawing useless reactive current that overheats transformers without doing mechanical work.",
            "Real power P (Watts) does useful work. Reactive power Q (Volt-Amperes Reactive) sloshes back and forth sustaining magnetic fields. Power Factor cos(φ) = P / S.",
            [{"sym":"cos(φ)","name":"Power Factor","meaning":"Ratio of real power to apparent power: P / S"}],
            [{"label":"Apparent Power Triangle","math":"S = \\sqrt{P^2 + Q^2} = V_{rms} · I_{rms}","desc":"Combined power in Volt-Amperes (VA)"}],
            "rlc_resonance",
            [{"id":"rlc_res","label":"Load R","min":10,"max":100,"step":5,"val":40,"unit":"Ω"}],
            [{"id":"ac7-p1","title":"Problem 1: Calculating Power Factor","statement":"A factory consumes 80 kW real power and 60 kVAR reactive power. What is its Power Factor?",
             "options":[{"id":"a","label":"A) PF = 0.80 (cos φ = 80 / 100)","correct":True},{"id":"b","label":"B) PF = 1.00","correct":False}],"solution":["S = √(80² + 60²) = 100 kVA. PF = 80 / 100 = 0.80."]}]
        ),
        (
            "Passive RC Low-Pass & High-Pass Filters", "Frequency Filtering",
            "The -3 dB cutoff frequency f_c = 1 / (2πRC) where output power drops by half.",
            "Separating deep bass frequencies from treble in loudspeaker crossover networks.",
            "A low-pass filter passes frequencies below cutoff f_c = 1/(2πRC) and attenuates higher frequencies by 20 dB per decade. A high-pass filter reverses the resistor and capacitor positions.",
            [{"sym":"f_c","name":"Cutoff Frequency","meaning":"Half-power (-3 dB) frequency threshold"}],
            [{"label":"Cutoff Frequency Formula","math":"f_c = \\frac{1}{2\\pi · R · C}","desc":"Standard RC filter cutoff"}],
            "rc_circuit",
            [{"id":"rc_resistance","label":"Resistor R","min":100,"max":10000,"step":100,"val":1000,"unit":"Ω"},{"id":"rc_capacitance","label":"Capacitor C","min":0.1,"max":10,"step":0.1,"val":1.0,"unit":"µF"}],
            [{"id":"ac8-p1","title":"Problem 1: Filter Cutoff Sizing","statement":"With R = 1.0 kΩ and C = 0.1 µF, what is cutoff frequency f_c?",
             "options":[{"id":"a","label":"A) 1,591 Hz (1.59 kHz)","correct":True},{"id":"b","label":"B) 150 Hz","correct":False}],"solution":["f_c = 1 / (2π · 1000 · 0.1e-6) = 1 / (6.283e-4) = 1,591.5 Hz."]}]
        ),
        (
            "Series & Parallel RLC Resonance (f_0 = 1 / 2π√LC)", "Tuned Circuits",
            "Tuning into radio stations by canceling inductive and capacitive reactances.",
            "AM and FM radio tuners selecting one specific broadcast frequency while completely rejecting adjacent channels.",
            "At resonance, X_L = X_C. The reactances cancel out, leaving pure resistance R. In series RLC, impedance reaches minimum; in parallel, impedance reaches maximum.",
            [{"sym":"f_0","name":"Resonant Frequency","meaning":"Frequency where X_L = X_C (Hz)"}],
            [{"label":"Resonant Frequency Formula","math":"f_0 = \\frac{1}{2\\pi · \\sqrt{L · C}}","desc":"Undamped natural LC resonance"}],
            "rlc_resonance",
            [{"id":"rlc_ind","label":"Inductance L","min":10,"max":200,"step":10,"val":100,"unit":"mH"},{"id":"rlc_cap","label":"Capacitance C","min":0.1,"max":20,"step":0.5,"val":2.5,"unit":"µF"}],
            [{"id":"ac9-p1","title":"Problem 1: AM Radio Tank Sizing","statement":"An LC tank has L = 100 µH and C = 250 pF. What is resonant frequency f_0?",
             "options":[{"id":"a","label":"A) 1.007 MHz (AM Broadcast Band)","correct":True},{"id":"b","label":"B) 100 kHz","correct":False}],"solution":["f_0 = 1 / (2π · √(100e-6 · 250e-12)) = 1,006,584 Hz ≈ 1.01 MHz."]}]
        ),
        (
            "Op-Amps: The Golden Rules & Active Filters", "Operational Amplifiers",
            "Infinite input impedance and negative feedback virtual short: V+ = V-.",
            "Conditioning low-voltage thermocouple sensors with high common-mode noise rejection.",
            "Golden Rules: (1) Inputs draw zero current (I+ = I- = 0). (2) Negative feedback forces V- = V+. Active filters use op-amps to filter signals without signal attenuation.",
            [{"sym":"A_v","name":"Voltage Gain","meaning":"Output voltage amplitude / input voltage amplitude"}],
            [{"label":"Non-Inverting Op-Amp Gain","math":"V_{out} = V_{in} · \\left(1 + \\frac{R_f}{R_{in}}\\right)","desc":"Stable active amplification"}],
            "mosfet_opamp",
            [{"id":"op_rf","label":"Feedback R_f","min":10,"max":100,"step":5,"val":90,"unit":"kΩ"},{"id":"op_r1","label":"Input R_1","min":1,"max":20,"step":1,"val":10,"unit":"kΩ"}],
            [{"id":"ac10-p1","title":"Problem 1: Non-Inverting Op-Amp Gain","statement":"With R_f = 90 kΩ and R_in = 10 kΩ, what is non-inverting gain A_v?",
             "options":[{"id":"a","label":"A) Gain = 10× (1 + 90/10)","correct":True},{"id":"b","label":"B) Gain = 9×","correct":False}],"solution":["A_v = 1 + (90 / 10) = 1 + 9 = 10×."]}]
        )
    ]
    return make_track(
        "electronics_ac", "AC Electronics, Impedance & Filters", "📻", "AC Signals",
        "Complex numbers j=√-1, capacitive/inductive reactance, phasors, resonance, and active op-amp filters.",
        "Capstone Project: Hi-Fi 3-Way Audio Crossover & Buffer Filter",
        "Design a precision 3-way loudspeaker crossover splitting an audio signal into Woofer (<500 Hz), Midrange (500 Hz - 4 kHz), and Tweeter (>4 kHz) with unity-gain op-amp buffers.",
        [{"label":"Woofer Cutoff","req":"480 - 520 Hz"},{"label":"Tweeter Cutoff","req":"3.8 - 4.2 kHz"},{"label":"Passband Ripple","req":"<= 1.0 dB"}],
        [{"id":"cap_ac_r1","label":"Filter R1 (kΩ)","min":1,"max":20,"step":0.5,"val":10,"unit":"kΩ"},{"id":"cap_ac_c1","label":"Filter C1 (nF)","min":1,"max":100,"step":1,"val":32,"unit":"nF"}],
        lessons
    )

def get_magnetism_track():
    lessons = [
        (
            "Magnetic Fields & Flux Density B", "Magnetism Basics",
            "Magnetic field lines, dipole moments, and permanent magnets.",
            "Neodymium N52 permanent magnets generating 1.4 Tesla fields inside electric vehicle motors.",
            "Magnetic fields are vector fields created by moving electric charges or electron spin dipoles. Flux density B is measured in Teslas (T). Field lines always point from North to South externally.",
            [{"sym":"B","name":"Magnetic Flux Density","meaning":"Field strength in Teslas (T)"}],
            [{"label":"Magnetic Dipole Moment","math":"\\tau = \\mathbf{m} \\times \\mathbf{B}","desc":"Torque on magnetic dipole"}],
            "faraday_induction",
            [{"id":"mag_bfield","label":"Magnet Strength B","min":0.1,"max":2.0,"step":0.1,"val":1.2,"unit":"T"}],
            [{"id":"em1-p1","title":"Problem 1: Neodymium vs Earth Field","statement":"Earth's field is ~50 µT. How many times stronger is a 1.2 T neodymium magnet?",
             "options":[{"id":"a","label":"A) 24,000 times stronger!","correct":True},{"id":"b","label":"B) 100 times","correct":False}],"solution":["Ratio = 1.2 / (50e-6) = 24,000×."]}]
        ),
        (
            "Magnetic Flux (Φ_B = ∫ B · dA)", "Flux Linkage",
            "Measuring total magnetic field lines penetrating a coil surface area.",
            "Transformers concentrating magnetic flux through laminated silicon steel cores to minimize leakage.",
            "Magnetic flux Φ_B represents the surface integral of field B perpendicular to area A: Φ_B = B · A · cos(θ). It is measured in Webers (Wb; 1 Wb = 1 T·m²).",
            [{"sym":"Φ_B","name":"Magnetic Flux","meaning":"Field lines through surface (Webers, Wb)"}],
            [{"label":"Magnetic Flux Equation","math":"\\Phi_B = B · A · \\cos\\theta","desc":"Maximum when perpendicular"}],
            "faraday_induction",
            [{"id":"mag_bfield","label":"Field B (T)","min":0.1,"max":2.0,"step":0.1,"val":0.5,"unit":"T"}],
            [{"id":"em2-p1","title":"Problem 1: Calculating Magnetic Flux","statement":"A field of B = 0.5 T passes perpendicular through a coil of area A = 0.04 m². What is Φ_B?",
             "options":[{"id":"a","label":"A) 0.020 Webers (Wb)","correct":True},{"id":"b","label":"B) 12.5 Wb","correct":False}],"solution":["Φ_B = B · A = 0.5 · 0.04 = 0.020 Wb."]}]
        ),
        (
            "Gauss's Law for Electricity (∇ · E = ρ/ε_0)", "Maxwell Eq 1",
            "Electric charges are the physical sources and sinks of electric fields.",
            "Electric field divergence leaving positive protons and terminating on negative electrons.",
            "Gauss's Law states that net electric flux through any closed surface equals total enclosed charge divided by permittivity ε_0. In differential form: ∇ · E = ρ / ε_0.",
            [{"sym":"∇ · E","name":"Divergence of E","meaning":"Outward flux per unit volume (C/m³ / (F/m))"}],
            [{"label":"Gauss's Law (Differential)","math":"\\nabla \\cdot \\mathbf{E} = \\frac{\\rho}{\\varepsilon_0}","desc":"Charges create electric divergence"}],
            "maxwell_wave",
            [{"id":"em_amp","label":"E-Field Amplitude","min":10,"max":100,"step":5,"val":50,"unit":"V/m"}],
            [{"id":"em3-p1","title":"Problem 1: Divergence in Free Space","statement":"What is the divergence ∇ · E in free space where charge density ρ = 0?",
             "options":[{"id":"a","label":"A) ∇ · E = 0 (Field lines cannot start or end in empty space)","correct":True},{"id":"b","label":"B) Infinite","correct":False}],"solution":["Without free charge (ρ = 0), divergence is identically zero."]}]
        ),
        (
            "Gauss's Law for Magnetism (∇ · B = 0)", "Maxwell Eq 2",
            "No magnetic monopoles exist in the universe.",
            "If you cut a bar magnet in half, you never isolate a North pole; you get two smaller dipoles!",
            "Because there are no isolated magnetic charges (monopoles), magnetic field lines never start or stop; they always form continuous closed loops: ∇ · B = 0.",
            [{"sym":"∇ · B","name":"Divergence of B","meaning":"Always exactly ZERO everywhere"}],
            [{"label":"Gauss's Law for Magnetism","math":"\\nabla \\cdot \\mathbf{B} = 0","desc":"Magnetic lines form closed continuous loops"}],
            "maxwell_wave",
            [{"id":"em_amp","label":"Field Strength","min":10,"max":100,"step":5,"val":50,"unit":""}],
            [{"id":"em4-p1","title":"Problem 1: Meaning of ∇ · B = 0","statement":"What does ∇ · B = 0 physically guarantee about magnetic field lines?",
             "options":[{"id":"a","label":"A) Magnetic lines always form continuous closed loops","correct":True},{"id":"b","label":"B) Magnetism is zero","correct":False}],"solution":["Zero divergence proves magnetic lines have no beginning or end points; loops only."]}]
        ),
        (
            "Faraday's Law of Induction (∇ × E = -∂B/∂t)", "Maxwell Eq 3",
            "A changing magnetic field curls an electric field to drive current.",
            "Electric power generators spinning copper coils in dams and wind turbines.",
            "Whenever magnetic flux through a loop changes over time, an Electromotive Force (EMF) is induced: EMF = -N (dΦ/dt). In differential form: ∇ × E = -∂B/∂t.",
            [{"sym":"∇ × E","name":"Curl of E","meaning":"Circulating electric field density (V/m²)"}],
            [{"label":"Faraday's Law of Induction","math":"\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t}","desc":"Changing B generates curling E"}],
            "faraday_induction",
            [{"id":"mag_turns","label":"Coil Turns N","min":10,"max":500,"step":10,"val":100,"unit":"turns"}],
            [{"id":"em5-p1","title":"Problem 1: Generator Induced EMF","statement":"Magnetic flux drops by 0.10 Wb in 0.02 seconds through a 100-turn coil. What EMF is induced?",
             "options":[{"id":"a","label":"A) 500 Volts (N · ΔΦ / Δt)","correct":True},{"id":"b","label":"B) 5.0 Volts","correct":False}],"solution":["EMF = 100 · (0.10 / 0.02) = 100 · 5 = 500 V."]}]
        ),
        (
            "Lenz's Law & Eddy Current Braking", "Magnetic Inertia",
            "Nature resists changing magnetic states.",
            "Roller coasters stopping smoothly using copper fins dropping between permanent magnets with zero friction or pads.",
            "The minus sign in Faraday's law represents Lenz's Law: induced currents flow in whatever direction creates a secondary magnetic field that opposes the change that created it.",
            [{"sym":"-","name":"Lenz Negative Sign","meaning":"Indicates reactive opposition to change"}],
            [{"label":"Lenz's Law Principle","math":"\\mathcal{E} = -\\frac{d\\Phi_B}{dt}","desc":"Opposes flux variation"}],
            "faraday_induction",
            [{"id":"mag_speed","label":"Magnet Velocity v","min":0.1,"max":5.0,"step":0.1,"val":2.0,"unit":"m/s"}],
            [{"id":"em6-p1","title":"Problem 1: Magnet in Copper Pipe","statement":"When a magnet falls through a copper pipe, why does it fall at a slow, constant speed?",
             "options":[{"id":"a","label":"A) Induced eddy currents create a field that repels the magnet upward","correct":True},{"id":"b","label":"B) Copper is sticky","correct":False}],"solution":["Lenz's law: induced circulating currents create an opposing magnetic field that counters the motion."]}]
        ),
        (
            "Ampère's Circuital Law & Solenoid Fields", "Current-Generated Magnetism",
            "Electric currents create looping magnetic fields around conductors.",
            "Magnetic Resonance Imaging (MRI) superconducting coils generating 3.0 Tesla magnetic fields.",
            "Ampère's law states that line integral of B around a closed loop equals μ_0 times enclosed electric current: ∮ B · dl = μ_0 I_enc. Inside a long solenoid, B = μ_0 n I.",
            [{"sym":"μ_0","name":"Vacuum Permeability","meaning":"4π × 10⁻⁷ H/m"}],
            [{"label":"Solenoid Magnetic Field","math":"B = \\mu_0 · n · I","desc":"Uniform field inside tightly wound coil"}],
            "faraday_induction",
            [{"id":"mag_turns","label":"Turns / meter","min":100,"max":2000,"step":100,"val":1000,"unit":"n"}],
            [{"id":"em7-p1","title":"Problem 1: Solenoid Field Strength","statement":"A solenoid with 1,000 turns/m carries 5.0 Amps in air. What is internal field B?",
             "options":[{"id":"a","label":"A) B = 6.28 mT","correct":True},{"id":"b","label":"B) 100 T","correct":False}],"solution":["B = 4π×10⁻⁷ · 1000 · 5 = 0.00628 T = 6.28 mT."]}]
        ),
        (
            "Maxwell's Displacement Current (∂E/∂t)", "Maxwell Eq 4",
            "A changing electric field creates a magnetic field.",
            "Completing the mathematical puzzle of capacitor charging currents and unifying electromagnetism.",
            "Maxwell added the term μ_0 ε_0 (∂E/∂t) to Ampère's Law, proving that changing electric fields generate curling magnetic fields even across vacuum gaps where no physical charges flow.",
            [{"sym":"∂E/∂t","name":"Displacement Term","meaning":"Time rate of change of electric field"}],
            [{"label":"Ampère-Maxwell Law","math":"\\nabla \\times \\mathbf{B} = \\mu_0 \\mathbf{J} + \\mu_0 \\varepsilon_0 \\frac{\\partial \\mathbf{E}}{\\partial t}","desc":"Currents and changing E curl B"}],
            "maxwell_wave",
            [{"id":"em_freq","label":"Frequency (GHz)","min":0.5,"max":4.0,"step":0.1,"val":1.5,"unit":"GHz"}],
            [{"id":"em8-p1","title":"Problem 1: Why Add Displacement Current?","statement":"Why did Maxwell add displacement current to Ampère's Law?",
             "options":[{"id":"a","label":"A) To preserve charge conservation across capacitor plates","correct":True},{"id":"b","label":"B) To increase voltage","correct":False}],"solution":["Between capacitor plates, no charges flow across the vacuum gap; changing E acts as a virtual displacement current that generates B!"]}]
        ),
        (
            "EM Wave Propagation at Light Speed (c = 1/√μ_0 ε_0)", "Wave Derivation",
            "Unifying electricity, magnetism, and light into one self-propagating wave equation.",
            "Wi-Fi, radar, cell phones, and sunlight traveling at 300,000 km/s through deep space vacuum.",
            "Combining Faraday's law and Ampère-Maxwell law in vacuum yields the wave equation ∇²E = (1/c²) ∂²E/∂t², where wave speed is c = 1/√(μ_0 ε_0) ≈ 3.0 × 10⁸ m/s.",
            [{"sym":"c","name":"Speed of Light","meaning":"299,792,458 m/s in vacuum"}],
            [{"label":"Speed of Light Formula","math":"c = \\frac{1}{\\sqrt{\\mu_0 · \\varepsilon_0}}","desc":"Derived directly from vacuum permeability and permittivity!"}],
            "maxwell_wave",
            [{"id":"em_freq","label":"Frequency (GHz)","min":0.5,"max":3.0,"step":0.1,"val":1.5,"unit":"GHz"}],
            [{"id":"em9-p1","title":"Problem 1: Calculating Speed of Light","statement":"Using μ_0 = 4π×10⁻⁷ and ε_0 = 8.854×10⁻¹², calculate wave speed c.",
             "options":[{"id":"a","label":"A) 2.998 × 10⁸ m/s (The Speed of Light!)","correct":True},{"id":"b","label":"B) 343 m/s","correct":False}],"solution":["c = 1 / √(4π×10⁻⁷ · 8.854×10⁻¹²) = 299,792,458 m/s."]}]
        ),
        (
            "Lorentz Force & Motor Torque (F = I(L × B))", "Electromechanical Power",
            "How magnetic fields exert mechanical force on current-carrying conductors.",
            "Electric vehicles delivering 500 N·m of instant acceleration torque.",
            "A charge q moving with velocity v in magnetic field B experiences Lorentz force F = q(v × B). For a wire of length L carrying current I: F = I (L × B). In a motor, this generates continuous rotor torque.",
            [{"sym":"F","name":"Lorentz Force","meaning":"Motor force in Newtons (N)"}],
            [{"label":"Conductor Lorentz Force","math":"\\mathbf{F} = I · (\\mathbf{L} \\times \\mathbf{B})","desc":"Force perpendicular to both current and magnetic field"}],
            "faraday_induction",
            [{"id":"mag_bfield","label":"Magnetic Field B","min":0.5,"max":2.0,"step":0.1,"val":1.5,"unit":"T"}],
            [{"id":"em10-p1","title":"Problem 1: Motor Force on a Wire","statement":"A 0.20m wire carries 10A perpendicular to a 1.5 T field. What force is exerted on the wire?",
             "options":[{"id":"a","label":"A) 3.0 Newtons (F = I · L · B)","correct":True},{"id":"b","label":"B) 30 Newtons","correct":False}],"solution":["F = 10 · 0.20 · 1.5 = 3.0 N."]}]
        )
    ]
    return make_track(
        "mag_maxwell", "Electromagnetism & Maxwell's Equations", "🧲", "Field Theory",
        "Magnetic flux, Gauss's laws, Faraday induction, Lenz's law, Ampere-Maxwell displacement current, and motor torque.",
        "Capstone Project: High-Efficiency Brushless DC Motor Stator Sizer",
        "Design the stator coil windings (turns N, wire gauge, slot area) and permanent magnet rotor strength to produce 15 N·m of continuous torque at 3,000 RPM with <50W copper resistive loss.",
        [{"label":"Stator Output Torque","req":">= 15.0 N·m"},{"label":"Copper Resistive Loss","req":"<= 50.0 W"},{"label":"Back-EMF Constant","req":"0.045 - 0.055 V/(rad/s)"}],
        [{"id":"cap_mag_turns","label":"Turns / Slot","min":10,"max":80,"step":2,"val":36,"unit":"turns"},{"id":"cap_mag_wire","label":"Wire Gauge (mm²)","min":0.5,"max":3.0,"step":0.1,"val":1.5,"unit":"mm²"}],
        lessons
    )
