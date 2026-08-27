# tracks_waves_quantum.py
# Defines Track 6: Sound, Waves & Optics and Track 7: Quantum Theory & Nanotechnology

from curriculum_base import make_track

def get_waves_optics_track():
    lessons = [
        (
            "Wave Speed, Frequency & Wavelength (v = f·λ)", "Wave Kinematics",
            "The universal relationship governing all acoustic, optical, and electromagnetic waves.",
            "Why deep bass notes travel through reinforced concrete walls while high treble is blocked.",
            "A wave transmits energy through space without permanently transporting matter. Wave speed v = f · λ is a constant property of the medium.",
            [{"sym":"v","name":"Wave Speed","meaning":"Propagation velocity in medium (m/s)"},{"sym":"f","name":"Frequency","meaning":"Cycles per second (Hz)"},{"sym":"λ","name":"Wavelength","meaning":"Distance between crests (m)"}],
            [{"label":"Universal Wave Equation","math":"v = f · \\lambda","desc":"Speed equals frequency times wavelength"}],
            "sound_optics",
            [{"id":"opt_angle","label":"Angle θ","min":10,"max":80,"step":5,"val":45,"unit":"°"}],
            [{"id":"w1-p1","title":"Problem 1: Sound Wavelength","statement":"A sound wave at 440 Hz (Concert Pitch A4) travels in air at 343 m/s. What is its wavelength λ?",
             "options":[{"id":"a","label":"A) 0.780 meters (78 cm)","correct":True},{"id":"b","label":"B) 4.40 meters","correct":False}],"solution":["λ = v / f = 343 / 440 = 0.7795 m ≈ 78 cm."]}]
        ),
        (
            "Sound Pressure Level & The Decibel Scale (dB SPL)", "Acoustics",
            "Why human hearing is measured logarithmically across 6 orders of magnitude.",
            "OSHA industrial noise regulations limiting 8-hour worker exposure to 85 dBA.",
            "Because the human ear senses pressures from 20 µPa to 20 Pa (a factor of 1,000,000!), engineers use decibels: SPL = 20 log10(P / P_0).",
            [{"sym":"SPL","name":"Sound Pressure Level","meaning":"Logarithmic decibels (dB)"},{"sym":"P_0","name":"Threshold Pressure","meaning":"20 µPa (hearing threshold)"}],
            [{"label":"Sound Pressure Level Equation","math":"\\text{SPL} = 20 · \\log_{10}\\left(\\frac{P}{P_0}\\right)","desc":"Decibels relative to 20 µPa"}],
            "sound_optics",
            [{"id":"snd_spl","label":"Sound Pressure (dB)","min":40,"max":120,"step":5,"val":80,"unit":"dB"}],
            [{"id":"w2-p1","title":"Problem 1: SPL from Pressure","statement":"What is the SPL of a sound pressure of 0.20 Pa (P_0 = 20 µPa)?",
             "options":[{"id":"a","label":"A) 80 dB SPL","correct":True},{"id":"b","label":"B) 10 dB SPL","correct":False}],"solution":["SPL = 20 · log10(0.20 / 20e-6) = 20 · log10(10,000) = 20 · 4 = 80 dB."]}]
        ),
        (
            "Decibel Addition: The +3 dB Rule for Noise Sources", "Acoustic Power",
            "Why two identical 80 dB machines produce 83 dB, NOT 160 dB.",
            "Airport and highway noise barrier engineering.",
            "Uncorrelated acoustic sound powers add linearly (W_tot = W1 + W2). In decibels, doubling sound power adds exactly 10 log10(2) = +3.01 dB.",
            [{"sym":"+3 dB","name":"Power Doubling","meaning":"100% increase in raw acoustic power"}],
            [{"label":"Decibel Power Sum","math":"L_{tot} = 10 · \\log_{10}\\left(10^{\\frac{L_1}{10}} + 10^{\\frac{L_2}{10}}\\right)","desc":"Incoherent noise summation"}],
            "sound_optics",
            [{"id":"snd_spl","label":"Single Source SPL","min":50,"max":100,"step":5,"val":85,"unit":"dB"}],
            [{"id":"w3-p1","title":"Problem 1: Adding Equal Sources","statement":"Two identical diesel generators each produce 85 dB. What is combined sound level?",
             "options":[{"id":"a","label":"A) 88 dB (+3 dB for double power)","correct":True},{"id":"b","label":"B) 170 dB","correct":False}],"solution":["85 dB + 10·log10(2) = 85 + 3.01 = 88 dB."]}]
        ),
        (
            "Standing Waves & Acoustic Pipe Resonance", "Acoustic Cavities",
            "Resonant harmonics in organ pipes, exhaust headers, and musical horns.",
            "Tuning car intake runners to ram air into cylinders at specific engine RPMs via Helmholtz resonance.",
            "Reflections at open and closed pipe boundaries create stationary standing wave nodes and antinodes. In an open-open pipe, resonance occurs at f_n = n v / (2L).",
            [{"sym":"f_n","name":"Harmonic Frequency","meaning":"Resonant frequency of mode n (Hz)"}],
            [{"label":"Open-Open Pipe Resonance","math":"f_n = \\frac{n · v}{2L}","desc":"n = 1, 2, 3..."}],
            "sound_optics",
            [{"id":"snd_spl","label":"Acoustic SPL","min":40,"max":110,"step":5,"val":75,"unit":"dB"}],
            [{"id":"w4-p1","title":"Problem 1: Organ Pipe Fundamental","statement":"In an open-open pipe of length L = 1.0 m (v = 343 m/s), what is fundamental f_1?",
             "options":[{"id":"a","label":"A) 171.5 Hz (v / 2L)","correct":True},{"id":"b","label":"B) 343 Hz","correct":False}],"solution":["f_1 = 343 / (2 · 1.0) = 171.5 Hz."]}]
        ),
        (
            "The Doppler Effect in Sound & Radar", "Frequency Shift",
            "Why a vehicle siren drops in pitch as it speeds past a stationary listener.",
            "Police radar speed guns and weather Doppler radar detecting rotating tornadic supercells.",
            "As a sound source moves toward an observer, wave crests are bunched together in front, shortening wavelength and raising perceived frequency: f' = f [v / (v - v_s)].",
            [{"sym":"f'","name":"Observed Frequency","meaning":"Shifted frequency heard by observer"}],
            [{"label":"Doppler Frequency Shift","math":"f' = f · \\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)","desc":"Upper signs for moving toward each other"}],
            "sound_optics",
            [{"id":"opt_angle","label":"Angle","min":10,"max":80,"step":5,"val":45,"unit":"°"}],
            [{"id":"w5-p1","title":"Problem 1: Approaching Siren Pitch","statement":"A 1,000 Hz siren approaches at 34.3 m/s (v_sound = 343 m/s). What pitch is heard?",
             "options":[{"id":"a","label":"A) 1,111 Hz (Higher pitch)","correct":True},{"id":"b","label":"B) 900 Hz","correct":False}],"solution":["f' = 1000 · [343 / (343 - 34.3)] = 1000 · (343 / 308.7) = 1,111 Hz."]}]
        ),
        (
            "Refractive Index & Speed of Light in Glass", "Optics Basics",
            "Light slowing down from 300,000 km/s in vacuum to 200,000 km/s in glass.",
            "Prescription eyeglass lenses bending light to focus crisp images onto the human retina.",
            "The refractive index n = c / v measures how much light slows down inside a dielectric material due to atomic polarization.",
            [{"sym":"n","name":"Refractive Index","meaning":"Ratio c / v (Air ≈ 1.0, Glass ≈ 1.5)"}],
            [{"label":"Refractive Index Definition","math":"n = \\frac{c}{v}","desc":"Speed of light in material is v = c / n"}],
            "sound_optics",
            [{"id":"opt_n1","label":"Index n1","min":1.3,"max":1.8,"step":0.05,"val":1.50,"unit":""}],
            [{"id":"w6-p1","title":"Problem 1: Speed of Light in Crown Glass","statement":"Crown glass has n = 1.50. What is the speed of light in this glass?",
             "options":[{"id":"a","label":"A) 2.00 × 10⁸ m/s (c / n)","correct":True},{"id":"b","label":"B) 3.00 × 10⁸ m/s","correct":False}],"solution":["v = c / n = 3.0e8 / 1.50 = 2.0e8 m/s."]}]
        ),
        (
            "Snell's Law of Refraction (n_1 sin θ_1 = n_2 sin θ_2)", "Ray Optics",
            "Predicting the exact bending angle of light across dielectric boundaries.",
            "Camera lens design eliminating chromatic aberration and geometric distortion.",
            "By Fermat's Principle of Least Time, light takes the quickest path between two points. Across an interface, n_1 sin(θ_1) = n_2 sin(θ_2).",
            [{"sym":"θ_1, θ_2","name":"Incident & Refracted Angles","meaning":"Measured relative to surface normal"}],
            [{"label":"Snell's Law","math":"n_1 · \\sin\\theta_1 = n_2 · \\sin\\theta_2","desc":"Refraction across boundary"}],
            "sound_optics",
            [{"id":"opt_angle","label":"Incident Angle θ1 (°)","min":0,"max":80,"step":5,"val":30,"unit":"°"}],
            [{"id":"w7-p1","title":"Problem 1: Refraction into Water","statement":"Light passes from air (n1 = 1.0) into water (n2 = 1.33) at θ1 = 30°. What is angle θ2?",
             "options":[{"id":"a","label":"A) 22.1 degrees","correct":True},{"id":"b","label":"B) 45.0 degrees","correct":False}],"solution":["sin θ2 = (1.0 · sin 30°) / 1.33 = 0.50 / 1.33 = 0.3759 => θ2 = 22.08°."]}]
        ),
        (
            "Critical Angle & Total Internal Reflection (TIR)", "Fiber Optics",
            "Trapping 100% of light inside glass strands across oceans.",
            "Medical endoscopes and high-speed transoceanic internet data cables.",
            "When light travels from a denser medium (n1) toward a rarer medium (n2), beyond the critical angle θ_c = arcsin(n2 / n1), refraction ceases completely and 100.0% of light reflects internally.",
            [{"sym":"θ_c","name":"Critical Angle","meaning":"θ_c = arcsin(n2 / n1)"}],
            [{"label":"Critical Angle Formula","math":"\\theta_c = \\arcsin\\left(\\frac{n_2}{n_1}\\right)","desc":"Only valid when n1 > n2"}],
            "sound_optics",
            [{"id":"opt_n1","label":"Core n1","min":1.4,"max":1.7,"step":0.02,"val":1.50,"unit":""},{"id":"opt_n2","label":"Clad n2","min":1.3,"max":1.5,"step":0.02,"val":1.40,"unit":""}],
            [{"id":"w8-p1","title":"Problem 1: Fiber Critical Angle","statement":"A fiber core has n1 = 1.50 and cladding has n2 = 1.40. What is critical angle θ_c?",
             "options":[{"id":"a","label":"A) 68.96 degrees","correct":True},{"id":"b","label":"B) 45.0 degrees","correct":False}],"solution":["θ_c = arcsin(1.40 / 1.50) = arcsin(0.9333) = 68.96°."]}]
        ),
        (
            "Diffraction & Interference: Wave Nature of Light", "Wave Interference",
            "Light waves interfering to create bright and dark fringe bands.",
            "Anti-reflective optical coatings on smartphone camera lenses cancelling unwanted surface reflections.",
            "When waves pass through narrow slits, they bend (diffraction) and interfere constructively (bright fringes) or destructively (dark fringes): d sin θ = m λ.",
            [{"sym":"m","name":"Fringe Order","meaning":"Integer m = 0, ±1, ±2..."}],
            [{"label":"Double Slit Interference","math":"d · \\sin\\theta = m · \\lambda","desc":"Constructive interference condition"}],
            "sound_optics",
            [{"id":"opt_angle","label":"Angle","min":10,"max":80,"step":5,"val":45,"unit":"°"}],
            [{"id":"w9-p1","title":"Problem 1: Fringe Spacing Effect","statement":"In a double-slit experiment, increasing slit separation d causes fringe spacing to:",
             "options":[{"id":"a","label":"A) Decrease (fringes pack closer together)","correct":True},{"id":"b","label":"B) Increase","correct":False}],"solution":["Fringe spacing y = (λ · L) / d is inversely proportional to slit separation d."]}]
        ),
        (
            "Light Attenuation & Optical Link Budgets (dB)", "Fiber Telecommunications",
            "Calculating signal decay in glass per kilometer.",
            "Undersea fiber cables requiring erbium-doped optical amplifiers every 70 km to restore power.",
            "Light attenuation in silica fiber is measured in dB/km (typically 0.20 dB/km at 1550 nm). Total loss in dB equals unit loss multiplied by distance.",
            [{"sym":"dB/km","name":"Attenuation Rate","meaning":"Loss rate per kilometer"}],
            [{"label":"Fiber Power Loss","math":"P_{loss}(dB) = \\alpha · L_{km}","desc":"Linear loss in decibel space"}],
            "sound_optics",
            [{"id":"opt_n1","label":"Index n","min":1.4,"max":1.6,"step":0.05,"val":1.48,"unit":""}],
            [{"id":"w10-p1","title":"Problem 1: 50 km Fiber Loss","statement":"A fiber with 0.20 dB/km loss runs 50 km. What is total power attenuation?",
             "options":[{"id":"a","label":"A) 10.0 dB loss (Leaves 10% of transmitted power)","correct":True},{"id":"b","label":"B) 50 dB loss","correct":False}],"solution":["Loss = 0.20 dB/km · 50 km = 10.0 dB. 10 dB loss leaves 10% of original optical power."]}]
        )
    ]
    return make_track(
        "waves_optics", "Sound, Waves & Optics", "🌊", "Wave Physics",
        "Acoustic decibels, resonance, Snell's law, total internal reflection, and wave-particle duality.",
        "Capstone Project: Multi-Kilometer Fiber Optic Telecom Link Budget",
        "Size the laser transmitter optical power (dBm), fiber core refractive index, and photodiode receiver sensitivity to guarantee 10 Gbps transmission across a 40 km link with <15 dB total attenuation.",
        [{"label":"Total Link Loss","req":"<= 15.0 dB"},{"label":"Numerical Aperture (NA)","req":">= 0.20"},{"label":"Receiver Power Margin","req":">= 3.0 dB"}],
        [{"id":"cap_opt_power","label":"Transmitter Power (dBm)","min":0,"max":10,"step":1,"val":4,"unit":"dBm"},{"id":"cap_opt_core","label":"Core Index n1","min":1.45,"max":1.55,"step":0.01,"val":1.48,"unit":""}],
        lessons
    )

def get_quantum_track():
    lessons = [
        (
            "Blackbody Radiation & Planck's Quantum of Action", "Quantum Dawn",
            "Why classical physics predicted an 'Ultraviolet Catastrophe' and failed.",
            "Incandescent light bulbs and infrared thermal night vision cameras.",
            "Classical physics predicted vibrating atoms emit infinite ultraviolet energy. Max Planck resolved the crisis in 1900 by postulating that energy is emitted in discrete packets: E = h · f.",
            [{"sym":"h","name":"Planck's Constant","meaning":"6.626 × 10⁻³⁴ J·s"}],
            [{"label":"Planck's Energy Quantum","math":"E = h · f","desc":"Discrete energy packets"}],
            "quantum_barrier",
            [{"id":"q_particle_energy","label":"Photon Energy (eV)","min":1,"max":5,"step":0.1,"val":2.5,"unit":"eV"}],
            [{"id":"q1-p1","title":"Problem 1: Planck's Hypothesis","statement":"What was Max Planck's revolutionary hypothesis in 1900?",
             "options":[{"id":"a","label":"A) Energy is emitted in discrete packets (quanta) E = h·f","correct":True},{"id":"b","label":"B) Light has infinite speed","correct":False}],"solution":["Planck resolved the ultraviolet catastrophe by postulating energy quantization E = n · h · f."]}]
        ),
        (
            "The Photoelectric Effect: Light as Photons (E = hf)", "Photons",
            "Why dim UV light ejects electrons while blinding red light does nothing.",
            "Solar panels converting sunlight photons directly into electric current.",
            "Einstein proved light is made of particles called photons. An electron is ejected only if a single photon has energy hf exceeding the material's work function Φ: K_max = hf - Φ.",
            [{"sym":"Φ","name":"Work Function","meaning":"Minimum energy to free an electron (eV)"}],
            [{"label":"Photoelectric Equation","math":"K_{max} = h · f - \\Phi","desc":"Electron kinetic energy"}],
            "quantum_barrier",
            [{"id":"q_particle_energy","label":"Energy E","min":1,"max":5,"step":0.1,"val":3.0,"unit":"eV"}],
            [{"id":"q2-p1","title":"Problem 1: Green Photon Energy","statement":"What is the energy of a green photon at f = 5.5 × 10¹⁴ Hz (h = 6.626×10⁻³⁴ J·s)?",
             "options":[{"id":"a","label":"A) 3.64 × 10⁻¹⁹ Joules (2.28 eV)","correct":True},{"id":"b","label":"B) 10 Joules","correct":False}],"solution":["E = 6.626e-34 · 5.5e14 = 3.644e-19 J = 2.275 eV."]}]
        ),
        (
            "de Broglie Matter Waves (λ = h/p)", "Wave Mechanics",
            "Every moving particle with momentum p has an associated wave nature.",
            "Why heavy baseballs don't exhibit visible diffraction while light electrons do.",
            "Louis de Broglie proposed that matter has wave properties: λ = h / p = h / (mv). Fast electrons have picometer wavelengths, enabling atomic-resolution electron microscopy.",
            [{"sym":"λ","name":"de Broglie Wavelength","meaning":"λ = h / p"}],
            [{"label":"de Broglie Wavelength Formula","math":"\\lambda = \\frac{h}{p} = \\frac{h}{m · v}","desc":"Matter wave relationship"}],
            "quantum_barrier",
            [{"id":"q_particle_energy","label":"Electron Energy","min":1,"max":5,"step":0.1,"val":3.5,"unit":"eV"}],
            [{"id":"q3-p1","title":"Problem 1: Wavelength vs Velocity","statement":"As a particle accelerates to higher velocity, what happens to its de Broglie wavelength?",
             "options":[{"id":"a","label":"A) Wavelength shrinks (λ = h / mv)","correct":True},{"id":"b","label":"B) Wavelength expands","correct":False}],"solution":["Because velocity is in the denominator, faster momentum creates shorter wavelengths."]}]
        ),
        (
            "Electron Microscopy: Picometer Resolution Limits", "Atomic Imaging",
            "Using high-speed electrons with picometer wavelengths to image individual atoms.",
            "Inspecting sub-3nm semiconductor transistors in computer chip foundries.",
            "The Abbe diffraction resolution limit is proportional to wavelength. A 100 keV electron has wavelength λ ≈ 3.7 picometers (~100,000× smaller than green light), resolving atomic crystal lattices.",
            [{"sym":"d_{min}","name":"Resolution Limit","meaning":"Smallest resolvable detail: ~λ / 2"}],
            [{"label":"Diffraction Resolution Limit","math":"d_{min} \\approx \\frac{\\lambda}{2 · NA}","desc":"Proportional to wavelength"}],
            "quantum_barrier",
            [{"id":"q_particle_energy","label":"Beam Energy (eV)","min":1,"max":5,"step":0.2,"val":3.8,"unit":"eV"}],
            [{"id":"q4-p1","title":"Problem 1: Why Electron Microscopes Win","statement":"Why can an electron microscope resolve individual atoms while optical microscopes cannot?",
             "options":[{"id":"a","label":"A) 100 keV electrons have wavelengths ~100,000× smaller than visible photons","correct":True},{"id":"b","label":"B) Electrons are transparent","correct":False}],"solution":["Diffraction resolution is limited by wavelength; electron wavelengths are in picometers."]}]
        ),
        (
            "Heisenberg Uncertainty Principle (Δx · Δp >= ħ/2)", "Quantum Limits",
            "You cannot simultaneously know both position and momentum with arbitrary precision.",
            "Why atomic electrons do not spiral into the positive nucleus and collapse the atom.",
            "Confining a particle to a tiny spatial region Δx forces an unavoidable spread in momentum Δp >= ħ / (2 Δx). Zero-point motion prevents atomic collapse.",
            [{"sym":"ħ","name":"Reduced Planck Constant","meaning":"ħ = h / 2π = 1.055 × 10⁻³⁴ J·s"}],
            [{"label":"Heisenberg Uncertainty Principle","math":"\\Delta x · \\Delta p \\ge \\frac{\\hbar}{2}","desc":"Fundamental quantum trade-off"}],
            "quantum_barrier",
            [{"id":"q_barrier_width","label":"Confinement Width (nm)","min":0.5,"max":4.0,"step":0.1,"val":1.5,"unit":"nm"}],
            [{"id":"q5-p1","title":"Problem 1: Confining an Electron","statement":"If an electron is squeezed into a tiny 0.1 nm space, what happens to its momentum uncertainty?",
             "options":[{"id":"a","label":"A) Momentum uncertainty must be large, creating high zero-point kinetic energy","correct":True},{"id":"b","label":"B) Momentum drops to zero","correct":False}],"solution":["Confinement in space (tiny Δx) forces a high spread in momentum (large Δp)."]}]
        ),
        (
            "Schrödinger's Wave Equation & Probability Density", "Wavefunctions",
            "The fundamental dynamic equation governing quantum states over time.",
            "Calculating electron orbital shapes (s, p, d, f) in chemistry and semiconductor physics.",
            "The complex wavefunction Ψ(x,t) satisfies iħ (∂Ψ/∂t) = Ĥ Ψ. Max Born proved that |Ψ(x)|² represents the probability density of finding the particle at that location.",
            [{"sym":"|Ψ|²","name":"Probability Density","meaning":"Probability per unit volume"}],
            [{"label":"Time-Dependent Schrödinger Eq","math":"i\\hbar · \\frac{\\partial \\Psi}{\\partial t} = \\hat{H} · \\Psi","desc":"Quantum state evolution"}],
            "quantum_barrier",
            [{"id":"q_particle_energy","label":"Energy E (eV)","min":1,"max":5,"step":0.1,"val":3.5,"unit":"eV"}],
            [{"id":"q6-p1","title":"Problem 1: Meaning of |Ψ|²","statement":"What does |Ψ(x)|² physically represent in quantum mechanics?",
             "options":[{"id":"a","label":"A) The probability density of finding the particle at position x","correct":True},{"id":"b","label":"B) Electric charge in Coulombs","correct":False}],"solution":["Max Born's statistical interpretation: square magnitude of wavefunction gives probability density."]}]
        ),
        (
            "Quantum Tunneling Through Potential Barriers", "Wave Penetration",
            "Particles teleporting through energy barriers higher than their kinetic energy.",
            "Nuclear fusion inside the Sun powering all life on Earth via proton tunneling.",
            "When a wavefunction strikes a potential energy barrier higher than its energy (V_0 > E), it does not bounce back instantly; it decays exponentially inside: T ≈ exp(-2α a).",
            [{"sym":"T","name":"Tunneling Probability","meaning":"Transmission coefficient (0 to 1)"}],
            [{"label":"Tunneling Transmission Probability","math":"T \\approx \\exp\\left(-2 · a · \\sqrt{\\frac{2m(V_0 - E)}{\\hbar^2}}\\right)","desc":"Exponential decay with barrier width a"}],
            "quantum_barrier",
            [{"id":"q_barrier_width","label":"Barrier Width a (nm)","min":0.5,"max":4.0,"step":0.1,"val":1.8,"unit":"nm"},{"id":"q_barrier_height","label":"Barrier Height V0 (eV)","min":2,"max":8,"step":0.2,"val":5.0,"unit":"eV"}],
            [{"id":"q7-p1","title":"Problem 1: Doubling Barrier Width","statement":"What happens to tunneling probability T when barrier width 'a' is doubled?",
             "options":[{"id":"a","label":"A) Tunneling probability drops exponentially by orders of magnitude","correct":True},{"id":"b","label":"B) Drops by 50%","correct":False}],"solution":["T ≈ exp(-2α a). Because 'a' is in the exponent, doubling width crushes tunneling exponentially."]}]
        ),
        (
            "Flash Memory & Fowler-Nordheim Tunneling", "Nanoscale Storage",
            "How solid-state drives store terabytes of data without moving parts.",
            "Injecting electrons across an 8nm oxide barrier into a floating gate to store bits 0 and 1.",
            "Applying a high programming voltage (~15V) bends the triangular energy barrier, allowing electrons to tunnel into the floating gate. At 0V read bias, the barrier is wide enough to trap charge for 10 years.",
            [{"sym":"V_{pgm}","name":"Programming Voltage","meaning":"High write bias (~15–20V)"}],
            [{"label":"Fowler-Nordheim Current","math":"J_{FN} = A · E_{ox}^2 · e^{-\\frac{B}{E_{ox}}}","desc":"Field-emission tunneling current density"}],
            "quantum_barrier",
            [{"id":"q_barrier_width","label":"Oxide Width (nm)","min":0.5,"max":3.0,"step":0.1,"val":1.2,"unit":"nm"}],
            [{"id":"q8-p1","title":"Problem 1: 10-Year Data Retention","statement":"In SSD flash cells, how are trapped electrons kept from leaking away for 10 years?",
             "options":[{"id":"a","label":"A) At 0V bias, the barrier is thick enough that room-temp tunneling is essentially zero","correct":True},{"id":"b","label":"B) Continuous battery power is required","correct":False}],"solution":["At 0V read bias, the barrier is wide enough that tunneling probability is negligible, preserving data without power."]}]
        ),
        (
            "Semiconductor Band Theory: Valence vs Conduction", "Solid State Physics",
            "Insulators, metals, and semiconductors separated by energy bandgaps.",
            "Why pure silicon is an insulator at 0 Kelvin and becomes conductive when doped with phosphorus or boron.",
            "Electrons reside in the Valence Band. Conduction occurs when electrons jump across the Energy Bandgap E_g into the Conduction Band. Silicon has E_g = 1.12 eV.",
            [{"sym":"E_g","name":"Energy Bandgap","meaning":"Energy gap between valence and conduction (eV)"}],
            [{"label":"Intrinsic Carrier Density","math":"n_i \\propto T^{3/2} · e^{-\\frac{E_g}{2kT}}","desc":"Exponential thermal carrier excitation"}],
            "quantum_barrier",
            [{"id":"q_particle_energy","label":"Energy Level","min":0.5,"max":4.5,"step":0.1,"val":3.2,"unit":"eV"}],
            [{"id":"q9-p1","title":"Problem 1: Silicon Bandgap","statement":"What is the energy bandgap of silicon at room temperature?",
             "options":[{"id":"a","label":"A) 1.12 eV","correct":True},{"id":"b","label":"B) 10.5 eV","correct":False}],"solution":["Silicon has an indirect bandgap of ~1.12 eV, making it ideal for room-temperature electronic switches."]}]
        ),
        (
            "LEDs & Photovoltaics: Bandgap Engineering", "Optoelectronics",
            "Converting electrons directly into specific colors of light: E_g = hc/λ.",
            "Blue Gallium Nitride (GaN) LEDs winning the 2014 Nobel Prize in Physics and enabling modern white LED lighting.",
            "When an electron falls from the conduction band into a valence hole, it emits a single photon of energy E = E_g. Tuning the alloy ratio (e.g. InGaN) changes the color from red to blue.",
            [{"sym":"E_g = hc/λ","name":"LED Emission Law","meaning":"Photon wavelength set by bandgap"}],
            [{"label":"LED Wavelength Relation","math":"\\lambda = \\frac{h · c}{E_g} \\approx \\frac{1240 \\text{ eV}\\cdot\\text{nm}}{E_g}","desc":"Direct bandgap light emission"}],
            "quantum_barrier",
            [{"id":"q_particle_energy","label":"Bandgap E_g (eV)","min":1.2,"max":3.5,"step":0.1,"val":1.9,"unit":"eV"}],
            [{"id":"q10-p1","title":"Problem 1: Sizing Red LED Bandgap","statement":"A red LED emits light at λ = 650 nm. What semiconductor bandgap E_g is required?",
             "options":[{"id":"a","label":"A) 1.91 eV (1240 / 650)","correct":True},{"id":"b","label":"B) 0.50 eV","correct":False}],"solution":["E_g = 1240 / 650 nm = 1.908 eV ≈ 1.91 eV."]}]
        )
    ]
    return make_track(
        "quantum", "Quantum Theory & Nanotechnology", "⚛️", "Nanoscale",
        "Photons, de Broglie matter waves, quantum tunneling in flash SSDs, and semiconductor bandgaps.",
        "Capstone Project: 3D NAND Flash Memory Floating-Gate Sizer",
        "Size the silicon dioxide tunnel oxide thickness (in nanometers) and programming write voltage V_pgm to guarantee Fowler-Nordheim electron tunneling in <100 µs while maintaining 10-year data retention.",
        [{"label":"Write Programming Time","req":"<= 100 µs"},{"label":"10-Year Leakage Retention","req":">= 99.5%"},{"label":"Oxide Breakdown Margin","req":">= 25%"}],
        [{"id":"cap_q_tox","label":"Tunnel Oxide Width (nm)","min":6.0,"max":12.0,"step":0.2,"val":8.4,"unit":"nm"},{"id":"cap_q_vpgm","label":"Write Voltage V_pgm (V)","min":12,"max":22,"step":0.5,"val":17.0,"unit":"V"}],
        lessons
    )
