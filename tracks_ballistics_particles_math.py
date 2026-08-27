# tracks_ballistics_particles_math.py
# Defines Track 13: Ballistics & Space, Track 14: Particle Physics, Track 15: Engineer's Math & Notation

from curriculum_base import make_track

def get_ballistics_track():
    lessons = [
        (
            "2D Projectile Kinematics in Vacuum", "Ideal Trajectories",
            "Decomposing motion into constant horizontal velocity and constant vertical gravity.",
            "Sports ball trajectory baselines before air drag is added.",
            "In vacuum, horizontal velocity is constant: v_x = v_0 cos θ. Vertical motion accelerates downward at g: v_y = v_0 sin θ - gt. Range is R = (v_0² sin 2θ) / g.",
            [{"sym":"v_0","name":"Launch Velocity","meaning":"Muzzle speed in m/s"},{"sym":"θ","name":"Launch Angle","meaning":"Angle above horizontal"}],
            [{"label":"Vacuum Projectile Range","math":"R = \\frac{v_0^2 · \\sin(2\\theta)}{g}","desc":"Maximum at 45° in vacuum"}],
            "projectile_rocket",
            [{"id":"proj_v0","label":"Velocity v0 (m/s)","min":20,"max":150,"step":5,"val":50,"unit":"m/s"},{"id":"proj_angle","label":"Angle θ (°)","min":15,"max":75,"step":5,"val":45,"unit":"°"}],
            [{"id":"bal1-p1","title":"Problem 1: Vacuum Trajectory Apex","statement":"A projectile launched at 50 m/s at 45° in vacuum reaches what maximum height?",
             "options":[{"id":"a","label":"A) 63.7 meters ((v0 · sin θ)² / 2g)","correct":True},{"id":"b","label":"B) 127 meters","correct":False}],"solution":["v_0y = 50 · sin 45° = 35.35 m/s. H_max = (35.35)² / (2 · 9.81) = 63.71 m."]}]
        ),
        (
            "Quadratic Atmospheric Air Drag (F_d = 1/2 ρ v² C_d A)", "Aerodynamic Retardation",
            "Why real artillery shells travel 40% shorter than vacuum calculations predict.",
            "Designing aerodynamic boat-tail nose cones for long-range ballistic projectiles.",
            "Air drag opposes velocity in vector direction -v̂: F_drag = 1/2 ρ v² C_d A. Because drag scales with velocity squared v², fast projectiles decelerate violently in dense low altitude air.",
            [{"sym":"C_d","name":"Drag Coefficient","meaning":"Shape factor (0.05 for bullet, 0.47 for sphere)"}],
            [{"label":"Quadratic Drag Equation","math":"\\mathbf{F}_d = -\\frac{1}{2} · \\rho · v^2 · C_d · A · \\hat{\\mathbf{v}}","desc":"Opposes instantaneous velocity"}],
            "projectile_rocket",
            [{"id":"proj_v0","label":"Launch Speed","min":30,"max":150,"step":5,"val":80,"unit":"m/s"},{"id":"proj_drag_cd","label":"Drag Coeff Cd","min":0.0,"max":1.0,"step":0.05,"val":0.35,"unit":""}],
            [{"id":"bal2-p1","title":"Problem 1: Drag Force Scaling","statement":"How does aerodynamic drag change when a projectile's speed doubles?",
             "options":[{"id":"a","label":"A) Drag quadruples (4×) because drag is proportional to velocity squared v²","correct":True},{"id":"b","label":"B) Doubles","correct":False}],"solution":["F_d = 0.5 · ρ · v² · C_d · A scales with v²."]}]
        ),
        (
            "Terminal Falling Velocity (v_t)", "Steady-State Falling",
            "The speed where downward gravitational weight exactly equals upward aerodynamic drag.",
            "Skydivers altering body orientation to change terminal velocity from 200 km/h (belly-to-earth) to 320 km/h (head-down dive).",
            "At terminal velocity, drag equals weight: 1/2 ρ v_t² C_d A = m · g. Solving for velocity: v_t = √((2 m g) / (ρ C_d A)). Net acceleration drops to zero.",
            [{"sym":"v_t","name":"Terminal Velocity","meaning":"Maximum falling speed in fluid (m/s)"}],
            [{"label":"Terminal Velocity Formula","math":"v_t = \\sqrt{\\frac{2 · m · g}{\\rho · C_d · A}}","desc":"Forces in dynamic equilibrium"}],
            "projectile_rocket",
            [{"id":"proj_v0","label":"Initial Speed","min":20,"max":120,"step":5,"val":60,"unit":"m/s"}],
            [{"id":"bal3-p1","title":"Problem 1: Acceleration at Terminal Velocity","statement":"At terminal velocity, what is the net acceleration of a falling object?",
             "options":[{"id":"a","label":"A) Exactly ZERO (drag balances gravity)","correct":True},{"id":"b","label":"B) 9.81 m/s²","correct":False}],"solution":["Net force F_net = mg - F_drag = 0, so acceleration a = 0."]}]
        ),
        (
            "Trajectory Asymmetry & Optimal Launch Angles in Air", "Atmospheric Ballistics",
            "Why optimal launch angle in air drops from 45° down to ~32°–35°.",
            "Snipers and long-range ballistic flight computers calculating firing solutions.",
            "Drag continuously strips away forward horizontal momentum throughout flight. The projectile falls steeply at the end, making the trajectory an asymmetric teardrop.",
            [{"sym":"θ_{opt}","name":"Optimal Launch Angle","meaning":"~32° to 35° in air with drag"}],
            [{"label":"Coupled Drag ODEs","math":"m \\frac{dv_x}{dt} = -F_d \\cos\\theta, \\quad m \\frac{dv_y}{dt} = -mg - F_d \\sin\\theta","desc":"Nonlinear trajectory ODEs"}],
            "projectile_rocket",
            [{"id":"proj_angle","label":"Launch Angle θ","min":20,"max":65,"step":1,"val":35,"unit":"°"}],
            [{"id":"bal4-p1","title":"Problem 1: Why Trajectories Are Asymmetric","statement":"In air with drag, why is the descending side of a trajectory steeper than the ascending side?",
             "options":[{"id":"a","label":"A) Air drag continuously removes forward horizontal kinetic energy throughout flight","correct":True},{"id":"b","label":"B) Gravity increases with time","correct":False}],"solution":["Drag bleeds horizontal velocity, so the projectile falls almost vertically at the end of its arc."]}]
        ),
        (
            "Conservation of Momentum in Variable-Mass Systems", "Rocket Dynamics",
            "How expelling high-speed exhaust gas pushes a rocket forward in the vacuum of space.",
            "Rockets do NOT push against ambient air; they recoil against their own expelled exhaust propellant!",
            "By conservation of momentum, expelling exhaust mass dm at velocity v_e imparts forward thrust to the rocket: F_thrust = ṁ · v_e = (dm/dt) · v_e.",
            [{"sym":"v_e","name":"Exhaust Velocity","meaning":"Effective propellant exit speed (m/s)"}],
            [{"label":"Rocket Thrust Equation","math":"F_{thrust} = \\dot{m} · v_e + (P_e - P_a) · A_e","desc":"Momentum thrust plus nozzle pressure thrust"}],
            "projectile_rocket",
            [{"id":"proj_v0","label":"Exhaust Speed (m/s)","min":50,"max":200,"step":10,"val":120,"unit":"m/s"}],
            [{"id":"bal5-p1","title":"Problem 1: Rocket Thrust in Vacuum","statement":"Can a rocket engine generate thrust in the vacuum of deep space?",
             "options":[{"id":"a","label":"A) Yes, thrust is generated by momentum reaction: F = ṁ · v_e","correct":True},{"id":"b","label":"B) No, it has no air to push against","correct":False}],"solution":["Rocket thrust is pure internal momentum exchange: F_thrust = (dm/dt) · v_e."]}]
        ),
        (
            "Tsiolkovsky's Rocket Equation (Δv = v_e ln(m_0/m_f))", "Spaceflight Math",
            "The exponential tyranny of the rocket equation and mass ratios.",
            "Why 90% of a rocket on the launch pad is propellant, not structural metal or payload.",
            "Integrating momentum conservation over the burn yields: Δv = v_e · ln(m_0 / m_f). The natural logarithm is brutal: to gain linear Δv, mass ratio must grow exponentially!",
            [{"sym":"m_0 / m_f","name":"Mass Ratio","meaning":"Initial wet mass / burnout dry mass"}],
            [{"label":"Tsiolkovsky Rocket Equation","math":"\\Delta v = v_e · \\ln\\left(\\frac{m_0}{m_f}\\right)","desc":"Governs all orbital rocket mechanics"}],
            "projectile_rocket",
            [{"id":"proj_v0","label":"Exhaust Velocity","min":20,"max":200,"step":10,"val":100,"unit":"m/s"}],
            [{"id":"bal6-p1","title":"Problem 1: Calculating Rocket Delta-V","statement":"A rocket with v_e = 3,000 m/s has mass ratio m_0 / m_f = 5.0. What Δv does it achieve?",
             "options":[{"id":"a","label":"A) 4,828 m/s (3,000 · ln(5.0))","correct":True},{"id":"b","label":"B) 15,000 m/s","correct":False}],"solution":["Δv = 3000 · ln(5) = 3000 · 1.6094 = 4,828 m/s = 4.83 km/s."]}]
        ),
        (
            "Specific Impulse (I_sp) & Rocket Engine Efficiency", "Engine Efficiency",
            "Thrust produced per weight flow rate of fuel: v_e = I_sp · g_0.",
            "Solid rocket boosters (260s) vs Kerosene/LOX (310s) vs Hydrolox (450s) vs Ion thrusters (3,000s).",
            "Specific impulse I_sp measures propellant efficiency in seconds: I_sp = v_e / g_0. A higher I_sp reduces propellant mass required for a given mission Δv.",
            [{"sym":"I_{sp}","name":"Specific Impulse","meaning":"Propellant fuel economy in seconds (s)"}],
            [{"label":"Specific Impulse Relation","math":"v_e = I_{sp} · g_0","desc":"g_0 = 9.80665 m/s²"}],
            "projectile_rocket",
            [{"id":"proj_v0","label":"Effective Speed","min":50,"max":150,"step":5,"val":80,"unit":"m/s"}],
            [{"id":"bal7-p1","title":"Problem 1: Converting I_sp to Exhaust Velocity","statement":"An engine has I_sp = 320 seconds. What is its effective exhaust velocity v_e?",
             "options":[{"id":"a","label":"A) 3,138 m/s (320 · 9.80665)","correct":True},{"id":"b","label":"B) 320 m/s","correct":False}],"solution":["v_e = I_sp · g_0 = 320 · 9.80665 = 3,138.1 m/s."]}]
        ),
        (
            "Multi-Stage Staging & Orbital Velocity Requirements", "Orbital Mechanics",
            "Why single-stage rockets cannot reach Low Earth Orbit (LEO requires ~9.4 km/s Δv).",
            "Discarding empty metal propellant tanks so subsequent stages don't accelerate dead structural weight.",
            "Dropping empty tanks resets the mass ratio m_0 / m_f for the upper stage. Staging adds the velocity increments: Δv_total = Δv_stage1 + Δv_stage2.",
            [{"sym":"Δv_{LEO}","name":"Orbital Delta-V","meaning":"~9.4 km/s required to reach orbit"}],
            [{"label":"Multi-Stage Delta-V Sum","math":"\\Delta v_{total} = \\sum_{i=1}^N v_{e,i} · \\ln\\left(\\frac{m_{0,i}}{m_{f,i}}\\right)","desc":"Sum of velocity increments"}],
            "projectile_rocket",
            [{"id":"proj_v0","label":"Stage 1 Speed","min":40,"max":120,"step":5,"val":80,"unit":"m/s"}],
            [{"id":"bal8-p1","title":"Problem 1: Why Multistage Rockets?","statement":"Why do all orbital rockets (Saturn V, Falcon 9) use multi-stage staging?",
             "options":[{"id":"a","label":"A) Discarding empty dry tank mass allows the upper stage to achieve much higher Δv","correct":True},{"id":"b","label":"B) To make the rocket taller","correct":False}],"solution":["Dropping empty tanks resets the mass ratio m_0/m_f for the upper stage, multiplying final velocity."]}]
        )
    ]
    return make_track(
        "ballistics", "Kinematics, Ballistics & Spaceflight", "🚀", "Orbital & Ballistics",
        "2D projectile motion with quadratic atmospheric air drag, terminal velocity, and Tsiolkovsky's rocket delta-V.",
        "Capstone Project: Two-Stage Suborbital Sounding Rocket Sizer",
        "Size the propellant mass, structural dry mass, and engine specific impulse (I_sp) for a 2-stage sounding rocket to deliver a 50 kg scientific payload to 120 km space altitude (Karman line).",
        [{"label":"Total Delta-V (Δv)","req":">= 2,200 m/s"},{"label":"Peak Apogee Height","req":">= 120.0 km"},{"label":"Liftoff Thrust-to-Weight","req":">= 2.0 T/W"}],
        [{"id":"cap_bal_prop1","label":"Stage 1 Propellant (kg)","min":200,"max":800,"step":25,"val":450,"unit":"kg"},{"id":"cap_bal_prop2","label":"Stage 2 Propellant (kg)","min":50,"max":300,"step":10,"val":120,"unit":"kg"}],
        lessons
    )

def get_particles_track():
    lessons = [
        (
            "The Standard Model: Quarks, Leptons & Generations", "Subatomic Particles",
            "The 17 fundamental building blocks of all matter in the universe.",
            "Protons and neutrons composed of Up and Down quarks bound by gluons.",
            "Matter is made of 6 Quarks (Up, Down, Charm, Strange, Top, Bottom) and 6 Leptons (Electron, Muon, Tau, and their 3 neutrinos). Protons are (uud), neutrons are (udd).",
            [{"sym":"q_u, q_d","name":"Quark Charges","meaning":"Up = +2/3, Down = -1/3"}],
            [{"label":"Proton Quark Composition","math":"p = (uud) \\implies \\frac{2}{3} + \\frac{2}{3} - \\frac{1}{3} = +1","desc":"Net unit positive charge"}],
            "particle_cyclotron",
            [{"id":"pt_energy","label":"Proton Energy (MeV)","min":5,"max":50,"step":1,"val":18,"unit":"MeV"}],
            [{"id":"pt1-p1","title":"Problem 1: Proton Quarks","statement":"What quarks make up a common proton?",
             "options":[{"id":"a","label":"A) Two Up quarks and one Down quark (uud)","correct":True},{"id":"b","label":"B) Two Down quarks and one Up","correct":False}],"solution":["Proton charge = +2/3 + 2/3 - 1/3 = +1."]}]
        ),
        (
            "The Four Fundamental Forces & Gauge Bosons", "Forces of Nature",
            "Gravity, Electromagnetism (Photon), Strong Nuclear (Gluon), Weak Nuclear (W/Z).",
            "Why atomic nuclei stay bound together despite electrostatic proton-proton repulsion.",
            "The Strong force (gluons) binds quarks into hadrons. Electromagnetism (photons) binds atoms. The Weak force (W±, Z⁰) mediates beta decay. Gravity mediates cosmic mass.",
            [{"sym":"W±, Z⁰","name":"Weak Bosons","meaning":"Massive gauge bosons mediating weak nuclear decay"}],
            [{"label":"Beta Minus Decay","math":"n \\to p + e^- + \\bar{\\nu}_e","desc":"Down quark converts into Up quark via W- boson"}],
            "particle_cyclotron",
            [{"id":"pt_bfield","label":"Magnetic Field B","min":0.5,"max":3.0,"step":0.1,"val":1.8,"unit":"T"}],
            [{"id":"pt2-p1","title":"Problem 1: Force Behind Beta Decay","statement":"Which fundamental force is responsible for radioactive beta decay?",
             "options":[{"id":"a","label":"A) The Weak Nuclear Force (mediated by W± and Z⁰ bosons)","correct":True},{"id":"b","label":"B) Gravity","correct":False}],"solution":["The weak force allows quarks to change flavor (Down quark into Up quark), creating beta decay."]}]
        ),
        (
            "Special Relativity: Time Dilation & Lorentz Factor (γ)", "Relativistic Mechanics",
            "Why clocks tick slower and masses increase as particles approach light speed.",
            "GPS satellites requiring relativistic time corrections every microsecond or mapping fails by 11 km/day.",
            "The Lorentz factor γ = 1 / √(1 - v²/c²) blows up toward infinity as v approaches c. Time dilates (Δt' = γ Δt) and relativistic momentum is p = γ m_0 v.",
            [{"sym":"γ","name":"Lorentz Factor","meaning":"γ = 1 / √(1 - v²/c²)"}],
            [{"label":"Lorentz Factor Formula","math":"\\gamma = \\frac{1}{\\sqrt{1 - \\frac{v^2}{c^2}}}","desc":"Reaches 2.0 at 86.6% c"}],
            "particle_cyclotron",
            [{"id":"pt_energy","label":"Beam Kinetic Energy","min":5,"max":50,"step":1,"val":25,"unit":"MeV"}],
            [{"id":"pt3-p1","title":"Problem 1: Calculating Lorentz Factor at 0.866c","statement":"A proton travels at 86.6% light speed (v/c = 0.866). What is its Lorentz factor γ?",
             "options":[{"id":"a","label":"A) γ = 2.0 (Time is dilated by 2×; relativistic mass is doubled!)","correct":True},{"id":"b","label":"B) γ = 1.0","correct":False}],"solution":["γ = 1 / √(1 - (0.866)²) = 1 / √(1 - 0.75) = 1 / √0.25 = 1 / 0.50 = 2.0."]}]
        ),
        (
            "Invariant Relativistic Energy-Momentum: E² = (pc)² + (m₀c²)²", "Einstein's Equation",
            "The complete relativistic relation unifying mass, momentum, and total energy.",
            "Massless photons having real momentum p = E / c and pushing solar sails in space.",
            "For a stationary particle (p = 0), this reduces to E = m_0 c². For massless particles (m_0 = 0), E = p c. Relativistic mass and kinetic energy are unified in 4-momentum.",
            [{"sym":"m_0 c²","name":"Rest Energy","meaning":"938.27 MeV for proton, 0.511 MeV for electron"}],
            [{"label":"Relativistic Energy-Momentum","math":"E^2 = (p · c)^2 + (m_0 · c^2)^2","desc":"Invariant energy-momentum hyperboloid"}],
            "particle_cyclotron",
            [{"id":"pt_energy","label":"Energy (MeV)","min":10,"max":50,"step":2,"val":18,"unit":"MeV"}],
            [{"id":"pt4-p1","title":"Problem 1: Rest Energy Limit","statement":"If a particle has rest mass m_0 and is at rest (p = 0), what does E² = (pc)² + (m_0c²)² reduce to?",
             "options":[{"id":"a","label":"A) E = m_0 · c² (The iconic mass-energy equivalence!)","correct":True},{"id":"b","label":"B) E = 0","correct":False}],"solution":["Setting momentum p = 0 gives E = m_0 c²."]}]
        ),
        (
            "Cyclotron Particle Acceleration: Gyroradius (r = mv/qB)", "Particle Accelerators",
            "How magnetic fields steer charged ions in expanding circular paths.",
            "Medical cyclotrons synthesizing cancer-imaging isotopes inside hospital basements.",
            "Lorentz force F = q(v × B) provides centripetal acceleration: q v B = m v² / r. The orbit radius is r = (m v) / (q B) = p / (q B). At relativistic speeds: r = (γ m_0 v) / (q B).",
            [{"sym":"r","name":"Larmor Gyroradius","meaning":"Orbit radius in magnetic field (m)"}],
            [{"label":"Cyclotron Radius Formula","math":"r = \\frac{p}{q · B} = \\frac{\\gamma · m_0 · v}{q · B}","desc":"Bending radius under Lorentz force"}],
            "particle_cyclotron",
            [{"id":"pt_bfield","label":"Magnetic Field B","min":0.5,"max":3.0,"step":0.1,"val":1.8,"unit":"T"},{"id":"pt_energy","label":"Proton Energy","min":5,"max":40,"step":1,"val":18,"unit":"MeV"}],
            [{"id":"pt5-p1","title":"Problem 1: Bending Radius in 1.5 T Field","statement":"A proton (q = 1.6e-19 C, m = 1.67e-27 kg) moves at 3.0e7 m/s in B = 1.5 T. What is orbit radius r?",
             "options":[{"id":"a","label":"A) 0.209 meters (20.9 cm radius)","correct":True},{"id":"b","label":"B) 2.09 meters","correct":False}],"solution":["r = (m · v) / (q · B) = (1.67e-27 · 3.0e7) / (1.60e-19 · 1.5) = 5.01e-20 / 2.40e-19 = 0.2087 m."]}]
        ),
        (
            "Relativistic Synchrotrons & RF Frequency Modulation", "High Energy Machines",
            "Why simple cyclotrons fail above 20 MeV due to relativistic mass increase.",
            "The Large Hadron Collider (LHC) accelerating protons to 99.999999% light speed across a 27 km ring.",
            "In classic cyclotrons, cyclotron frequency ω = qB/m is constant. But relativistic mass dilation γ increases the orbital period, causing particles to arrive late at the RF accelerating gap.",
            [{"sym":"ω_c","name":"Cyclotron Frequency","meaning":"ω = qB / (γ m)"}],
            [{"label":"Relativistic Cyclotron Frequency","math":"\\omega = \\frac{q · B}{\\gamma · m_0}","desc":"Drops as energy and γ increase"}],
            "particle_cyclotron",
            [{"id":"pt_energy","label":"Energy (MeV)","min":10,"max":50,"step":2,"val":30,"unit":"MeV"}],
            [{"id":"pt6-p1","title":"Problem 1: Relativistic RF Desynchronization","statement":"Why must synchrotron radio-frequency cavity frequencies vary as particles accelerate?",
             "options":[{"id":"a","label":"A) Relativistic mass dilation γ increases orbit period, causing particles to lag fixed RF","correct":True},{"id":"b","label":"B) To save electricity","correct":False}],"solution":["Relativistic mass dilation causes particles to take longer per revolution, requiring frequency modulation."]}]
        ),
        (
            "Radioactive Decay Kinetics & Half-Life (N(t) = N_0 (1/2)^(t/t_½))", "Nuclear Kinetics",
            "Exponential decay of unstable isotopes.",
            "Dating ancient archaeological artifacts using Carbon-14 (half-life = 5,730 years).",
            "Nuclear decay is a Poisson process. The number of remaining undecayed nuclei follows N(t) = N_0 e^{-λ t} = N_0 (1/2)^{t / t_{1/2}}, where decay constant is λ = ln(2) / t_{1/2}.",
            [{"sym":"t_{1/2}","name":"Half-Life","meaning":"Time for 50% of sample to decay"}],
            [{"label":"Radioactive Decay Law","math":"N(t) = N_0 · \\left(\\frac{1}{2}\\right)^{\\frac{t}{t_{1/2}}}","desc":"Exponential population decay"}],
            "particle_cyclotron",
            [{"id":"pt_halflife","label":"Half-Life (min)","min":10,"max":300,"step":10,"val":110,"unit":"min"},{"id":"pt_time_elap","label":"Elapsed Time (min)","min":0,"max":600,"step":15,"val":220,"unit":"min"}],
            [{"id":"pt7-p1","title":"Problem 1: Fluorine-18 Decay","statement":"Fluorine-18 has a half-life of 110 minutes. What percentage remains after 330 minutes (3 half-lives)?",
             "options":[{"id":"a","label":"A) 12.5% (0.5³ = 1/8)","correct":True},{"id":"b","label":"B) 33.3%","correct":False}],"solution":["Remaining fraction = (1/2)³ = 1/8 = 0.125 = 12.5%."]}]
        ),
        (
            "Nuclear Binding Energy Curve: Fission vs Fusion", "Nuclear Energy",
            "Iron-56 sits at the absolute peak of binding energy per nucleon.",
            "Nuclear power plants splitting Uranium-235 (fission) vs stars fusing Hydrogen into Helium (fusion).",
            "Binding energy per nucleon increases from Hydrogen up to Iron-56 (8.8 MeV/nucleon), then drops slowly toward Uranium. Fusing light elements or splitting heavy elements releases mass deficit Δm as energy E = Δm c².",
            [{"sym":"Δm","name":"Mass Defect","meaning":"Difference between sum of individual nucleon masses and bound nucleus mass"}],
            [{"label":"Nuclear Binding Energy","math":"E_b = \\Delta m · c^2 = [Z · m_p + (A - Z) · m_n - m_{nucleus}] · c^2","desc":"Peak stability at Iron-56"}],
            "particle_cyclotron",
            [{"id":"pt_energy","label":"Binding Energy (MeV)","min":5,"max":25,"step":1,"val":18,"unit":"MeV"}],
            [{"id":"pt8-p1","title":"Problem 1: Energy from Fusion vs Fission","statement":"Why does fusing hydrogen release energy while fusing iron absorbs energy?",
             "options":[{"id":"a","label":"A) Hydrogen has lower binding energy per nucleon than helium; iron is already at peak stability","correct":True},{"id":"b","label":"B) Iron is cold","correct":False}],"solution":["Elements lighter than iron release energy by fusing; elements heavier than iron release energy by fission."]}]
        )
    ]
    return make_track(
        "particles", "Particle Physics & Nuclear Energy", "🔬", "Subatomic",
        "The Standard Model, relativistic energy-momentum, cyclotron magnetic deflection, and radioactive half-life.",
        "Capstone Project: Hospital PET Medical Cyclotron & Vault Sizer",
        "Design a hospital cyclotron beam extraction system and concrete radiation shielding bunker to safely synthesize Fluorine-18 radiopharmaceuticals (18 MeV protons, t_½ = 110 min) with zero external dose leakage.",
        [{"label":"Extraction Orbit Radius","req":"32.0 - 36.0 cm"},{"label":"Daily Radiopharmaceutical Yield","req":">= 45 GBq"},{"label":"Shielding Vault Attenuation","req":">= 10^7 factor"}],
        [{"id":"cap_pt_b","label":"Magnetic Field B (T)","min":1.4,"max":2.2,"step":0.05,"val":1.75,"unit":"T"},{"id":"cap_pt_wall","label":"Concrete Vault Wall (m)","min":1.0,"max":2.5,"step":0.1,"val":1.6,"unit":"m"}],
        lessons
    )

def get_math_notation_track():
    lessons = [
        (
            "The Greek Alphabet in Engineering: Master Overview", "Greek Notation",
            "Why engineers use Greek symbols for stresses, strains, angles, and constants.",
            "Decoding technical research papers, standards, and equations with total confidence.",
            "Engineers use Greek letters as standardized shorthand: σ for normal stress, τ for shear stress/torque, ε for strain, ρ for density, μ for viscosity/friction, ω for angular frequency, λ for wavelength.",
            [{"sym":"σ, τ, ε, ρ, μ, ω, λ","name":"Greek Engineering Standard","meaning":"Universal shorthand symbols"}],
            [{"label":"Greek Symbol Equivalence","math":"\\sigma = \\frac{F}{A}, \\quad \\tau = \\frac{T r}{J}, \\quad \\omega = 2\\pi f","desc":"Physical variable conventions"}],
            "maxwell_wave",
            [{"id":"em_freq","label":"Frequency ω","min":1,"max":10,"step":0.5,"val":5,"unit":"rad/s"}],
            [{"id":"mat1-p1","title":"Problem 1: Standard Stress Notation","statement":"What Greek letters traditionally represent normal stress, shear stress, and shear strain?",
             "options":[{"id":"a","label":"A) σ (Sigma) = normal stress, τ (Tau) = shear stress, γ (Gamma) = shear strain","correct":True},{"id":"b","label":"B) α, β, δ","correct":False}],"solution":["Standard mechanical/civil convention: σ (normal), τ (shear), γ (shear strain)."]}]
        ),
        (
            "The Del / Nabla Operator (∇): Gradient as Steepest Ascent", "Vector Calculus",
            "∇f = [∂f/∂x, ∂f/∂y, ∂f/∂z]: a vector pointing uphill toward maximum increase.",
            "Heat conduction: Fourier's law q = -k ∇T shows heat flows directly opposite the temperature gradient.",
            "The Nabla operator ∇ represents spatial differentiation. When applied to a scalar field T(x,y,z), the gradient ∇T is a vector pointing in the direction of steepest rate of increase, with magnitude equal to the slope.",
            [{"sym":"∇","name":"Nabla / Del Operator","meaning":"Spatial vector differential: [∂/∂x, ∂/∂y, ∂/∂z]"}],
            [{"label":"Gradient Vector","math":"\\nabla T = \\frac{\\partial T}{\\partial x}\\hat{\\mathbf{i}} + \\frac{\\partial T}{\\partial y}\\hat{\\mathbf{j}} + \\frac{\\partial T}{\\partial z}\\hat{\\mathbf{k}}","desc":"Direction of fastest increase"}],
            "maxwell_wave",
            [{"id":"em_amp","label":"Gradient Amplitude","min":10,"max":100,"step":5,"val":50,"unit":""}],
            [{"id":"mat2-p1","title":"Problem 1: Gradient of 2D Temperature Field","statement":"If temperature is T(x,y) = x² + y², what is the gradient vector ∇T at point (2, 3)?",
             "options":[{"id":"a","label":"A) ∇T = [4, 6]","correct":True},{"id":"b","label":"B) ∇T = [2, 3]","correct":False}],"solution":["∂T/∂x = 2x = 4; ∂T/∂y = 2y = 6. Gradient vector is [4, 6]."]}]
        ),
        (
            "Divergence (∇ · v): Flux Outflow & Incompressibility", "Field Sources & Sinks",
            "Does fluid or field create outward flux (>0 source) or disappear inward (<0 sink)?",
            "Incompressible aerodynamics: ∇ · v = 0 proves that air density remains constant along streamlines.",
            "The dot product of del with a vector field measures the net outward flux per unit volume: ∇ · v = ∂v_x/∂x + ∂v_y/∂y + ∂v_z/∂z. If ∇ · v = 0, the flow is incompressible.",
            [{"sym":"∇ · v","name":"Divergence","meaning":"Scalar measure of source/sink density (1/s)"}],
            [{"label":"Incompressibility Condition","math":"\\nabla \\cdot \\mathbf{v} = 0","desc":"No mass created or destroyed in control volume"}],
            "maxwell_wave",
            [{"id":"em_freq","label":"Frequency","min":1,"max":4,"step":0.2,"val":2,"unit":""}],
            [{"id":"mat3-p1","title":"Problem 1: Physical Meaning of ∇ · v = 0","statement":"If a velocity field has ∇ · v = 0 everywhere, what does this physically prove?",
             "options":[{"id":"a","label":"A) The fluid is incompressible; mass cannot accumulate or disappear at any point","correct":True},{"id":"b","label":"B) The fluid is stationary","correct":False}],"solution":["Zero divergence means whatever volume enters a box must leave it: incompressible flow."]}]
        ),
        (
            "Curl (∇ × v): Microscopic Swirl & Vorticity", "Field Rotation",
            "Would a tiny paddle wheel placed in the fluid spin?",
            "Faraday's law ∇ × E = -∂B/∂t: changing magnetic fields generate curling electric fields.",
            "The cross product ∇ × v measures the local circulation density or angular velocity of a vector field. If ∇ × v = 0, the field is irrotational and can be expressed as the gradient of a scalar potential.",
            [{"sym":"∇ × v","name":"Curl (Vorticity)","meaning":"Microscopic rotation vector (rad/s)"}],
            [{"label":"Curl of Vector Field","math":"\\nabla \\times \\mathbf{v} = \\det \\begin{bmatrix} \\hat{\\mathbf{i}} & \\hat{\\mathbf{j}} & \\hat{\\mathbf{k}} \\\\ \\frac{\\partial}{\\partial x} & \\frac{\\partial}{\\partial y} & \\frac{\\partial}{\\partial z} \\\\ v_x & v_y & v_z \\end{bmatrix}","desc":"Rotational circulation"}],
            "maxwell_wave",
            [{"id":"em_amp","label":"Vorticity Scale","min":10,"max":80,"step":5,"val":40,"unit":""}],
            [{"id":"mat4-p1","title":"Problem 1: Irrotational Fields","statement":"If a vector field has ∇ × v = 0 everywhere, what is the field called?",
             "options":[{"id":"a","label":"A) Irrotational (Conservative; can be expressed as gradient of a scalar potential!)","correct":True},{"id":"b","label":"B) Viscous","correct":False}],"solution":["Curl-free fields are irrotational and conservative (like gravity and static electric fields)."]}]
        ),
        (
            "The Laplacian Operator (∇²): Spatial Curvature & Diffusion", "Diffusion Equations",
            "∇²f = ∂²f/∂x² + ∂²f/∂y² + ∂²f/∂z²: comparing a point to the average of its neighbors.",
            "Steady-state heat distribution and Laplace's equation for electrostatic potential ∇²V = 0.",
            "The Laplacian ∇²f is the divergence of the gradient. In heat flow ∂T/∂t = α ∇²T: if a point is colder than its neighbors (∇²T > 0), temperature increases over time.",
            [{"sym":"∇²","name":"Laplacian Operator","meaning":"Divergence of gradient: ∇ · ∇ (1/m²)"}],
            [{"label":"Laplace's Equation","math":"\\nabla^2 V = \\frac{\\partial^2 V}{\\partial x^2} + \\frac{\\partial^2 V}{\\partial y^2} + \\frac{\\partial^2 V}{\\partial z^2} = 0","desc":"Steady-state potential in charge-free region"}],
            "maxwell_wave",
            [{"id":"em_freq","label":"Frequency","min":1,"max":4,"step":0.2,"val":1.5,"unit":""}],
            [{"id":"mat5-p1","title":"Problem 1: Steady-State Heat Equation","statement":"What physical equation governs steady-state heat conduction without internal heat generation?",
             "options":[{"id":"a","label":"A) Laplace's Equation: ∇²T = 0","correct":True},{"id":"b","label":"B) E = mc²","correct":False}],"solution":["When heat flow balances in steady state, spatial concavity ∇²T = 0."]}]
        ),
        (
            "Line & Closed Contour Integrals (∮ F · dr)", "Circulation & Work",
            "Adding up force components along a travel path: work W = ∫ F · dr.",
            "Kirchhoff's Voltage Law: ∮ E · dl = 0 around any closed circuit loop in electrostatics.",
            "A line integral accumulates the tangential component of a vector field along a curve. For a closed loop (∮), in a conservative field (gravity, electrostatics), the integral is identically zero.",
            [{"sym":"∮","name":"Closed Contour Integral","meaning":"Line integral around a complete closed loop"}],
            [{"label":"Work Line Integral","math":"W = \\int_C \\mathbf{F} · d\\mathbf{r}","desc":"Accumulated work along path C"}],
            "maxwell_wave",
            [{"id":"em_amp","label":"Field Loop","min":10,"max":60,"step":5,"val":30,"unit":""}],
            [{"id":"mat6-p1","title":"Problem 1: Closed Loop in Gravity Field","statement":"What is the value of ∮ F · dr around any closed loop in a conservative gravity field?",
             "options":[{"id":"a","label":"A) Exactly ZERO (net work done hiking in a closed loop back to start is zero!)","correct":True},{"id":"b","label":"B) Infinite","correct":False}],"solution":["In any conservative field, the closed loop line integral ∮ is identically zero."]}]
        ),
        (
            "Summation (Σ) & Product (Π) Operators in Engineering", "Discrete Mathematics",
            "Looping summations in statics equilibrium and product reliability in safety systems.",
            "Calculating total aircraft flight control reliability R_sys = Π R_i from individual subsystem failure probabilities.",
            "Capital Sigma (Σ) means 'loop and add'. Capital Pi (Π) means 'loop and multiply'. In system reliability, if components fail independently, overall reliability is the product of individual reliabilities.",
            [{"sym":"Σ","name":"Capital Sigma","meaning":"Summation operator"},{"sym":"Π","name":"Capital Pi","meaning":"Product operator"}],
            [{"label":"System Reliability Formula","math":"R_{system} = \\prod_{i=1}^n R_i = R_1 · R_2 · \\dots · R_n","desc":"Reliability of independent series components"}],
            "maxwell_wave",
            [{"id":"em_freq","label":"Rate","min":1,"max":4,"step":0.2,"val":2,"unit":""}],
            [{"id":"mat7-p1","title":"Problem 1: Three Redundant Sensors","statement":"If an aircraft has 3 independent safety sensors each with 99% reliability (0.99), what is R_sys?",
             "options":[{"id":"a","label":"A) 0.970 (0.99 · 0.99 · 0.99 = 97.0% overall reliability)","correct":True},{"id":"b","label":"B) 0.990","correct":False}],"solution":["System reliability of series components is the product Π: 0.99³ = 0.970299."]}]
        ),
        (
            "Differential Equations: Physical Intuition for ODEs", "Dynamic Modeling",
            "Relating a function to its rates of change: m·ẍ + c·ẋ + k·x = F(t).",
            "Vibrations in car suspensions, aircraft wing flutter, and RLC electrical oscillations.",
            "In m ẍ + c ẋ + k x = F(t): m ẍ is inertia resisting acceleration, c ẋ is damping resisting velocity, and k x is spring restoring force resisting position.",
            [{"sym":"ẋ, ẍ","name":"Newtonian Dot Notation","meaning":"ẋ = dx/dt (velocity), ẍ = d²x/dt² (acceleration)"}],
            [{"label":"Harmonic Oscillator ODE","math":"m · \\ddot{x} + c · \\dot{x} + k · x = F(t)","desc":"Universal second-order dynamic equation"}],
            "maxwell_wave",
            [{"id":"em_freq","label":"Frequency ω","min":1,"max":6,"step":0.2,"val":3,"unit":"rad/s"}],
            [{"id":"mat8-p1","title":"Problem 1: Meaning of c·ẋ Term","statement":"In the classic oscillator ODE m·ẍ + c·ẋ + k·x = 0, what physical mechanism does c·ẋ represent?",
             "options":[{"id":"a","label":"A) Viscous damping dissipation force proportional to velocity ẋ = dx/dt","correct":True},{"id":"b","label":"B) Spring stiffness","correct":False}],"solution":["c · ẋ is damping (shock absorber resisting speed); k · x is spring stiffness resisting position."]}]
        )
    ]
    return make_track(
        "math_notation", "The Engineer's Math & Notation Decoder", "📐", "Mathematical Tools",
        "Demystifying the Greek alphabet, Nabla (∇), gradient, divergence, curl, line integrals, and ODEs.",
        "Capstone Project: Multi-Physics Field Solver & Divergence/Curl Analyzer",
        "Analyze a 2D velocity vector field v(x,y) = [-y, x] + [x, y]. Calculate divergence (sources/sinks) and curl (vorticity/swirl) and determine if the fluid is incompressible and irrotational.",
        [{"label":"Field Divergence (∇ · v)","req":"2.0 (Mass source)"},{"label":"Field Vorticity (∇ × v)","req":"2.0 k (Rotational)"},{"label":"Conservative Field Check","req":"Non-conservative"}],
        [{"id":"cap_math_scale","label":"Field Scale Factor","min":1,"max":10,"step":1,"val":2,"unit":"×"},{"id":"cap_math_rot","label":"Vorticity Bias","min":-5,"max":5,"step":0.5,"val":1.0,"unit":""}],
        lessons
    )
