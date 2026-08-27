# tracks_aero_fluids.py
# Defines Track 1: Aerodynamics and Track 2: Fluid Mechanics

from curriculum_base import make_track

def get_aero_track():
    t1_lessons = [
        (
            "Air Properties: Density, Altitude & Viscosity", "Atmospheric Physics",
            "Why density drops with elevation and temperature, and how it impacts flight.",
            "A quadcopter flies in Durban at sea level (1.225 kg/m³), but in Johannesburg at 1,600m elevation the motors overheat and battery drains 20% faster. Air density dropped by ~18%!",
            "Air is a compressible gas. Density ρ = P/(RT) dictates how many kilograms of air molecules your wing or propeller deflects per second. At higher altitude or temperature, fewer air molecules exist per cubic meter, requiring higher flight speed and rotor RPM to maintain lift.",
            [{"sym":"ρ","name":"Rho (Air Density)","meaning":"Mass per unit volume (kg/m³; sea level = 1.225 kg/m³)"},{"sym":"P","name":"Pressure","meaning":"Atmospheric pressure (Pa)"}],
            [{"label":"Ideal Gas Law for Air","math":"ρ = \\frac{P}{R · T}","desc":"R = 287.05 J/(kg·K) for air"}],
            "airfoil_tunnel",
            [{"id":"aero_speed","label":"Airspeed v","min":10,"max":60,"step":2,"val":25,"unit":"m/s"},{"id":"aero_aoa","label":"AoA α","min":0,"max":12,"step":0.5,"val":3,"unit":"°"}],
            [
                {
                    "id":"a1-p1","title":"Problem 1: Density at High Elevation",
                    "statement":"At 1,600m altitude (P = 83.5 kPa, T = 25°C = 298.15 K), calculate air density ρ.",
                    "options":[{"id":"a","label":"A) 0.976 kg/m³ (≈20% less dense than sea level)","correct":True},{"id":"b","label":"B) 1.225 kg/m³","correct":False}],
                    "solution":["ρ = P / (R · T) = 83,500 / (287.05 · 298.15) = 0.9756 kg/m³ ≈ 0.976 kg/m³."]
                }
            ]
        ),
        (
            "Airfoil Anatomy: Camber, Chord & Thickness", "Airfoil Geometry",
            "How the mean camber line and leading edge radius govern aerodynamic behavior.",
            "A 3D-printed RC airplane with a symmetrical wing (NACA 0012) produces zero lift at 0° pitch. Adding 2% camber allows it to cruise level without pitching up.",
            "The chord line connects leading and trailing edges. The mean camber line curves between upper and lower surfaces. Cambered airfoils deflect oncoming air downward even when pointed straight ahead, producing lift at zero geometric pitch.",
            [{"sym":"c","name":"Chord Length","meaning":"Straight line distance from leading to trailing edge (m)"},{"sym":"t/c","name":"Thickness Ratio","meaning":"Max thickness divided by chord"}],
            [{"label":"NACA Camber Parabola","math":"z_c(x) = \\frac{m}{p^2}(2px - x^2)","desc":"Camber curve"}],
            "airfoil_tunnel",
            [{"id":"aero_speed","label":"Airspeed","min":10,"max":50,"step":2,"val":25,"unit":"m/s"},{"id":"aero_aoa","label":"AoA α","min":-4,"max":12,"step":0.5,"val":2,"unit":"°"}],
            [
                {
                    "id":"a2-p1","title":"Problem 1: Decoding NACA 2412",
                    "statement":"What do the digits '2412' represent in the NACA 2412 airfoil?",
                    "options":[{"id":"a","label":"A) 2% max camber, at 40% chord, 12% max thickness","correct":True},{"id":"b","label":"B) 24 degrees sweep, 12m span","correct":False}],
                    "solution":["Digit 1 (2) = 2% max camber. Digit 2 (4) = position at 40% chord. Digits 3 & 4 (12) = 12% max thickness."]
                }
            ]
        ),
        (
            "Dynamic Pressure & The Universal Lift Equation", "Lift Mechanics",
            "Why lift scales with velocity squared (v²), and sizing wing area.",
            "A pilot accelerates from 50 knots to 100 knots (2× speed). Lift does not double — it quadruples (4×)! Dynamic pressure q = 1/2 ρ v² rules flight.",
            "Dynamic pressure q represents the kinetic energy density of moving air. A wing converts a fraction C_L of that pressure into vertical lifting force: L = 1/2 ρ v² S C_L. Because velocity is squared, high-speed aircraft need tiny wings while gliders need huge wings.",
            [{"sym":"q","name":"Dynamic Pressure","meaning":"Kinetic energy per volume: 0.5 · ρ · v² (Pa)"},{"sym":"L","name":"Lift Force","meaning":"Total upward aerodynamic force (N)"},{"sym":"S","name":"Wing Area","meaning":"Planform area (m²)"}],
            [{"label":"Universal Lift Equation","math":"L = \\frac{1}{2} · \\rho · v^2 · S · C_L","desc":"Scales quadratically with airspeed v²"}],
            "airfoil_tunnel",
            [{"id":"aero_speed","label":"Airspeed v","min":10,"max":80,"step":2,"val":35,"unit":"m/s"},{"id":"aero_area","label":"Wing Area S","min":0.5,"max":8,"step":0.25,"val":2.4,"unit":"m²"}],
            [
                {
                    "id":"a3-p1","title":"Problem 1: Sizing Cruise Lift",
                    "statement":"A 200 kg UAV (W = 1,962 N) flies at sea level (ρ = 1.225) at v = 30 m/s with S = 3.0 m². What lift coefficient C_L is required?",
                    "options":[{"id":"a","label":"A) C_L = 1.186","correct":True},{"id":"b","label":"B) C_L = 0.350","correct":False}],
                    "solution":["q = 0.5 · 1.225 · (30)² = 551.25 Pa. C_L = L / (q · S) = 1,962 / (551.25 · 3.0) = 1.186."]
                }
            ]
        ),
        (
            "Downwash & Momentum Deflection (Newton's 3rd Law)", "Lift Physical Mechanism",
            "How wings deflect thousands of kilograms of air downward to stay aloft.",
            "A low-flying Boeing 777 visibly flattens runway grass. Wings do not float on magic; they fling tons of air downwards every second by Newton's Third Law (F = dp/dt).",
            "Bernoulli's pressure reduction above the wing and Newton's downwash reaction are the exact same physics. Deflecting oncoming air downward at velocity w imparts downward momentum. The upward reactive force on the wing is L = ṁ · w.",
            [{"sym":"w","name":"Downwash Velocity","meaning":"Downward velocity imparted to air (m/s)"},{"sym":"ṁ","name":"Mass Flow Rate","meaning":"Kilograms of air deflected per second (kg/s)"}],
            [{"label":"Momentum Lift Relation","math":"L = \\dot{m} · w","desc":"Mass flow rate times downwash velocity"}],
            "airfoil_tunnel",
            [{"id":"aero_speed","label":"Airspeed v","min":15,"max":60,"step":2,"val":30,"unit":"m/s"},{"id":"aero_aoa","label":"AoA α","min":2,"max":14,"step":1,"val":8,"unit":"°"}],
            [
                {
                    "id":"a4-p1","title":"Problem 1: Air Mass Deflected",
                    "statement":"An airliner of mass 70,000 kg (W = 686,700 N) cruises at 240 m/s with downwash w = 4.5 m/s. How much air is deflected downward each second?",
                    "options":[{"id":"a","label":"A) 152,600 kg/s (over 150 metric tons/sec!)","correct":True},{"id":"b","label":"B) 700 kg/s","correct":False}],
                    "solution":["ṁ = L / w = 686,700 N / 4.5 m/s = 152,600 kg/s."]
                }
            ]
        ),
        (
            "Lift Coefficient Slope: The 2π Rule", "Thin Airfoil Theory",
            "Thin airfoil theory derivation of dC_L/dα ≈ 0.11 per degree.",
            "In wind tunnel testing, almost all streamlined airfoils show the exact same lift slope: dC_L/dα ≈ 2π per radian. Every degree of pitch adds roughly 0.11 to C_L.",
            "In potential flow theory, circulation around a thin flat plate or camber line generates a lift slope of exactly 2π rad⁻¹. Since 1 radian = 57.3°, 2π / 57.3 ≈ 0.1097 ≈ 0.11 per degree up to stall.",
            [{"sym":"a_0","name":"Lift Curve Slope","meaning":"dC_L / dα (≈ 2π rad⁻¹ ≈ 0.11 deg⁻¹)"}],
            [{"label":"Linear Lift Slope","math":"C_L(\\alpha) = a_0 · (\\alpha - \\alpha_0)","desc":"Valid up to stall angle"}],
            "airfoil_tunnel",
            [{"id":"aero_aoa","label":"AoA α (°)","min":-4,"max":14,"step":0.5,"val":5,"unit":"°"}],
            [
                {
                    "id":"a5-p1","title":"Problem 1: Predicting Lift at 6° AoA",
                    "statement":"An airfoil with α_0 = -2° and slope 0.105/deg is pitched to α = 6°. What is C_L?",
                    "options":[{"id":"a","label":"A) C_L = 0.84","correct":True},{"id":"b","label":"B) C_L = 0.42","correct":False}],
                    "solution":["C_L = 0.105 · (6 - (-2)) = 0.105 · 8 = 0.84."]
                }
            ]
        ),
        (
            "The Boundary Layer & Reynolds Number", "Viscous Aerodynamics",
            "Laminar vs turbulent boundary layer transition and why golf balls have dimples.",
            "Dimples on a golf ball trip the boundary layer into turbulent flow, which delays separation and cuts pressure drag in half, doubling flight distance!",
            "Air directly touching the wing has zero velocity (no-slip condition). The boundary layer is the thin region where speed transitions up to freestream. Reynolds number Re = (ρ v x)/μ determines whether this layer remains smooth laminar (low friction, easily separates) or turbulent (higher friction, resists separation).",
            [{"sym":"Re","name":"Reynolds Number","meaning":"Inertial / viscous forces: Re = (ρ v x) / μ"}],
            [{"label":"Reynolds Number","math":"Re = \\frac{\\rho · v · c}{\\mu}","desc":"Governs boundary layer state"}],
            "airfoil_tunnel",
            [{"id":"aero_speed","label":"Airspeed v","min":5,"max":60,"step":5,"val":25,"unit":"m/s"}],
            [
                {
                    "id":"a6-p1","title":"Problem 1: UAV Reynolds Number",
                    "statement":"A drone flies at 20 m/s with chord c = 0.3m (ρ = 1.225, μ = 1.81e-5). What is Re?",
                    "options":[{"id":"a","label":"A) Re ≈ 406,000","correct":True},{"id":"b","label":"B) Re ≈ 40,000","correct":False}],
                    "solution":["Re = (1.225 · 20 · 0.3) / 1.81e-5 = 7.35 / 1.81e-5 = 406,077 ≈ 406k."]
                }
            ]
        ),
        (
            "Skin Friction Drag vs Form (Pressure) Drag", "Parasite Drag",
            "The fundamental trade-off between surface shear and wake pressure deficits.",
            "A flat plate perpendicular to flow has 10× more drag than a streamlined teardrop of identical thickness. Streamlining eliminates form drag, leaving only skin friction.",
            "Total parasitic drag C_{D,0} is the sum of skin friction (viscous shear on wetted area) and form drag (suction vacuum behind bluff bodies caused by flow separation).",
            [{"sym":"C_{D,0}","name":"Parasite Drag Coeff","meaning":"Zero-lift drag factor"}],
            [{"label":"Parasite Drag Equation","math":"D_0 = \\frac{1}{2} · \\rho · v^2 · S · C_{D,0}","desc":"Scales with v²"}],
            "airfoil_tunnel",
            [{"id":"aero_speed","label":"Speed v","min":10,"max":70,"step":2,"val":35,"unit":"m/s"}],
            [
                {
                    "id":"a7-p1","title":"Problem 1: Parasite Drag Quadrupling",
                    "statement":"When an airplane accelerates from 40 m/s to 80 m/s, what happens to parasite drag?",
                    "options":[{"id":"a","label":"A) Increases by 4× (velocity squared)","correct":True},{"id":"b","label":"B) Doubles","correct":False}],
                    "solution":["Because D_0 ∝ v², (80/40)² = 2² = 4. Drag quadruples!"]
                }
            ]
        ),
        (
            "Induced Drag & Aspect Ratio (Wingtip Vortices)", "3D Wing Aerodynamics",
            "Why gliders have long skinny wings and induced drag scales with 1/AR.",
            "High pressure beneath a 3D wing leaks around the tips into low pressure on top, creating swirling wingtip vortices that tilt lift backward, creating Induced Drag.",
            "Induced drag coefficient C_{D,i} = C_L² / (π e AR). Higher Aspect Ratio (AR = b² / S) minimizes wingtip area, dramatically reducing induced drag at slow flight speeds.",
            [{"sym":"AR","name":"Aspect Ratio","meaning":"Wingspan squared divided by area: AR = b² / S"},{"sym":"C_{D,i}","name":"Induced Drag Coeff","meaning":"Drag penalty of producing lift"}],
            [{"label":"Induced Drag Equation","math":"C_{D,i} = \\frac{C_L^2}{\\pi · e · AR}","desc":"Inversely proportional to Aspect Ratio AR"}],
            "airfoil_tunnel",
            [{"id":"aero_speed","label":"Airspeed v","min":15,"max":60,"step":2,"val":30,"unit":"m/s"},{"id":"aero_aoa","label":"AoA α","min":2,"max":12,"step":1,"val":6,"unit":"°"}],
            [
                {
                    "id":"a8-p1","title":"Problem 1: Doubling Aspect Ratio",
                    "statement":"If a wing's Aspect Ratio is increased from 5 to 10 at constant lift C_L, induced drag:",
                    "options":[{"id":"a","label":"A) Drops by 50% (halved!)","correct":True},{"id":"b","label":"B) Drops by 10%","correct":False}],
                    "solution":["C_{D,i} is inversely proportional to AR. Doubling AR cuts induced drag by 50%."]
                }
            ]
        ),
        (
            "Aerodynamic Stall: Critical Angle of Attack", "Flight Envelopes",
            "Why wings stall at a fixed angle (not a fixed airspeed), and recovery dynamics.",
            "A pilot climbing away from trees pulls the stick back too far. The wing exceeds critical angle α_{crit} (~16°), flow separates, lift plummets, and the plane stalls.",
            "Adverse pressure gradient forces the sluggish boundary layer to detach from the upper surface. Beyond α_{crit}, lift abruptly drops and drag spikes exponentially.",
            [{"sym":"α_{crit}","name":"Critical Stall Angle","meaning":"Angle where peak C_{L,max} occurs"},{"sym":"v_{stall}","name":"Stall Speed","meaning":"Minimum speed: v_s = √((2W)/(ρ S C_{L,max}))"}],
            [{"label":"Stall Speed Equation","math":"v_{stall} = \\sqrt{\\frac{2 · W}{\\rho · S · C_{L,max}}}","desc":"Higher weight or high altitude increases stall speed"}],
            "airfoil_tunnel",
            [{"id":"aero_aoa","label":"AoA α (°)","min":0,"max":24,"step":0.5,"val":17,"unit":"°"}],
            [
                {
                    "id":"a9-p1","title":"Problem 1: Drone Stall Speed",
                    "statement":"A 150 kg drone (W = 1,471.5 N) has S = 2.5 m² and C_{L,max} = 1.40 at sea level (ρ = 1.225). What is stall speed?",
                    "options":[{"id":"a","label":"A) 26.2 m/s (94.3 km/h)","correct":True},{"id":"b","label":"B) 14.5 m/s","correct":False}],
                    "solution":["v_stall = √[ (2 · 1,471.5) / (1.225 · 2.5 · 1.40) ] = √(2,943 / 4.2875) = 26.20 m/s."]
                }
            ]
        ),
        (
            "Glide Ratio, (L/D)_max & Power Required Curve", "Aircraft Performance",
            "Finding best glide speed where parasite drag equals induced drag.",
            "An aircraft suffers engine failure at 3,000m. How far can it glide? Distance = Altitude × (L/D). If L/D = 15, it glides 45 km to safety!",
            "Peak L/D occurs at the exact airspeed where Parasitic Drag equals Induced Drag (D_0 = D_i). Flying faster increases parasitic drag; flying slower increases induced drag.",
            [{"sym":"L/D","name":"Lift-to-Drag Ratio","meaning":"Aerodynamic efficiency ratio"},{"sym":"v_{bg}","name":"Best Glide Speed","meaning":"Speed of minimum drag"}],
            [{"label":"Max L/D Ratio","math":"(L/D)_{max} = \\frac{1}{2}\\sqrt{\\frac{\\pi · e · AR}{C_{D,0}}}","desc":"Maximum aerodynamic efficiency"}],
            "airfoil_tunnel",
            [{"id":"aero_speed","label":"Airspeed v","min":15,"max":70,"step":2,"val":35,"unit":"m/s"}],
            [
                {
                    "id":"a10-p1","title":"Problem 1: Max Gliding Range",
                    "statement":"A glider at 2,000m altitude has (L/D)_max = 25. What is its maximum glide range?",
                    "options":[{"id":"a","label":"A) 50.0 km (2,000m · 25)","correct":True},{"id":"b","label":"B) 25.0 km","correct":False}],
                    "solution":["Distance = Altitude · (L/D) = 2,000 m · 25 = 50,000 m = 50.0 km."]
                }
            ]
        )
    ]
    return make_track(
        "aero", "Aerodynamics & Flight Dynamics", "✈️", "Aeronautical",
        "From molecular air properties and airfoil circulation to boundary layer drag, critical stall, and drone wing sizing.",
        "Capstone Project: Long-Range Autonomous Cargo Drone Wing",
        "A logistics company requires an electric delivery drone to carry a 12 kg payload (total drone mass = 35 kg, weight W = 343.4 N) at cruise speed 28 m/s with stall speed <= 18 m/s and L/D >= 14. Size wingspan, chord, and aspect ratio to satisfy all constraints.",
        [
            {"label": "Minimum Stall Speed", "req": "<= 18.0 m/s"},
            {"label": "Cruise Lift", "req": ">= 343.4 N (equals total weight)"},
            {"label": "Lift-to-Drag Ratio (L/D)", "req": ">= 14.0"},
            {"label": "Required Cruise Thrust", "req": "<= 25.0 N"}
        ],
        [
            {"id": "cap_aero_span", "label": "Wingspan b (m)", "min": 1.5, "max": 4.0, "step": 0.1, "val": 2.6, "unit": "m"},
            {"id": "cap_aero_chord", "label": "Mean Chord c (m)", "min": 0.2, "max": 0.6, "step": 0.02, "val": 0.35, "unit": "m"},
            {"id": "cap_aero_clmax", "label": "Airfoil Max C_L", "min": 1.1, "max": 1.7, "step": 0.05, "val": 1.45, "unit": ""}
        ],
        t1_lessons
    )

def get_fluids_track():
    t2_lessons = [
        (
            "Hydrostatics & Pressure Head (P = ρgh)", "Hydrostatics",
            "Pressure increases linearly with liquid depth.",
            "Divers and submarine hulls experience 1 extra atmosphere of pressure every 10 meters of depth.",
            "Liquid molecules are pulled down by gravity, squeezing the layers below. Pressure head h = P/(ρg) represents hydrostatic fluid column height.",
            [{"sym":"P","name":"Hydrostatic Pressure","meaning":"P = ρ · g · h (Pa)"},{"sym":"h","name":"Pressure Head","meaning":"Liquid height equivalent (m)"}],
            [{"label":"Hydrostatic Pressure Law","math":"P = P_0 + \\rho · g · h","desc":"Linear increase with depth"}],
            "pipe_hydraulics",
            [{"id":"fluid_elevation","label":"Water Depth (m)","min":1,"max":100,"step":5,"val":25,"unit":"m"}],
            [{"id":"f1-p1","title":"Problem 1: Pressure at 25m Depth","statement":"At 25m depth in water (ρ = 1000 kg/m³, g = 9.81), what is gauge pressure?","options":[{"id":"a","label":"A) 245.25 kPa (2.45 bar)","correct":True},{"id":"b","label":"B) 25.0 kPa","correct":False}],"solution":["P = ρgh = 1000 · 9.81 · 25 = 245,250 Pa = 245.25 kPa."]}]
        ),
        (
            "U-Tube Manometers & Differential Pressure", "Pressure Measurement",
            "Using liquid columns to measure tiny differential pressure drops.",
            "HVAC filters use inclined liquid manometers to detect clogged dust filters across cleanrooms.",
            "Differential pressure ΔP balances against liquid column displacement Δh: ΔP = (ρ_m - ρ) g Δh.",
            [{"sym":"Δh","name":"Column Deflection","meaning":"Liquid height difference in U-tube (m)"}],
            [{"label":"Manometer Equation","math":"\\Delta P = \\rho_m · g · \\Delta h","desc":"Pressure drop from column height"}],
            "pipe_hydraulics",
            [{"id":"fluid_elevation","label":"Manometer Height Δh (mm)","min":10,"max":200,"step":5,"val":50,"unit":"mm"}],
            [{"id":"f2-p1","title":"Problem 1: Mercury Manometer Reading","statement":"A mercury manometer (ρ = 13,600 kg/m³) deflects by Δh = 50 mm. What is ΔP?","options":[{"id":"a","label":"A) 6.67 kPa","correct":True},{"id":"b","label":"B) 1.36 kPa","correct":False}],"solution":["ΔP = 13600 · 9.81 · 0.050 = 6,670.8 Pa = 6.67 kPa."]}]
        ),
        (
            "Continuity Equation & Venturi Effect (Q = A·v)", "Mass Conservation",
            "Fluid accelerates when pipe cross-section narrows.",
            "A paint spray gun or carburetor uses a constricted throat to generate suction vacuum.",
            "Because liquids are incompressible, volume flow rate Q = A · v is constant everywhere in a closed pipe. Halving pipe diameter quadruples flow velocity (v ∝ 1/d²).",
            [{"sym":"Q","name":"Flow Rate","meaning":"Volume per second (m³/s)"},{"sym":"A","name":"Cross-Section Area","meaning":"π · d² / 4 (m²)"}],
            [{"label":"Continuity Equation","math":"Q = A_1 · v_1 = A_2 · v_2","desc":"Mass conservation in pipes"}],
            "pipe_hydraulics",
            [{"id":"fluid_diameter","label":"Pipe Diameter D (m)","min":0.05,"max":0.40,"step":0.01,"val":0.15,"unit":"m"},{"id":"fluid_flow","label":"Flow Q (L/s)","min":10,"max":100,"step":5,"val":50,"unit":"L/s"}],
            [{"id":"f3-p1","title":"Problem 1: Velocity in a Nozzle Neck","statement":"Water flows at 2.0 m/s in a 100mm pipe. It narrows to 50mm. What is the throat velocity?","options":[{"id":"a","label":"A) 8.0 m/s (4× faster due to diameter squared!)","correct":True},{"id":"b","label":"B) 4.0 m/s","correct":False}],"solution":["v2 = v1 · (d1/d2)² = 2.0 · (100/50)² = 2.0 · 4 = 8.0 m/s."]}]
        ),
        (
            "Bernoulli's Principle: Conservation of Fluid Energy", "Energy Conservation",
            "Pressure drops where fluid velocity increases along a streamline.",
            "High storm winds tearing roofs off houses because fast wind creates a low-pressure suction zone above the roof.",
            "Along a frictionless streamline, total mechanical energy is constant: P/ρg + v²/2g + z = constant (Pressure Head + Velocity Head + Elevation Head).",
            [{"sym":"v²/2g","name":"Velocity Head","meaning":"Kinetic energy expressed as fluid height (m)"}],
            [{"label":"Bernoulli Equation","math":"\\frac{P_1}{\\rho g} + \\frac{v_1^2}{2g} + z_1 = \\frac{P_2}{\\rho g} + \\frac{v_2^2}{2g} + z_2","desc":"Constant total head"}],
            "pipe_hydraulics",
            [{"id":"fluid_diameter","label":"Diameter (m)","min":0.05,"max":0.3,"step":0.01,"val":0.1,"unit":"m"}],
            [{"id":"f4-p1","title":"Problem 1: Venturi Pressure Drop","statement":"In horizontal pipe flow, water velocity increases from 2.0 m/s to 6.0 m/s. What is static pressure drop ΔP?","options":[{"id":"a","label":"A) 16.0 kPa drop","correct":True},{"id":"b","label":"B) 32.0 kPa","correct":False}],"solution":["ΔP = 0.5 · ρ · (v2² - v1²) = 0.5 · 1000 · (36 - 4) = 16,000 Pa = 16.0 kPa."]}]
        ),
        (
            "Dynamic vs Kinematic Viscosity (μ and ν)", "Viscous Shear",
            "Why honey resists flowing compared to water, and kinematic viscosity ν = μ/ρ.",
            "Automotive engine motor oils graded by viscosity (e.g. 0W-20 vs 20W-50) across operating temperatures.",
            "Dynamic viscosity μ measures internal fluid shear resistance (Pa·s). Kinematic viscosity ν = μ/ρ normalizes by fluid density (m²/s or centistokes).",
            [{"sym":"μ","name":"Dynamic Viscosity","meaning":"Shear stress / velocity gradient (Pa·s)"},{"sym":"ν","name":"Kinematic Viscosity","meaning":"ν = μ / ρ (m²/s)"}],
            [{"label":"Kinematic Viscosity Relation","math":"\\nu = \\frac{\\mu}{\\rho}","desc":"Diffusion rate of fluid momentum"}],
            "pipe_hydraulics",
            [{"id":"fluid_diameter","label":"Diameter (m)","min":0.05,"max":0.3,"step":0.01,"val":0.12,"unit":"m"}],
            [{"id":"f5-p1","title":"Problem 1: Water Kinematic Viscosity","statement":"Water has μ = 1.0 × 10⁻³ Pa·s and ρ = 1,000 kg/m³. What is kinematic viscosity ν?","options":[{"id":"a","label":"A) 1.0 × 10⁻⁶ m²/s (1.0 cSt)","correct":True},{"id":"b","label":"B) 1.0 m²/s","correct":False}],"solution":["ν = 1.0e-3 / 1000 = 1.0e-6 m²/s."]}]
        ),
        (
            "Laminar vs Turbulent Pipe Flow (Reynolds Number)", "Flow Regimes",
            "Smooth parallel streamlines (Re < 2300) vs chaotic turbulent mixing (Re > 4000).",
            "Quiet blood flow in healthy smooth arteries vs noisy turbulent murmurs through constricted valves.",
            "Reynolds number Re = v D / ν balances inertial momentum against viscous damping. Above Re ≈ 2,300, laminar flow destabilizes into turbulent eddies, multiplying wall friction.",
            [{"sym":"Re","name":"Reynolds Number","meaning":"Re = v D / ν (dimensionless)"}],
            [{"label":"Pipe Reynolds Number","math":"Re = \\frac{v · D}{\\nu} = \\frac{\\rho · v · D}{\\mu}","desc":"Critical transition at Re ≈ 2,300"}],
            "pipe_hydraulics",
            [{"id":"fluid_flow","label":"Flow Rate Q (L/s)","min":5,"max":80,"step":5,"val":30,"unit":"L/s"}],
            [{"id":"f6-p1","title":"Problem 1: Classifying Flow Regime","statement":"Water flows at 1.5 m/s in a 50mm pipe (ν = 1.0e-6 m²/s). What is the flow regime?","options":[{"id":"a","label":"A) Re = 75,000 (Fully turbulent!)","correct":True},{"id":"b","label":"B) Re = 1,500 (Laminar)","correct":False}],"solution":["Re = 1.5 · 0.050 / 1.0e-6 = 75,000. Re > 4000, so flow is highly turbulent."]}]
        ),
        (
            "Darcy-Weisbach Equation & Moody Friction Factor", "Friction Head Loss",
            "Calculating friction loss along straight pipe runs.",
            "Why long-distance oil pipelines require booster pumping stations every 80 km to restore lost pressure.",
            "Friction head loss h_f = f (L/D) (v²/2g). The Darcy friction factor f depends on Reynolds number and pipe roughness ratio ε/D, determined from the Moody diagram.",
            [{"sym":"h_f","name":"Friction Head Loss","meaning":"Energy lost to wall shear in meters (m)"},{"sym":"f","name":"Darcy Friction Factor","meaning":"Dimensionless resistance coefficient"}],
            [{"label":"Darcy-Weisbach Equation","math":"h_f = f · \\frac{L}{D} · \\frac{v^2}{2g}","desc":"Head loss scales with length and v²"}],
            "pipe_hydraulics",
            [{"id":"fluid_length","label":"Pipe Length L (m)","min":50,"max":500,"step":25,"val":150,"unit":"m"},{"id":"fluid_diameter","label":"Diameter D (m)","min":0.05,"max":0.3,"step":0.01,"val":0.12,"unit":"m"}],
            [{"id":"f7-p1","title":"Problem 1: Friction Loss in 100m Pipe","statement":"In 100m of 100mm pipe (f = 0.02) at v = 2.0 m/s, what is friction head loss h_f?","options":[{"id":"a","label":"A) h_f = 4.08 meters of head","correct":True},{"id":"b","label":"B) 40.8 meters","correct":False}],"solution":["h_f = 0.02 · (100 / 0.10) · (4.0 / 19.62) = 0.02 · 1000 · 0.2039 = 4.077 m."]}]
        ),
        (
            "Minor Losses: Valves, Tees & Bends (K Factors)", "Piping Components",
            "Fittings and valves often produce more resistance than the pipe itself.",
            "A single partially closed globe valve can create as much friction head loss as 50 meters of straight pipe.",
            "Every elbow, tee, check valve, and reducer causes flow separation. Minor loss h_m = K (v²/2g), where K is the component loss coefficient.",
            [{"sym":"K","name":"Minor Loss Coefficient","meaning":"Fitting loss factor (dimensionless)"}],
            [{"label":"Minor Head Loss Equation","math":"h_m = K · \\frac{v^2}{2g}","desc":"Component resistance loss"}],
            "pipe_hydraulics",
            [{"id":"fluid_flow","label":"Flow Q (L/s)","min":10,"max":100,"step":5,"val":40,"unit":"L/s"}],
            [{"id":"f8-p1","title":"Problem 1: Valve Head Loss","statement":"A valve with K = 5.0 flows water at v = 3.0 m/s. What is head loss across the valve?","options":[{"id":"a","label":"A) h_m = 2.29 meters","correct":True},{"id":"b","label":"B) 10.5 meters","correct":False}],"solution":["h_m = 5.0 · (9.0 / 19.62) = 5.0 · 0.4587 = 2.293 m."]}]
        ),
        (
            "Hydraulic Grade Line (HGL) & Siphon Limits", "Hydraulic Profiling",
            "Why siphons break if the pipe crest exceeds 10 meters above water level.",
            "Municipal water distribution aqueducts keeping HGL above pipe crowns to prevent negative pressure collapse.",
            "The Hydraulic Grade Line represents piezometric head P/ρg + z. If the physical pipe rises above the HGL, static pressure drops below atmospheric. At ~10.3m vacuum, water boils into vapor, breaking the siphon.",
            [{"sym":"HGL","name":"Hydraulic Grade Line","meaning":"P/ρg + z (m)"}],
            [{"label":"Max Siphon Height","math":"h_{max} \\approx \\frac{P_{atm}}{\\rho g} \\approx 10.33 \\text{ m}","desc":"Theoretical barometric limit"}],
            "pipe_hydraulics",
            [{"id":"fluid_elevation","label":"Static Lift (m)","min":2,"max":30,"step":2,"val":15,"unit":"m"}],
            [{"id":"f9-p1","title":"Problem 1: Can a Siphon Lift Over a 12m Hill?","statement":"Can an unpowered water siphon lift water over a 12-meter hill at sea level?","options":[{"id":"a","label":"A) No, atmospheric pressure only supports ~10.3m of water head (cavitation occurs)","correct":True},{"id":"b","label":"B) Yes, siphons have no limit","correct":False}],"solution":["Maximum vacuum head = Patm / (ρg) = 101,325 / (1000 · 9.81) = 10.33m. Vapor lock halts flow."]}]
        ),
        (
            "Pump System Curve, Operating Point & Cavitation (NPSH)", "Pumping Machinery",
            "Where the pump performance curve intersects the piping system resistance curve.",
            "An undersized suction pipe causes cavitation bubbles that implode and destroy stainless steel impellers.",
            "A centrifugal pump produces a characteristic head curve H_p(Q). The piping system requires H_sys = Δz + K_sys Q². The system operates at the exact intersection. Net Positive Suction Head (NPSH) must exceed vapor pressure to prevent cavitation.",
            [{"sym":"NPSH","name":"Net Positive Suction Head","meaning":"Suction margin above vapor pressure (m)"}],
            [{"label":"System Head Equation","math":"H_{sys} = \\Delta z + K_{sys} · Q^2","desc":"Static elevation plus parabolic friction"}],
            "pipe_hydraulics",
            [{"id":"fluid_flow","label":"Flow Q (L/s)","min":10,"max":120,"step":5,"val":60,"unit":"L/s"},{"id":"fluid_elevation","label":"Elevation Lift Δz","min":5,"max":40,"step":5,"val":20,"unit":"m"}],
            [{"id":"f10-p1","title":"Problem 1: System Curve Equilibrium","statement":"If a pump generates 30m head at 20 L/s and system requires 25m, what happens?","options":[{"id":"a","label":"A) Flow will increase until system resistance rises to match pump head exactly","correct":True},{"id":"b","label":"B) Flow stops","correct":False}],"solution":["The operating point naturally settles where pump head equals system head."]}]
        )
    ]
    return make_track(
        "fluids", "Fluid Mechanics & Hydraulics", "💧", "Hydraulics",
        "Hydrostatics, continuity, Bernoulli with head loss, Darcy-Weisbach friction, and pump curves.",
        "Capstone Project: High-Rise Water Pumping & Distribution System",
        "Design a multi-stage centrifugal pump system to deliver 50 L/s of water to a 120m skyscraper rooftop tank while overcoming pipe friction and avoiding cavitation (NPSH margin >= 2.0m).",
        [
            {"label": "Delivery Flow Rate", "req": ">= 50.0 L/s"},
            {"label": "Total Dynamic Head", "req": ">= 135.0 m"},
            {"label": "Pump Efficiency", "req": ">= 75.0%"},
            {"label": "NPSH Cavitation Margin", "req": ">= 2.0 m"}
        ],
        [
            {"id": "cap_fluids_diam", "label": "Pipe Diameter D (mm)", "min": 100, "max": 300, "step": 10, "val": 150, "unit": "mm"},
            {"id": "cap_fluids_power", "label": "Motor Power (kW)", "min": 45, "max": 120, "step": 5, "val": 90, "unit": "kW"},
            {"id": "cap_fluids_impeller", "label": "Impeller Diam (mm)", "min": 200, "max": 400, "step": 10, "val": 310, "unit": "mm"}
        ],
        t2_lessons
    )
