# tracks_materials_civil.py
# Defines Track 10: Materials Science, Track 11: Statics & Structures, Track 12: Civil & Geotechnical

from curriculum_base import make_track

def get_materials_track():
    lessons = [
        (
            "Engineering Stress (σ = F/A) & Engineering Strain (ε = ΔL/L)", "Stress-Strain Basics",
            "Normalizing forces and deformations so material properties are independent of part size.",
            "Calculating whether a 10mm bolt or a 20mm bolt is required to support a 5-ton passenger elevator safely.",
            "Stress σ is force per unit area (Pascals, Pa; 1 MPa = 1 N/mm²). Strain ε is fractional elongation ΔL / L_0 (dimensionless). This allows comparing structural steel against aluminum regardless of bar size.",
            [{"sym":"σ","name":"Normal Stress","meaning":"Force per unit area: σ = F / A (MPa)"},{"sym":"ε","name":"Normal Strain","meaning":"Deformation ratio: ε = ΔL / L_0"}],
            [{"label":"Engineering Stress","math":"\\sigma = \\frac{F}{A_0}","desc":"Nominal tensile or compressive stress"},{"label":"Engineering Strain","math":"\\varepsilon = \\frac{\\Delta L}{L_0}","desc":"Fractional dimensional change"}],
            "materials_tensile",
            [{"id":"mat_force","label":"Tensile Force (kN)","min":10,"max":150,"step":5,"val":65,"unit":"kN"}],
            [{"id":"mat1-p1","title":"Problem 1: Calculating Tensile Stress","statement":"A 100 kN tensile force pulls a steel bar with cross-section A = 500 mm². What is stress σ?",
             "options":[{"id":"a","label":"A) 200 MPa (200 N/mm²)","correct":True},{"id":"b","label":"B) 50 MPa","correct":False}],"solution":["σ = F / A = 100,000 N / 500 mm² = 200 N/mm² = 200 MPa."]}]
        ),
        (
            "Hooke's Law & Young's Modulus of Elasticity (E)", "Material Stiffness",
            "The atomic spring constant: how much a material stretches elastically under load.",
            "Why structural steel (E = 200 GPa) deflects 3 times less than aluminum (E = 70 GPa) under identical geometry.",
            "In the elastic zone, atoms stretch like tiny interatomic springs. Stress is proportional to strain: σ = E · ε. When load is removed, the material springs back completely with zero permanent deformation.",
            [{"sym":"E","name":"Young's Modulus","meaning":"Elastic stiffness in Pascals (GPa)"}],
            [{"label":"Hooke's Law (1D)","math":"\\sigma = E · \\varepsilon","desc":"Linear elastic behavior"}],
            "materials_tensile",
            [{"id":"mat_force","label":"Applied Load (kN)","min":10,"max":100,"step":5,"val":50,"unit":"kN"}],
            [{"id":"mat2-p1","title":"Problem 1: Elastic Strain in Steel","statement":"A steel rod with E = 200 GPa is stressed to σ = 300 MPa. What is its elastic strain ε?",
             "options":[{"id":"a","label":"A) ε = 0.0015 (0.15% elongation)","correct":True},{"id":"b","label":"B) ε = 1.5","correct":False}],"solution":["ε = σ / E = 300e6 / 200e9 = 0.0015."]}]
        ),
        (
            "Shear Stress (τ = V/A) & Shear Modulus (G)", "Shearing Forces",
            "Slicing forces that slide parallel atomic planes past each other.",
            "Sizing drive shaft diameter to transmit 400 N·m engine torque without twisting apart.",
            "Shear stress τ acts parallel to the cross-sectional surface. Shear strain γ measures angular distortion. The shear modulus G = E / [2(1 + ν)] links shear stress to angular shear strain: τ = G · γ.",
            [{"sym":"τ","name":"Shear Stress","meaning":"Parallel slicing force per area (MPa)"},{"sym":"G","name":"Shear Modulus","meaning":"Shear stiffness (GPa)"}],
            [{"label":"Shear Modulus Relation","math":"G = \\frac{E}{2 · (1 + \\nu)}","desc":"Isotropic elastic relation with Poisson's ratio"}],
            "materials_tensile",
            [{"id":"mat_force","label":"Shear Force (kN)","min":10,"max":120,"step":5,"val":40,"unit":"kN"}],
            [{"id":"mat3-p1","title":"Problem 1: Calculating Shear Modulus","statement":"For steel with E = 200 GPa and Poisson's ratio ν = 0.30, what is Shear Modulus G?",
             "options":[{"id":"a","label":"A) G = 76.9 GPa","correct":True},{"id":"b","label":"B) G = 200 GPa","correct":False}],"solution":["G = E / [2 · (1 + ν)] = 200 / [2 · 1.30] = 76.92 GPa."]}]
        ),
        (
            "Poisson's Ratio (ν = -ε_lat / ε_axial)", "Lateral Contraction",
            "Why stretching a rubber band makes it visibly thinner in width.",
            "Rubber has ν ≈ 0.50 (incompressible) while cork has ν ≈ 0.0 (does not expand sideways when forced into a bottle).",
            "When a solid is stretched axially, Poisson's ratio ν measures how much it contracts laterally: ν = -ε_lateral / ε_axial. For most metals, ν ≈ 0.28 to 0.33.",
            [{"sym":"ν","name":"Poisson's Ratio","meaning":"Lateral / axial strain ratio (dimensionless)"}],
            [{"label":"Poisson Contraction","math":"\\varepsilon_{lat} = -\\nu · \\varepsilon_{axial}","desc":"Transverse strain under axial load"}],
            "materials_tensile",
            [{"id":"mat_diam","label":"Diameter (mm)","min":8,"max":25,"step":1,"val":16,"unit":"mm"}],
            [{"id":"mat4-p1","title":"Problem 1: Lateral Contraction in Aluminum","statement":"An aluminum bar (ν = 0.33) stretches axially by +0.003. What is its lateral strain?",
             "options":[{"id":"a","label":"A) -0.00099 (Contracts in thickness by ~0.1%)","correct":True},{"id":"b","label":"B) +0.003","correct":False}],"solution":["ε_lat = -0.33 · 0.003 = -0.00099."]}]
        ),
        (
            "Tensile Testing: Yield Strength & 0.2% Offset", "Plastic Deformation",
            "The boundary where metal stops springing back and permanently bends.",
            "Automobile crumple zones engineered to yield plastically and absorb crash kinetic energy safely.",
            "Dislocations slip through the metal crystal lattice at the Yield Point σ_y. The 0.2% offset rule draws a line parallel to Young's modulus starting at 0.002 strain to define standardized yield strength.",
            [{"sym":"σ_y","name":"Yield Strength","meaning":"Onset of permanent plastic deformation (MPa)"}],
            [{"label":"0.2% Offset Yield Criterion","math":"\\sigma_y = \\sigma(\\varepsilon = \\varepsilon_{elastic} + 0.002)","desc":"Standard engineering yield definition"}],
            "materials_tensile",
            [{"id":"mat_force","label":"Tensile Force (kN)","min":20,"max":160,"step":5,"val":75,"unit":"kN"}],
            [{"id":"mat5-p1","title":"Problem 1: Why Use 0.2% Offset?","statement":"Why do engineering standards use a '0.2% offset' to define yield strength σ_y?",
             "options":[{"id":"a","label":"A) Most metals transition smoothly without a sharp kink, requiring a standard reference point","correct":True},{"id":"b","label":"B) 0.2% is the fracture point","correct":False}],"solution":["The 0.2% offset creates an unambiguous standard reference point for onset of permanent plastic deformation."]}]
        ),
        (
            "Ultimate Tensile Strength (UTS) & Necking", "Failure Limits",
            "Maximum engineering stress before localized cross-section thinning begins.",
            "Deep drawing sheet metal into beverage cans and vehicle fenders without tearing.",
            "As strain hardening reaches its limit, deformation concentrates into a localized region called a 'neck'. The cross-sectional area shrinks rapidly, causing engineering stress to drop until brittle or ductile fracture occurs.",
            [{"sym":"σ_{uts}","name":"Ultimate Tensile Strength","meaning":"Peak engineering stress on curve (MPa)"}],
            [{"label":"True Stress vs Engineering Stress","math":"\\sigma_{true} = \\sigma_{eng} · (1 + \\varepsilon_{eng})","desc":"Accounts for cross-sectional area reduction"}],
            "materials_tensile",
            [{"id":"mat_force","label":"Load (kN)","min":30,"max":180,"step":5,"val":90,"unit":"kN"}],
            [{"id":"mat6-p1","title":"Problem 1: Behavior Past UTS","statement":"What happens to a tensile specimen once it passes its Ultimate Tensile Strength (UTS)?",
             "options":[{"id":"a","label":"A) Localized necking begins and engineering stress drops until fracture","correct":True},{"id":"b","label":"B) The material becomes 10× stronger","correct":False}],"solution":["At UTS, deformation concentrates into a localized neck where true cross-sectional area shrinks rapidly."]}]
        ),
        (
            "Factor of Safety (FoS) & Allowable Stress", "Safety Margins",
            "The ratio of material structural capability to maximum expected working stress.",
            "Civil highway bridges designed with FoS = 2.0; passenger elevators with FoS = 4.0; orbital rockets with FoS = 1.25.",
            "To account for material imperfections, manufacturing tolerances, and unexpected overload spikes, engineers derate working stresses: σ_allowable = σ_yield / FoS.",
            [{"sym":"FoS","name":"Factor of Safety","meaning":"FoS = σ_yield / σ_allowable"}],
            [{"label":"Allowable Stress Formula","math":"\\sigma_{allow} = \\frac{\\sigma_{yield}}{\\text{FoS}}","desc":"Safe working stress limit"}],
            "materials_tensile",
            [{"id":"mat_diam","label":"Rod Diam (mm)","min":10,"max":25,"step":1,"val":16,"unit":"mm"}],
            [{"id":"mat7-p1","title":"Problem 1: Sizing Safe Allowable Stress","statement":"A steel has yield strength σ_y = 360 MPa. If design FoS = 1.8, what is maximum allowable stress?",
             "options":[{"id":"a","label":"A) 200 MPa (σ_y / FoS)","correct":True},{"id":"b","label":"B) 648 MPa","correct":False}],"solution":["σ_allow = 360 / 1.8 = 200 MPa."]}]
        ),
        (
            "Cyclic Fatigue: The S-N Curve (Wöhler) & Endurance Limit", "Metal Fatigue",
            "Why parts fail at low stress after millions of microscopic vibration cycles.",
            "Aloha Airlines Flight 243 cabin roof tearing off in mid-air from cyclic cabin pressurization micro-cracks.",
            "Cyclic stress causes micro-cracks at rivet holes and grain boundaries to coalesce over time. Ferrous steels exhibit an Endurance Limit S_e: below this threshold, the part will theoretically survive infinite cycles!",
            [{"sym":"S_e","name":"Endurance Limit","meaning":"Cyclic stress for infinite fatigue life (~0.5 UTS)"},{"sym":"N_f","name":"Cycles to Failure","meaning":"Fatigue cycle life"}],
            [{"label":"Basquin's Fatigue Law","math":"\\sigma_a = \\sigma_f' · (2N_f)^b","desc":"High-cycle fatigue power law"}],
            "materials_tensile",
            [{"id":"mat_force","label":"Cyclic Stress Amp","min":20,"max":100,"step":5,"val":50,"unit":"kN"}],
            [{"id":"mat8-p1","title":"Problem 1: Steel vs Aluminum Fatigue","statement":"What is unique about ferrous steels compared to aluminum under cyclic fatigue?",
             "options":[{"id":"a","label":"A) Steel has a true Endurance Limit S_e: below this stress it has theoretical infinite life!","correct":True},{"id":"b","label":"B) Aluminum never fatigues","correct":False}],"solution":["Ferrous metals have an endurance limit (~50% of UTS). Aluminum has no endurance limit and will eventually fail if cycled long enough."]}]
        ),
        (
            "Stress Concentration Factors (K_t) at Holes & Fillets", "Geometric Stress Raisers",
            "Why sharp interior corners multiply local stress by 300% and initiate cracks.",
            "De Havilland Comet jetliner crashes caused by square window corners concentrating cabin pressurization stress.",
            "Force lines bunch up around geometric discontinuities (holes, keyways, sharp inside corners). Local peak stress is σ_peak = K_t · σ_nominal, where K_t is the Stress Concentration Factor.",
            [{"sym":"K_t","name":"Stress Concentration Factor","meaning":"Peak stress / nominal stress (typically 2.0 to 3.5)"}],
            [{"label":"Stress Concentration Relation","math":"\\sigma_{max} = K_t · \\sigma_{nom}","desc":"Amplification of stress at geometric notches"}],
            "materials_tensile",
            [{"id":"mat_force","label":"Nominal Load","min":20,"max":100,"step":5,"val":50,"unit":"kN"}],
            [{"id":"mat9-p1","title":"Problem 1: Peak Stress at a Hole","statement":"A plate with a center hole carries nominal stress σ_nom = 80 MPa. If K_t = 3.0, what is peak stress at the hole edge?",
             "options":[{"id":"a","label":"A) 240 MPa (easily causes localized yielding or fatigue cracks!)","correct":True},{"id":"b","label":"B) 80 MPa","correct":False}],"solution":["σ_peak = 3.0 · 80 = 240 MPa."]}]
        ),
        (
            "Creep, Hardness & Charpy Impact Toughness", "Extreme Environments",
            "High-temperature elongation over time and cold-temperature brittle fracture.",
            "Why the Titanic's hull steel shattered brittlely upon hitting an iceberg in freezing ocean water.",
            "Creep is time-dependent plastic flow at elevated temperatures (T > 0.4 T_melt). Impact toughness measures energy absorbed during high-speed fracture (Charpy test). Cold drops metals below their Ductile-to-Brittle Transition Temperature.",
            [{"sym":"DBTT","name":"Transition Temp","meaning":"Ductile-to-brittle transition temperature"}],
            [{"label":"Steady-State Creep Rate","math":"\\dot{\\varepsilon}_{creep} = A · \\sigma^n · e^{-\\frac{Q}{RT}}","desc":"Exponential thermally activated creep"}],
            "materials_tensile",
            [{"id":"mat_force","label":"Impact Energy","min":10,"max":120,"step":10,"val":50,"unit":"J"}],
            [{"id":"mat10-p1","title":"Problem 1: Titanic Hull Failure","statement":"Why did the Titanic's hull steel shatter brittlely upon hitting the iceberg in 1912?",
             "options":[{"id":"a","label":"A) Freezing ocean water dropped the steel below its Ductile-to-Brittle Transition Temperature","correct":True},{"id":"b","label":"B) Ice was harder than steel","correct":False}],"solution":["Early 20th century steels with high sulfur/phosphorus content underwent severe embrittlement below freezing."]}]
        )
    ]
    return make_track(
        "materials", "Materials Science & Solid Mechanics", "🧱", "Materials",
        "Stress-strain curves, Young's modulus, yield vs UTS, Poisson's ratio, and cyclic fatigue S-N curves.",
        "Capstone Project: Aircraft Main Wing Spar Material Selection & Sizing",
        "Evaluate Aerospace Grade 7075-T6 Aluminum vs Ti-6Al-4V Titanium vs Carbon Fiber Composite for a wing spar carrying 45 kN bending load across 100,000 flight pressurization cycles with FoS >= 1.5.",
        [{"label":"Working Stress Margin","req":"<= 280 MPa"},{"label":"Fatigue Cycles","req":">= 100,000"},{"label":"Weight Sizing Target","req":"<= 18.5 kg"}],
        [{"id":"cap_mat_alloy","label":"Alloy (1:Al 7075, 2:Ti-6Al-4V, 3:CFRP)","min":1,"max":3,"step":1,"val":1,"unit":""},{"id":"cap_mat_thick","label":"Flange Thickness (mm)","min":8,"max":25,"step":1,"val":14,"unit":"mm"}],
        lessons
    )

def get_statics_track():
    lessons = [
        (
            "Free Body Diagrams (FBD): Isolating Supports & Forces", "Statics Foundation",
            "Drawing the isolated boundary of a body to reveal every applied force and reaction.",
            "The #1 skill that separates successful civil/mechanical engineers from catastrophic structural collapses.",
            "An FBD cuts a component free from its surroundings. Every physical contact (pins, rollers, cables, gravity) is replaced by an explicit vector arrow representing contact forces.",
            [{"sym":"FBD","name":"Free Body Diagram","meaning":"Isolated system force diagram"}],
            [{"label":"Equilibrium Condition","math":"\\sum \\mathbf{F} = 0, \\quad \\sum \\mathbf{M} = 0","desc":"No acceleration"}],
            "statics_beam",
            [{"id":"bm_length","label":"Span L (m)","min":2,"max":12,"step":0.5,"val":6,"unit":"m"}],
            [{"id":"st1-p1","title":"Problem 1: Replacing Pin Supports","statement":"What must you include when replacing a pinned hinge support on a Free Body Diagram in 2D?",
             "options":[{"id":"a","label":"A) Two reaction forces: one vertical (R_y) and one horizontal (R_x)","correct":True},{"id":"b","label":"B) Only a moment","correct":False}],"solution":["A pin hinge prevents translation in X and Y, producing two perpendicular reaction forces."]}]
        ),
        (
            "Static Equilibrium in 2D: ΣFx = 0, ΣFy = 0, ΣM = 0", "Equations of Equilibrium",
            "Three unbreakable conservation equations ensuring an object neither slides nor tips over.",
            "Calculating crane outrigger counterweights so a 50-ton mobile crane does not flip forward when lifting.",
            "Newton's laws for stationary objects require zero acceleration. In 2D: (1) Sum of horizontal forces = 0, (2) Sum of vertical forces = 0, (3) Sum of rotational moments about any point = 0.",
            [{"sym":"Σ M = 0","name":"Moment Equilibrium","meaning":"Clockwise moments balance counter-clockwise"}],
            [{"label":"Moment of Force","math":"M = F · d_\\perp","desc":"Force times perpendicular lever arm distance"}],
            "statics_beam",
            [{"id":"bm_load_p","label":"Load P (kN)","min":5,"max":80,"step":5,"val":30,"unit":"kN"}],
            [{"id":"st2-p1","title":"Problem 1: Seesaw Balance","statement":"A 400 N child sits 2.0 m from fulcrum. Where must an 800 N adult sit to balance the seesaw?",
             "options":[{"id":"a","label":"A) 1.0 meter from the fulcrum (400 · 2 = 800 · 1)","correct":True},{"id":"b","label":"B) 2.0 meters","correct":False}],"solution":["Σ M = 0 => (400 N · 2.0 m) - (800 N · x) = 0 => 800 = 800 x => x = 1.0 m."]}]
        ),
        (
            "Support Types: Pins, Rollers & Cantilever Clamps", "Boundary Restraints",
            "Why bridges are built with roller expansion bearings at one end to permit thermal expansion.",
            "A bridge expanding 50mm in summer sun would buckle and destroy its concrete abutments without roller expansion joints.",
            "Pin supports provide 2 reactions (R_x, R_y). Roller supports provide 1 reaction perpendicular to track (R_y), permitting free expansion. Fixed cantilever clamps provide 3 reactions (R_x, R_y, M).",
            [{"sym":"R_A, R_B","name":"Support Reactions","meaning":"Reactive ground forces holding beam in place"}],
            [{"label":"Support Degrees of Restraint","math":"r_{pin} = 2, \\quad r_{roller} = 1, \\quad r_{fixed} = 3","desc":"Number of restrained degrees of freedom"}],
            "statics_beam",
            [{"id":"bm_load_pos","label":"Load Pos a (m)","min":1,"max":5,"step":0.5,"val":3,"unit":"m"}],
            [{"id":"st3-p1","title":"Problem 1: Fixed Cantilever Reactions","statement":"How many reaction components does a rigid, fixed cantilever wall support provide in 2D?",
             "options":[{"id":"a","label":"A) Three: R_x, R_y, and a bending moment M","correct":True},{"id":"b","label":"B) One: R_y only","correct":False}],"solution":["A rigidly clamped fixed support prevents vertical movement, horizontal movement, and rotation."]}]
        ),
        (
            "Truss Analysis: The Method of Joints", "Truss Mechanics",
            "Isolating each pin joint to calculate internal member tension and compression forces.",
            "Bicycle frames, roof trusses, and railway bridge frameworks supporting heavy freight trains.",
            "A truss consists of straight members joined at frictionless pins. Because forces are axial (tension or compression), isolating each joint provides two concurrent force equations: Σ F_x = 0, Σ F_y = 0.",
            [{"sym":"T / C","name":"Tension / Compression","meaning":"Tension pulls away from joint (+); Compression pushes into joint (-)"}],
            [{"label":"Joint Equilibrium","math":"\\sum F_x = 0, \\quad \\sum F_y = 0","desc":"Applied at each concurrent truss joint"}],
            "statics_beam",
            [{"id":"bm_load_p","label":"Truss Apex Load","min":10,"max":100,"step":5,"val":40,"unit":"kN"}],
            [{"id":"st4-p1","title":"Problem 1: Moment Equations at Truss Joints","statement":"At a single pin joint in a truss, what equation can you NOT use to solve member forces?",
             "options":[{"id":"a","label":"A) Σ M = 0 (All forces meet at a concurrent point, so moments are automatically zero)","correct":True},{"id":"b","label":"B) Σ F_y = 0","correct":False}],"solution":["Because all truss forces are concurrent at the pin center, only Σ F_x = 0 and Σ F_y = 0 apply at a joint."]}]
        ),
        (
            "Truss Analysis: The Method of Sections", "Fast Truss Sizing",
            "Slicing through three truss members to directly solve internal forces in bridge centers.",
            "Sizing the critical center chord steel members of a 100-meter railway span without solving 50 individual joints.",
            "Cutting an imaginary section through an entire truss exposes internal member forces. Taking moments about convenient joint intersections solves critical chord loads directly in one step.",
            [{"sym":"F_{member}","name":"Internal Axial Force","meaning":"Direct tension or compression in truss bar (kN)"}],
            [{"label":"Section Equilibrium","math":"\\sum M_{joint} = 0","desc":"Solves one unknown member force directly"}],
            "statics_beam",
            [{"id":"bm_load_p","label":"Load P (kN)","min":10,"max":100,"step":5,"val":50,"unit":"kN"}],
            [{"id":"st5-p1","title":"Problem 1: Cutting Member Limits","statement":"Why can you generally cut through a maximum of three unknown members in the Method of Sections?",
             "options":[{"id":"a","label":"A) Because there are only three independent 2D equilibrium equations (ΣFx, ΣFy, ΣM)","correct":True},{"id":"b","label":"B) Because trusses only have three sides","correct":False}],"solution":["Three independent equilibrium equations can solve at most three algebraic unknowns."]}]
        ),
        (
            "Zero-Force Members in Bridge & Roof Trusses", "Truss Inspection",
            "Spotting members that carry zero load under primary static conditions by inspection.",
            "Zero-force members provide essential lateral buckling stability when unexpected crosswinds blow.",
            "Rules: (1) If two non-collinear members meet at an unloaded joint, both carry zero force. (2) If three members meet at an unloaded joint where two are collinear, the third is a zero-force member.",
            [{"sym":"F = 0","name":"Zero-Force Member","meaning":"Carries zero axial force under current load case"}],
            [{"label":"Zero-Force Inspection Rule","math":"F_3 = 0 \\quad \\text{if } F_1, F_2 \\text{ are collinear & joint unloaded}","desc":"Rapid structural inspection"}],
            "statics_beam",
            [{"id":"bm_load_p","label":"Load P","min":10,"max":100,"step":5,"val":30,"unit":"kN"}],
            [{"id":"st6-p1","title":"Problem 1: Inspecting Unloaded Joints","statement":"Two non-collinear truss members meet at an unloaded joint. What are their internal forces?",
             "options":[{"id":"a","label":"A) Both are zero-force members!","correct":True},{"id":"b","label":"B) Both carry 100 kN","correct":False}],"solution":["If only two non-collinear members meet at a joint with no external load, both must carry zero force."]}]
        ),
        (
            "Internal Beam Slices: Normal, Shear & Bending Moment", "Internal Beam Forces",
            "Cutting an imaginary cross-section through a loaded beam to reveal internal stress.",
            "Knowing why floor joists crack on their bottom surface under heavy weight instead of their top.",
            "Slicing an internal cross-section exposes three internal equilibrium resultants: Normal force N(x), Shear force V(x), and Bending moment M(x). Downward bending puts top fibers in compression and bottom in tension.",
            [{"sym":"V(x)","name":"Shear Force","meaning":"Vertical slicing force across section (kN)"},{"sym":"M(x)","name":"Bending Moment","meaning":"Rotational bending torque curling section (kN·m)"}],
            [{"label":"Internal Resultant Equations","math":"\\sum F_x = 0, \\quad \\sum F_y = 0, \\quad \\sum M_{cut} = 0","desc":"Solves internal V(x) and M(x)"}],
            "statics_beam",
            [{"id":"bm_load_p","label":"Point Load P","min":10,"max":80,"step":5,"val":30,"unit":"kN"}],
            [{"id":"st7-p1","title":"Problem 1: Tension vs Compression in Beams","statement":"When a simply supported beam bends downward under gravity load, the top fibers are in:",
             "options":[{"id":"a","label":"A) Compression (shortening), while bottom fibers are in Tension (stretching)","correct":True},{"id":"b","label":"B) Pure tension throughout","correct":False}],"solution":["Curling downward compresses the top face and stretches the bottom face."]}]
        ),
        (
            "Shear Force Diagrams (SFD): dV/dx = -w(x)", "Shear Distribution",
            "Graphing the vertical slicing load along every millimeter of a beam.",
            "Locating where to add vertical steel stirrups in concrete beams to prevent 45° diagonal shear cracks.",
            "The differential relationship dV/dx = -w(x) proves that the slope of the Shear Force Diagram equals the negative of the distributed load. Concentrated point loads create instantaneous vertical step jumps.",
            [{"sym":"w(x)","name":"Distributed Load","meaning":"Load per unit length: kN/m"}],
            [{"label":"Differential Shear Relation","math":"\\frac{dV}{dx} = -w(x)","desc":"Shear is the integral of distributed load"}],
            "statics_beam",
            [{"id":"bm_load_p","label":"Load P (kN)","min":10,"max":60,"step":5,"val":30,"unit":"kN"}],
            [{"id":"st8-p1","title":"Problem 1: Shape of SFD Under Point Load","statement":"A simply supported beam carries a point load P at midpoint. What shape is the Shear Force Diagram?",
             "options":[{"id":"a","label":"A) Constant positive step, dropping abruptly by P at load point, then constant negative step","correct":True},{"id":"b","label":"B) Parabolic curve","correct":False}],"solution":["Point loads create instant vertical step discontinuities in shear force."]}]
        ),
        (
            "Bending Moment Diagrams (BMD): dM/dx = V(x)", "Moment Distribution",
            "The bending moment is the mathematical integral of the shear force.",
            "The peak bending moment occurs at the exact cross-section where shear force passes through zero.",
            "Because dM/dx = V(x), change in bending moment between two points equals the area under the Shear Force Diagram. Where shear crosses zero (V = 0), bending moment reaches its absolute peak maximum.",
            [{"sym":"M_{max}","name":"Maximum Bending Moment","meaning":"Critical structural design moment (kN·m)"}],
            [{"label":"Max Moment: Simply Supported (Center Point Load)","math":"M_{max} = \\frac{P · L}{4}","desc":"Standard textbook benchmark"}],
            "statics_beam",
            [{"id":"bm_length","label":"Span L (m)","min":4,"max":12,"step":0.5,"val":8,"unit":"m"},{"id":"bm_load_p","label":"Load P (kN)","min":10,"max":60,"step":5,"val":40,"unit":"kN"}],
            [{"id":"st9-p1","title":"Problem 1: Max Moment Under Point Load","statement":"A simply supported 8.0m girder carries P = 40 kN at its center. What is maximum moment M_max?",
             "options":[{"id":"a","label":"A) 80 kN·m ((P · L) / 4 = (40 · 8) / 4)","correct":True},{"id":"b","label":"B) 160 kN·m","correct":False}],"solution":["M_max = (P · L) / 4 = (40 · 8.0) / 4 = 80 kN·m at the exact center."]}]
        ),
        (
            "Euler-Bernoulli Bending Stress (σ = M·y / I)", "Section Sizing",
            "Why I-beams concentrate steel in outer flanges where distance 'y' is greatest.",
            "Sizing floor joists: why a 2×8 beam is 4× stiffer than a 2×4 beam with only 2× the wood mass.",
            "Bending stress σ = (M · y) / I is zero at the neutral axis (y = 0) and maximum at outer fibers. Moment of inertia for a rectangle is I = b h³ / 12: doubling beam height increases bending resistance by 8×!",
            [{"sym":"I","name":"Second Moment of Area","meaning":"Geometric bending resistance (m⁴ or mm⁴)"},{"sym":"y","name":"Distance from Neutral Axis","meaning":"Fiber distance from center (m)"}],
            [{"label":"Euler-Bernoulli Flexure Formula","math":"\\sigma = \\frac{M · y}{I}","desc":"Linear stress distribution across beam depth"}],
            "statics_beam",
            [{"id":"bm_load_p","label":"Load P","min":10,"max":60,"step":5,"val":30,"unit":"kN"}],
            [{"id":"st10-p1","title":"Problem 1: Calculating Bending Stress","statement":"A beam has I = 2.0 × 10⁻⁵ m⁴ and experiences M = 40 kN·m. What is stress at y = 0.10 m?",
             "options":[{"id":"a","label":"A) 200 MPa ((40,000 · 0.10) / 2.0e-5)","correct":True},{"id":"b","label":"B) 20 MPa","correct":False}],"solution":["σ = (M · y) / I = (40,000 · 0.10) / 2.0e-5 = 4,000 / 2.0e-5 = 200 MPa."]}]
        )
    ]
    return make_track(
        "statics", "Statics & Structural Analysis", "🏛️", "Structures",
        "Free body diagrams, 2D equilibrium, truss analysis, shear force diagrams, and beam bending moments.",
        "Capstone Project: 30-Meter Highway Warren Truss Bridge Sizer",
        "Analyze a 30m span highway bridge truss carrying two 40-ton moving truck loads. Determine the maximum tension and compression in all members and size steel hollow structural sections with FoS >= 2.0.",
        [{"label":"Max Member Tension","req":"<= 320 kN"},{"label":"Max Member Compression","req":"<= 280 kN"},{"label":"Safety Factor FoS","req":">= 2.0"}],
        [{"id":"cap_stat_span","label":"Bay Width (m)","min":2.5,"max":5.0,"step":0.5,"val":3.75,"unit":"m"},{"id":"cap_stat_height","label":"Truss Height (m)","min":3.0,"max":6.0,"step":0.5,"val":4.5,"unit":"m"}],
        lessons
    )

def get_civil_track():
    lessons = [
        (
            "Plain Concrete Mechanics: Compressive vs Tensile Strength", "Concrete Fundamentals",
            "Why unreinforced concrete collapses in brittle tension at barely 10% of compressive strength.",
            "Pouring highway pavement slabs and building foundation footings.",
            "Concrete is artificial stone. Micro-cracks naturally exist in the cement paste matrix. Under compression, micro-cracks close; under tension, micro-cracks rapidly propagate, causing catastrophic brittle fracture.",
            [{"sym":"f'_c","name":"Compressive Strength","meaning":"28-day cylinder strength (typically 25–40 MPa)"}],
            [{"label":"Concrete Tensile Split Strength","math":"f_t \\approx 0.56 · \\sqrt{f'_c} \\approx 0.10 · f'_c","desc":"Barely 10% of compressive capacity"}],
            "civil_concrete_buckling",
            [{"id":"civ_rebar_as","label":"Rebar As (mm²)","min":400,"max":2500,"step":100,"val":1200,"unit":"mm²"}],
            [{"id":"civ1-p1","title":"Problem 1: Estimating Concrete Tensile Strength","statement":"A concrete mix has compressive strength f'_c = 30 MPa. What is its estimated tensile split strength?",
             "options":[{"id":"a","label":"A) ~3.0 MPa (barely 10% of compressive strength)","correct":True},{"id":"b","label":"B) 30 MPa","correct":False}],"solution":["Concrete is strong under compression, but weak and micro-cracked in tension (~10%)."]}]
        ),
        (
            "Reinforced Concrete (RC) Mechanics & Tension Rebar", "Composite Mechanics",
            "Placing ductile high-strength steel rebar where tensile stresses develop.",
            "Why rebar is cast at the bottom of simply supported beams and top of cantilever balconies.",
            "Steel rebar carries the tensile loads that would shatter plain concrete. Steel and concrete have almost identical coefficients of thermal expansion (α ≈ 12 × 10⁻⁶ /°C), ensuring temperature swings don't crack the bond.",
            [{"sym":"f_y","name":"Rebar Yield Strength","meaning":"Grade 60 = 420 MPa; Grade 40 = 280 MPa"}],
            [{"label":"Internal Couple Balance","math":"C = T \\implies 0.85 · f'_c · a · b = A_s · f_y","desc":"Concrete compression equals steel tension"}],
            "civil_concrete_buckling",
            [{"id":"civ_rebar_as","label":"Rebar Area A_s","min":400,"max":2000,"step":100,"val":1000,"unit":"mm²"}],
            [{"id":"civ2-p1","title":"Problem 1: Thermal Compatibility","statement":"Why can steel and concrete be cast together into composite structures without separating in summer heat?",
             "options":[{"id":"a","label":"A) They share almost identical coefficients of thermal expansion (α ≈ 12 × 10⁻⁶ /°C)","correct":True},{"id":"b","label":"B) Concrete acts as a glue","correct":False}],"solution":["Identical thermal expansion ensures seasonal temperature swings do not tear the internal bond apart."]}]
        ),
        (
            "Neutral Axis Location & Whitney Stress Block", "RC Analysis",
            "Treating concrete compression as an equivalent rectangular stress block of depth 'a'.",
            "Calculating building slab moment capacities under building code standards (ACI 318 / Eurocode 2).",
            "Concrete in tension cracks completely and carries zero load. The top compression zone is modeled as an equivalent Whitney stress block of intensity 0.85 f'_c and depth a = (A_s f_y) / (0.85 f'_c b).",
            [{"sym":"a","name":"Whitney Block Depth","meaning":"Depth of compressive concrete block (mm)"}],
            [{"label":"Whitney Block Depth Formula","math":"a = \\frac{A_s · f_y}{0.85 · f'_c · b}","desc":"Derived by setting compression C = tension T"}],
            "civil_concrete_buckling",
            [{"id":"civ_rebar_as","label":"Rebar As (mm²)","min":500,"max":2000,"step":100,"val":1200,"unit":"mm²"}],
            [{"id":"civ3-p1","title":"Problem 1: Tensile Concrete Assumption","statement":"In an RC beam, what assumption is made about the cracked concrete in the tension zone?",
             "options":[{"id":"a","label":"A) It carries ZERO tensile force (steel rebar carries 100% of tension)","correct":True},{"id":"b","label":"B) It carries 50%","correct":False}],"solution":["Building codes assume tensile concrete cracks completely, transferring all tension to steel rebar."]}]
        ),
        (
            "Nominal Bending Capacity of RC Beams (M_n)", "Beam Capacity",
            "M_n = A_s · f_y · (d - a/2): tension-compression couple moment arm.",
            "Designing reinforced concrete warehouse beams supporting heavy manufacturing equipment.",
            "The internal resisting moment is tension T multiplied by the internal lever arm (d - a/2), where d is the effective depth to the rebar centerline. M_n = A_s f_y (d - a/2).",
            [{"sym":"M_n","name":"Nominal Moment Capacity","meaning":"Theoretical bending strength before safety reduction factor (kN·m)"}],
            [{"label":"Nominal Moment Capacity Formula","math":"M_n = A_s · f_y · \\left(d - \\frac{a}{2}\\right)","desc":"Couple force times lever arm"}],
            "civil_concrete_buckling",
            [{"id":"civ_rebar_as","label":"Rebar As (mm²)","min":500,"max":2500,"step":100,"val":1000,"unit":"mm²"}],
            [{"id":"civ4-p1","title":"Problem 1: Calculating Moment Capacity","statement":"A beam has A_s = 1,000 mm² (f_y = 400 MPa) with internal lever arm (d - a/2) = 400 mm. What is M_n?",
             "options":[{"id":"a","label":"A) 160 kN·m (1,000 · 400 · 0.400)","correct":True},{"id":"b","label":"B) 40 kN·m","correct":False}],"solution":["M_n = A_s · f_y · lever_arm = (1,000e-6) · (400e6) · (0.400) = 160,000 N·m = 160 kN·m."]}]
        ),
        (
            "Steel Columns: Compressive Crushing vs Buckling", "Stability Theory",
            "Short stubby columns crush; tall slender columns spontaneously buckle sideways.",
            "Building crane collapses and scaffolding failures under vertical axial weight.",
            "A short column fails when compressive stress exceeds yield strength (P = A · σ_y). A slender column fails by elastic geometric buckling at a load far below yield stress.",
            [{"sym":"KL/r","name":"Slenderness Ratio","meaning":"Effective length divided by radius of gyration"}],
            [{"label":"Slenderness Ratio Definition","math":"\\lambda = \\frac{K · L}{r} = \\frac{K · L}{\\sqrt{I / A}}","desc":"Higher slenderness = extreme buckling hazard"}],
            "civil_concrete_buckling",
            [{"id":"civ_col_len","label":"Column Height L (m)","min":2,"max":8,"step":0.5,"val":4.5,"unit":"m"}],
            [{"id":"civ5-p1","title":"Problem 1: Why Tall Columns Buckle","statement":"Why do tall building columns fail at loads far below the steel's yield strength σ_y?",
             "options":[{"id":"a","label":"A) Lateral elastic column buckling occurs before yield stress is reached","correct":True},{"id":"b","label":"B) Gravity gets stronger","correct":False}],"solution":["Geometric instability (buckling) dominates slender compressed members."]}]
        ),
        (
            "Euler's Critical Column Buckling Load (P_cr)", "Euler Buckling",
            "P_cr = (π² · E · I) / (K · L)²: notice that doubling column height cuts load by 4×!",
            "Designing structural steel building frameworks and hydraulic cylinder ram rods.",
            "Euler proved that an axially compressed column becomes unstable at critical load P_cr = π² E I / (KL)². Notice that length L is squared in the denominator!",
            [{"sym":"P_{cr}","name":"Critical Buckling Load","meaning":"Axial load causing spontaneous sideways bowing (N)"}],
            [{"label":"Euler Buckling Formula","math":"P_{cr} = \\frac{\\pi^2 · E · I}{(K · L)^2}","desc":"Inversely proportional to length squared"}],
            "civil_concrete_buckling",
            [{"id":"civ_col_len","label":"Column Height L","min":2,"max":8,"step":0.5,"val":4.0,"unit":"m"},{"id":"civ_col_load","label":"Axial Load P","min":100,"max":800,"step":50,"val":450,"unit":"kN"}],
            [{"id":"civ6-p1","title":"Problem 1: Calculating Buckling Load","statement":"A pinned steel column has L = 4.0m, E = 200 GPa, and I = 5.0 × 10⁻⁶ m⁴. What is Euler load P_cr?",
             "options":[{"id":"a","label":"A) 617 kN","correct":True},{"id":"b","label":"B) 100 kN","correct":False}],"solution":["P_cr = (π² · 200e9 · 5.0e-6) / (4.0)² = 9,869,600 / 16 = 616,850 N ≈ 617 kN."]}]
        ),
        (
            "Effective Length Factors (K): Pin-Pin vs Fixed-Free", "Boundary Restraints",
            "How clamping column ends quadruples resistance to buckling.",
            "Why flagpole cantilevers (K = 2.0) buckle under 1/16th the load of fixed-fixed columns (K = 0.5)!",
            "Effective length K·L is the distance between zero-moment inflection points. Pinned-pinned has K = 1.0. Fixed-fixed has K = 0.5 (4× stronger!). Fixed-free flagpole has K = 2.0 (4× weaker!).",
            [{"sym":"K","name":"Effective Length Factor","meaning":"0.5 (fixed-fixed), 1.0 (pinned), 2.0 (cantilever)"}],
            [{"label":"Effective Length Relation","math":"L_e = K · L","desc":"Virtual pinned buckling length"}],
            "civil_concrete_buckling",
            [{"id":"civ_col_end","label":"End Boundary K","min":0.5,"max":2.0,"step":0.5,"val":1.0,"unit":""}],
            [{"id":"civ7-p1","title":"Problem 1: Fixed-Fixed Factor K","statement":"What is the effective length factor K for a column rigidly clamped at both base and top?",
             "options":[{"id":"a","label":"A) K = 0.50 (Effectively halves flexible length, multiplying buckling load by 4×!)","correct":True},{"id":"b","label":"B) K = 2.0","correct":False}],"solution":["Fixed-fixed ends introduce inflection points at 0.25L and 0.75L, yielding K = 0.5."]}]
        ),
        (
            "Soil as a Three-Phase Medium: Voids & Unit Weight", "Soil Basics",
            "Soil is composed of solid mineral grains, pore water, and void air spaces.",
            "Compacting highway embankments with vibrating rollers to eliminate air voids and prevent future road dips.",
            "Soil volume is partitioned into solid mineral volume V_s, water volume V_w, and air volume V_a. Void ratio e = V_v / V_s. Unit weight γ = W_total / V_total.",
            [{"sym":"e","name":"Void Ratio","meaning":"Volume of voids / volume of solids"},{"sym":"γ","name":"Soil Unit Weight","meaning":"Total weight density (typically 17–21 kN/m³)"}],
            [{"label":"Void Ratio Definition","math":"e = \\frac{V_v}{V_s} = \\frac{V_{air} + V_{water}}{V_{solid}}","desc":"Key geotechnical packing parameter"}],
            "soil_mechanics",
            [{"id":"soil_unit_wt","label":"Unit Weight γ","min":16,"max":22,"step":0.5,"val":19,"unit":"kN/m³"}],
            [{"id":"civ8-p1","title":"Problem 1: Defining Soil Porosity","statement":"What does 'Soil Porosity' n measure?",
             "options":[{"id":"a","label":"A) Volume of void spaces divided by total soil volume: V_v / V_total","correct":True},{"id":"b","label":"B) Total weight","correct":False}],"solution":["Porosity n is the percentage of total soil volume occupied by voids: n = V_v / V_tot."]}]
        ),
        (
            "Karl Terzaghi's Principle of Effective Stress (σ' = σ - u)", "Geotechnical Cornerstone",
            "Water pressure has zero shear strength; inter-granular contact stress controls everything.",
            "Why heavy rainstorms cause hillside mudslides and foundation settlement.",
            "Terzaghi proved soil shear strength and settlement depend solely on Effective Stress: σ' = σ_total - u, where u is pore water pressure. Rising water pressure pushes grains apart, destroying friction!",
            [{"sym":"σ'","name":"Effective Stress","meaning":"Grain-to-grain contact stress (kPa)"},{"sym":"u","name":"Pore Water Pressure","meaning":"Fluid pressure inside soil voids (kPa)"}],
            [{"label":"Terzaghi's Effective Stress Principle","math":"\\sigma' = \\sigma_{total} - u","desc":"Foundational law of soil mechanics"}],
            "soil_mechanics",
            [{"id":"soil_water_tbl","label":"Water Table Depth (m)","min":0,"max":6,"step":0.5,"val":3.0,"unit":"m"}],
            [{"id":"civ9-p1","title":"Problem 1: Calculating Effective Stress","statement":"Total overburden is σ = 100 kPa and pore water pressure is u = 40 kPa. What is effective stress σ'?",
             "options":[{"id":"a","label":"A) 60 kPa (σ' = σ - u)","correct":True},{"id":"b","label":"B) 140 kPa","correct":False}],"solution":["Effective stress σ' = 100 - 40 = 60 kPa. Intergranular friction drops when water pressure rises!"]}]
        ),
        (
            "Mohr-Coulomb Shear Strength & Retaining Walls", "Earth Pressure",
            "τ = c' + σ' · tan(φ'): calculating lateral thrust on concrete retaining walls.",
            "Designing highway cuts, basement retaining walls, and port sea walls.",
            "Soil shear strength is τ_f = c' + σ' tan(φ'). Active earth pressure coefficient K_a = (1 - sin φ') / (1 + sin φ'). Total lateral thrust on a wall of height H is P_a = 0.5 K_a γ H².",
            [{"sym":"φ'","name":"Friction Angle","meaning":"Internal soil friction angle (typically 28° to 38°)"},{"sym":"K_a","name":"Rankine Active Earth Coefficient","meaning":"Horizontal-to-vertical earth pressure ratio"}],
            [{"label":"Rankine Active Thrust on Wall","math":"P_a = \\frac{1}{2} · K_a · \\gamma · H^2","desc":"Horizontal thrust pushing against wall"}],
            "soil_mechanics",
            [{"id":"soil_height","label":"Wall Height H (m)","min":2,"max":8,"step":0.5,"val":5.0,"unit":"m"},{"id":"soil_phi","label":"Friction Angle φ (°)","min":25,"max":40,"step":1,"val":30,"unit":"°"}],
            [{"id":"civ10-p1","title":"Problem 1: Rankine Active Coefficient","statement":"For a sand with friction angle φ' = 30°, what is Rankine active coefficient K_a?",
             "options":[{"id":"a","label":"A) K_a = 0.333 (1/3)","correct":True},{"id":"b","label":"B) 0.500","correct":False}],"solution":["K_a = (1 - sin 30°) / (1 + sin 30°) = 0.50 / 1.50 = 1/3 ≈ 0.333."]}]
        )
    ]
    return make_track(
        "civil", "Civil Engineering: Concrete, Steel & Soils", "🏗️", "Civil & Geotech",
        "Reinforced concrete beam mechanics, Euler column buckling, Terzaghi effective stress, and retaining walls.",
        "Capstone Project: Skyscraper Foundation & Retaining Wall Sizer",
        "Design a combined reinforced concrete footing and 6m basement retaining wall in saturated sandy soil (φ' = 32°, γ = 19 kN/m³) to safely carry 8,000 kN column vertical load without soil bearing failure.",
        [{"label":"Foundation Bearing Pressure","req":"<= 350 kPa"},{"label":"Overturning Safety Factor","req":">= 2.0"},{"label":"Column Buckling Margin","req":">= 2.5"}],
        [{"id":"cap_civ_footing","label":"Footing Width (m)","min":3.0,"max":7.0,"step":0.5,"val":5.0,"unit":"m"},{"id":"cap_civ_wall_thk","label":"Wall Thickness (mm)","min":300,"max":800,"step":50,"val":500,"unit":"mm"}],
        lessons
    )
