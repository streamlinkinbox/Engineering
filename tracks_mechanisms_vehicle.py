# tracks_mechanisms_vehicle.py
# Defines Track 8: Mechanisms & Linkages, Track 9: Vehicle Dynamics

from curriculum_base import make_track

def get_mechanisms_track():
    lessons = [
        (
            "Degrees of Freedom (Mobility) & Grübler's Criterion", "Mobility Analysis",
            "M = 3(N-1) - 2j_1 - j_2: mathematically predicting if a mechanism moves or locks up.",
            "Robotic arm design ensuring each servo motor controls exactly 1 independent degree of freedom.",
            "Grübler's formula calculates the independent inputs needed to uniquely position every link. A standard 4-bar has N = 4 links and j_1 = 4 revolute pin joints: M = 3(3) - 2(4) = 1 DOF.",
            [{"sym":"M","name":"Mobility (DOF)","meaning":"Degrees of freedom"},{"sym":"N","name":"Number of Links","meaning":"Rigid bodies including ground"},{"sym":"j_1","name":"1-DOF Joints","meaning":"Pins and sliders that remove 2 DOF"}],
            [{"label":"Grübler-Kutzbach Formula (2D)","math":"M = 3 · (N - 1) - 2 · j_1 - j_2","desc":"Planar mechanism mobility"}],
            "fourbar_linkage",
            [{"id":"fb_crank_a","label":"Crank a","min":20,"max":80,"step":2,"val":40,"unit":"mm"}],
            [{"id":"m1-p1","title":"Problem 1: Calculating 4-Bar Mobility","statement":"A mechanism has N = 4 links and j_1 = 4 pin joints. What is its mobility M?",
             "options":[{"id":"a","label":"A) M = 1 DOF (One motor controls the full motion)","correct":True},{"id":"b","label":"B) M = 0 (Rigid locked truss)","correct":False}],"solution":["M = 3(4 - 1) - 2(4) = 9 - 8 = 1 DOF."]}]
        ),
        (
            "Planar Kinematic Pairs: Lower vs Higher Joints", "Joint Mechanics",
            "Pin hinges and sliding blocks (lower pairs) vs rolling cams and gear teeth (higher pairs).",
            "Selecting durable revolute pin bushings that withstand 100,000 hours of heavy construction excavator abuse.",
            "Lower pairs contact across surface areas (pins, sliding pistons), distributing mechanical contact pressure. Higher pairs contact along lines or points (cam lobes, meshing gears), creating intense Hertzian contact stress.",
            [{"sym":"j_1","name":"Lower Pair","meaning":"Area contact, removes 2 DOF"},{"sym":"j_2","name":"Higher Pair","meaning":"Point/line contact, removes 1 DOF"}],
            [{"label":"Joint Constraint Balance","math":"\\Delta \\text{DOF} = -2 · j_1 - 1 · j_2","desc":"Degrees of freedom removed by kinematic pairs"}],
            "fourbar_linkage",
            [{"id":"fb_coupler_b","label":"Coupler b","min":60,"max":180,"step":5,"val":120,"unit":"mm"}],
            [{"id":"m2-p1","title":"Problem 1: Revolute Pin Joint Constraint","statement":"How many degrees of freedom does a standard pin hinge remove in 2D?",
             "options":[{"id":"a","label":"A) Removes 2 DOF (allows only rotation, prevents X and Y translation)","correct":True},{"id":"b","label":"B) Removes 1 DOF","correct":False}],"solution":["A pin joint prevents X and Y translation, leaving only 1 rotational DOF."]}]
        ),
        (
            "The Four-Bar Linkage: Anatomy & Inversions", "Four-Bar Basics",
            "Four rigid metal bars pinned together creating diverse motion trajectories.",
            "Automobile hood hinge linkages that lift and slide forward simultaneously to clear windshield wipers.",
            "The 4 links are: Ground (fixed base), Crank (input), Rocker (output), and Coupler (connecting floating link). Grounding different links creates 4 kinematic inversions.",
            [{"sym":"s, l, p, q","name":"Link Lengths","meaning":"s = shortest, l = longest, p & q = intermediate"}],
            [{"label":"Four-Bar Loop Closure","math":"\\mathbf{r}_1 + \\mathbf{r}_2 + \\mathbf{r}_3 + \\mathbf{r}_4 = 0","desc":"Vector loop equation"}],
            "fourbar_linkage",
            [{"id":"fb_crank_a","label":"Crank a","min":20,"max":70,"step":2,"val":40,"unit":"mm"},{"id":"fb_ground_d","label":"Ground d","min":80,"max":200,"step":5,"val":140,"unit":"mm"}],
            [{"id":"m3-p1","title":"Problem 1: Identifying the Coupler Link","statement":"In a four-bar linkage, which link is the 'Coupler'?",
             "options":[{"id":"a","label":"A) The floating link opposite the fixed ground base connecting input and output","correct":True},{"id":"b","label":"B) The motor shaft","correct":False}],"solution":["The coupler floats between the crank and rocker, tracing complex coupler curves."]}]
        ),
        (
            "Grashof's Theorem: s + l <= p + q", "Continuous Rotation",
            "Predicting whether any link can spin a full 360° without jamming.",
            "Windshield wiper linkages converting continuous motor spinning into smooth back-and-forth wiping arcs.",
            "If the sum of the shortest link 's' and longest link 'l' is less than or equal to the sum of the other two links (s + l <= p + q), at least one link can rotate 360° continuously (Grashof Class I).",
            [{"sym":"s + l <= p + q","name":"Grashof Criterion","meaning":"Inequality guaranteeing full rotatability"}],
            [{"label":"Grashof Inequality","math":"s + l \\le p + q","desc":"Class I allows continuous 360° rotation"}],
            "fourbar_linkage",
            [{"id":"fb_crank_a","label":"Shortest s (mm)","min":20,"max":60,"step":2,"val":35,"unit":"mm"},{"id":"fb_ground_d","label":"Longest l (mm)","min":80,"max":200,"step":5,"val":140,"unit":"mm"}],
            [{"id":"m4-p1","title":"Problem 1: Testing Grashof Criterion","statement":"Links are: s = 30mm, l = 100mm, p = 60mm, q = 80mm. Is it Grashof?",
             "options":[{"id":"a","label":"A) Yes (30 + 100 = 130 <= 60 + 80 = 140; continuous rotation allowed)","correct":True},{"id":"b","label":"B) No, it jams","correct":False}],"solution":["s + l = 130 <= p + q = 140. Grashof Class I."]}]
        ),
        (
            "Transmission Angle & Mechanical Advantage", "Force Transmission",
            "Why transmission angle must stay between 45° and 135° to prevent jamming.",
            "Vise-grip locking pliers multiplying hand grip force by 20× near toggle singularity.",
            "The transmission angle μ between coupler and output rocker dictates force efficiency. If μ drops below 40°, pin friction causes severe binding. Near 180°, mechanical advantage approaches infinity (toggle mechanism).",
            [{"sym":"μ","name":"Transmission Angle","meaning":"Angle between coupler and rocker (target 90°)"},{"sym":"MA","name":"Mechanical Advantage","meaning":"F_out / F_in"}],
            [{"label":"Mechanical Advantage","math":"MA = \\frac{F_{out}}{F_{in}} = \\frac{\\tau_{out} · \\omega_{in}}{\\tau_{in} · \\omega_{out}}","desc":"Inversely proportional to velocity ratio"}],
            "fourbar_linkage",
            [{"id":"fb_rocker_c","label":"Rocker c","min":50,"max":160,"step":5,"val":90,"unit":"mm"}],
            [{"id":"m5-p1","title":"Problem 1: Toggle Force Multiplication","statement":"What happens to mechanical advantage as a toggle mechanism approaches a straight 180° line?",
             "options":[{"id":"a","label":"A) Mechanical advantage approaches infinity!","correct":True},{"id":"b","label":"B) Drops to zero","correct":False}],"solution":["Near 180°, output velocity approaches zero, so output force approaches infinity!"]}]
        ),
        (
            "Slider-Crank Kinematics: Piston Stroke (S = 2r)", "Piston Engines",
            "Converting rotary crankshaft motion into reciprocating linear piston motion.",
            "Internal combustion car engines and pneumatic air compressors.",
            "A rotating crank of radius r drives a connecting rod of length L. Piston travel between Top Dead Center (TDC) and Bottom Dead Center (BDC) is exactly Stroke S = 2 · r.",
            [{"sym":"r","name":"Crank Radius","meaning":"Half the piston stroke (mm)"},{"sym":"S","name":"Total Stroke","meaning":"S = 2 · r (mm)"}],
            [{"label":"Piston Stroke Formula","math":"S = 2 · r","desc":"Distance between TDC and BDC"}],
            "planetary_slider",
            [{"id":"pl_crank_r","label":"Crank Radius r","min":20,"max":70,"step":2,"val":42,"unit":"mm"},{"id":"pl_rod_l","label":"Rod Length L","min":100,"max":220,"step":5,"val":140,"unit":"mm"}],
            [{"id":"m6-p1","title":"Problem 1: Calculating Engine Stroke","statement":"An engine crankshaft has a crank radius of r = 42 mm. What is the piston stroke S?",
             "options":[{"id":"a","label":"A) S = 84 mm (TDC to BDC)","correct":True},{"id":"b","label":"B) S = 42 mm","correct":False}],"solution":["Stroke S = 2 · r = 2 · 42 = 84 mm."]}]
        ),
        (
            "Connecting Rod Obliquity & Secondary Inertial Balancing", "Engine Dynamics",
            "Why pistons accelerate faster near TDC than near BDC, creating secondary shake.",
            "Inline 4-cylinder engines requiring twin counter-rotating balance shafts spinning at 2× engine RPM.",
            "Because the connecting rod tilts sideways (obliquity), piston motion is non-sinusoidal: x(θ) ≈ r(1 - cos θ) + (r²/4L)(1 - cos 2θ). The 2θ term creates an uncancelled secondary vertical shake in 4-cylinder engines.",
            [{"sym":"λ = r/L","name":"Rod-to-Crank Ratio","meaning":"Typically 0.25 to 0.35 in engines"}],
            [{"label":"Piston Acceleration","math":"a(\\theta) \\approx r · \\omega^2 · \\left(\\cos\\theta + \\frac{r}{L} · \\cos 2\\theta\\right)","desc":"Primary and secondary acceleration components"}],
            "planetary_slider",
            [{"id":"pl_crank_r","label":"Crank Radius r","min":20,"max":60,"step":2,"val":45,"unit":"mm"}],
            [{"id":"m7-p1","title":"Problem 1: Secondary Shake in Engines","statement":"Why do 4-cylinder car engines suffer from secondary vertical vibration?",
             "options":[{"id":"a","label":"A) The connecting rod angle causes pistons to accelerate faster near TDC than near BDC","correct":True},{"id":"b","label":"B) Spark plugs fire unevenly","correct":False}],"solution":["Rod obliquity creates a secondary harmonic (cos 2θ) that causes a vertical shake at 2× engine speed."]}]
        ),
        (
            "Cam & Follower Design: Eliminating Jerk", "Cam Profiles",
            "Why linear cam ramps slam and break, and why cycloidal profiles run smoothly.",
            "High-RPM racing valve trains opening and closing valves 8,000 times per minute without valve float or bouncing.",
            "Displacement, Velocity, Acceleration, and Jerk (SVAJ diagrams). Simple triangular or circular cams produce infinite spikes in jerk (da/dt), causing destructive pounding. Cycloidal cams ensure continuous acceleration with zero infinite jerk.",
            [{"sym":"j = da/dt","name":"Jerk","meaning":"Time rate of change of acceleration (m/s³)"}],
            [{"label":"Cycloidal Cam Lift","math":"s(\\theta) = h · \\left[\\frac{\\theta}{\\beta} - \\frac{1}{2\\pi} · \\sin\\left(\\frac{2\\pi\\theta}{\\beta}\\right)\\right]","desc":"Zero jerk at boundary transitions"}],
            "planetary_slider",
            [{"id":"pl_crank_r","label":"Crank Lift","min":20,"max":60,"step":2,"val":35,"unit":"mm"}],
            [{"id":"m8-p1","title":"Problem 1: Physical Meaning of Jerk","statement":"In cam profile design, what does 'Jerk' physically measure?",
             "options":[{"id":"a","label":"A) The time derivative of acceleration (da/dt), causing destructive impact shocks","correct":True},{"id":"b","label":"B) Maximum spring force","correct":False}],"solution":["Jerk is the rate of change of acceleration; infinite jerk causes catastrophic mechanical pounding."]}]
        ),
        (
            "Spur Gears: Pitch Circles, Module & Gear Ratios", "Gears Basics",
            "Pitch diameter, module m = d/N, pressure angle, and gear reduction ratios.",
            "Industrial conveyor motor gearboxes trading high rotational speed for massive pulling torque.",
            "Gears transmit rotation without slipping. The speed ratio is inversely proportional to tooth counts: ω_in / ω_out = N_gear / N_pinion. Torque multiplies by the exact same ratio.",
            [{"sym":"m = d/N","name":"Gear Module","meaning":"Pitch diameter divided by teeth (mm)"},{"sym":"N","name":"Tooth Count","meaning":"Number of gear teeth"}],
            [{"label":"Gear Speed & Torque Ratio","math":"\\text{Ratio} = \\frac{\\omega_1}{\\omega_2} = \\frac{N_2}{N_1} = \\frac{\\tau_2}{\\tau_1}","desc":"Conservation of mechanical power"}],
            "planetary_slider",
            [{"id":"pl_sun_teeth","label":"Pinion N1","min":12,"max":30,"step":1,"val":15,"unit":"teeth"},{"id":"pl_ring_teeth","label":"Gear N2","min":30,"max":120,"step":2,"val":60,"unit":"teeth"}],
            [{"id":"m9-p1","title":"Problem 1: Gearbox Speed Reduction","statement":"A 15-tooth pinion drives a 60-tooth gear. What is the gear ratio and speed reduction?",
             "options":[{"id":"a","label":"A) Ratio 4:1 (Speed drops to 1/4, torque quadruples)","correct":True},{"id":"b","label":"B) Ratio 2:1","correct":False}],"solution":["Ratio = N_gear / N_pinion = 60 / 15 = 4.0:1."]}]
        ),
        (
            "Planetary (Epicyclic) Gearboxes & Willis Speed Equation", "Epicyclic Transmissions",
            "Sun, planets, carrier, and ring gear speed relationships.",
            "Automatic car transmissions and hybrid vehicle power-split drives (Toyota Prius).",
            "A planetary set has 4 coaxial components: Sun (s), Planets (p), Carrier (c), and Ring (r). Governed by Willis equation: (ω_s - ω_c)/(ω_r - ω_c) = -N_r/N_s. Holding the ring gear fixed yields huge compact reduction: 1 + N_r/N_s.",
            [{"sym":"N_s, N_r","name":"Sun & Ring Teeth","meaning":"Must satisfy N_r = N_s + 2 N_p"}],
            [{"label":"Planetary Willis Ratio (Ring Fixed)","math":"\\text{Ratio} = \\frac{\\omega_s}{\\omega_c} = 1 + \\frac{N_r}{N_s}","desc":"Carrier output reduction ratio"}],
            "planetary_slider",
            [{"id":"pl_sun_teeth","label":"Sun Teeth N_s","min":12,"max":36,"step":2,"val":25,"unit":"teeth"},{"id":"pl_ring_teeth","label":"Ring Teeth N_r","min":48,"max":120,"step":4,"val":75,"unit":"teeth"}],
            [{"id":"m10-p1","title":"Problem 1: Planetary Reduction Ratio","statement":"With ring fixed (N_r = 75) and sun driven (N_s = 25), what is carrier reduction ratio?",
             "options":[{"id":"a","label":"A) 4:1 reduction (1 + 75/25 = 4)","correct":True},{"id":"b","label":"B) 3:1 reduction","correct":False}],"solution":["Ratio = 1 + N_r / N_s = 1 + (75 / 25) = 1 + 3 = 4:1."]}]
        )
    ]
    return make_track(
        "mechanisms", "Mechanisms, Kinematics & Linkages", "⚙️", "Machine Design",
        "Degrees of freedom, four-bar linkages, Grashof condition, slider-cranks, and epicyclic planetary gears.",
        "Capstone Project: Dual-Ratio Robotic Arm Actuator & Planetary Gearbox",
        "Design a robotic elbow joint combining a 4-bar toggle clamping linkage with an epicyclic planetary speed reduction stage (5:1 ratio) to lift 25 kg with minimum actuator motor mass.",
        [{"label":"Total Gear Reduction","req":"5.0 : 1"},{"label":"Toggle Clamping Force","req":">= 450 N"},{"label":"Grashof Full Rotation","req":"Class I Satisfied"}],
        [{"id":"cap_mech_ns","label":"Sun Teeth N_s","min":12,"max":32,"step":2,"val":20,"unit":"teeth"},{"id":"cap_mech_nr","label":"Ring Teeth N_r","min":48,"max":120,"step":4,"val":80,"unit":"teeth"}],
        lessons
    )

def get_vehicle_track():
    lessons = [
        (
            "Longitudinal Traction Limits & Friction Circle", "Tire Mechanics",
            "Why tires can brake, corner, or accelerate, but cannot do 100% of both simultaneously.",
            "ABS braking systems keeping tires right at peak slip ratio (~12%) for shortest stopping distance.",
            "Tire grip is limited by Coulomb friction F_max = μ F_z. In combined maneuvers, the vector sum of longitudinal force F_x and lateral cornering force F_y cannot exceed the friction circle: F_x² + F_y² <= (μ F_z)².",
            [{"sym":"μ","name":"Friction Coefficient","meaning":"Tire-road grip factor (~1.0 for street, ~1.6 for racing slicks)"},{"sym":"F_z","name":"Vertical Normal Load","meaning":"Downward tire contact load (N)"}],
            [{"label":"Tire Friction Circle","math":"F_x^2 + F_y^2 \\le (\\mu · F_z)^2","desc":"Vector limit of tire traction"}],
            "vehicle_dynamics",
            [{"id":"veh_accel","label":"Braking Accel (g)","min":-1.0,"max":1.0,"step":0.05,"val":-0.6,"unit":"g"}],
            [{"id":"v1-p1","title":"Problem 1: Remaining Cornering Grip Under Braking","statement":"If a tire uses 90% of its available traction for hard braking, what percentage is left for cornering?",
             "options":[{"id":"a","label":"A) 43.6% (√(1 - 0.90²) = 0.436)","correct":True},{"id":"b","label":"B) 10%","correct":False}],"solution":["Friction circle: (0.90)² + (F_y)² = 1.0 => F_y = √(1 - 0.81) = √0.19 = 0.436 = 43.6%."]}]
        ),
        (
            "Dynamic Weight Transfer Under Braking (ΔW = m·a·h/L)", "Braking Dynamics",
            "Why sports cars dive under braking and why front brakes do 70% of the stopping work.",
            "Brake bias proportioning valves preventing premature rear tire lockup and catastrophic spin-outs.",
            "Deceleration a_x creates an inertial moment about the vehicle CG. This transfers vertical load from rear axle to front axle: ΔW = (m a_x h) / L. A lower CG height h minimizes weight transfer.",
            [{"sym":"ΔW","name":"Dynamic Weight Transfer","meaning":"Load transferred between axles (N)"},{"sym":"h","name":"CG Height","meaning":"Height of center of gravity above ground (m)"},{"sym":"L","name":"Wheelbase","meaning":"Axle-to-axle distance (m)"}],
            [{"label":"Longitudinal Weight Transfer Formula","math":"\\Delta W = \\frac{m · a_x · h}{L}","desc":"Transfers to front under braking"}],
            "vehicle_dynamics",
            [{"id":"veh_accel","label":"Braking (g)","min":-1.0,"max":0,"step":0.05,"val":-0.8,"unit":"g"},{"id":"veh_cg_h","label":"CG Height h (m)","min":0.3,"max":0.8,"step":0.05,"val":0.5,"unit":"m"}],
            [{"id":"v2-p1","title":"Problem 1: Front Axle Weight Transfer","statement":"A 1,400 kg car with L = 2.6m and h = 0.5m brakes at 0.8g (7.85 m/s²). What load transfers to the front?",
             "options":[{"id":"a","label":"A) ΔW = 2,113 Newtons","correct":True},{"id":"b","label":"B) 500 Newtons","correct":False}],"solution":["ΔW = (1400 · 0.8 · 9.81 · 0.5) / 2.6 = 2,112.9 N."]}]
        ),
        (
            "Centripetal Acceleration & Lateral Grip", "Cornering Physics",
            "a_lat = v² / R: why doubling cornering speed quadruples required tire grip.",
            "Highway exit ramps banked at steep angles to prevent high-center-of-gravity trucks from toppling over.",
            "Cornering requires centripetal acceleration a_lat = v² / R directed toward the turn center. Because velocity is squared, rounding a curve at 100 km/h requires 4× more lateral tire force than at 50 km/h.",
            [{"sym":"a_{lat}","name":"Lateral Acceleration","meaning":"a = v² / R in m/s² or g's"}],
            [{"label":"Centripetal Acceleration","math":"a_{lat} = \\frac{v^2}{R}","desc":"Inversely proportional to turn radius R"}],
            "vehicle_dynamics",
            [{"id":"veh_steer_ang","label":"Steer Angle (°)","min":0,"max":20,"step":1,"val":8,"unit":"°"}],
            [{"id":"v3-p1","title":"Problem 1: Calculating Cornering G's","statement":"A car rounds a 50m radius curve at 20 m/s (72 km/h). What lateral acceleration does it pull?",
             "options":[{"id":"a","label":"A) 8.0 m/s² (0.82 g)","correct":True},{"id":"b","label":"B) 2.0 m/s²","correct":False}],"solution":["a = (20)² / 50 = 400 / 50 = 8.0 m/s² = 0.816 g."]}]
        ),
        (
            "Tire Slip Angle (α) & Cornering Stiffness (C_α)", "Tire Deformation",
            "Tires do not steer like train wheels; rubber must deform to produce lateral force.",
            "Racing slicks producing peak grip at 6° slip angle vs passenger tires at 10°.",
            "The tire slip angle α is the angular difference between wheel heading and actual tire travel direction. At modest angles, lateral cornering force is linear: F_y = C_α · α.",
            [{"sym":"α","name":"Slip Angle","meaning":"Deformation angle in degrees"},{"sym":"C_α","name":"Cornering Stiffness","meaning":"Slope dF_y / dα (N/deg)"}],
            [{"label":"Linear Cornering Force","math":"F_y = C_\\alpha · \\alpha","desc":"Valid up to peak tire grip (~6° to 10°)"}],
            "vehicle_dynamics",
            [{"id":"veh_steer_ang","label":"Slip Angle α (°)","min":0,"max":12,"step":0.5,"val":3,"unit":"°"}],
            [{"id":"v4-p1","title":"Problem 1: Cornering Force at 3° Slip","statement":"A tire has cornering stiffness C_α = 1,200 N/deg. How much lateral force does it produce at 3° slip?",
             "options":[{"id":"a","label":"A) 3,600 Newtons (F_y = C_α · α)","correct":True},{"id":"b","label":"B) 400 Newtons","correct":False}],"solution":["F_y = 1200 · 3 = 3,600 N."]}]
        ),
        (
            "Bicycle Model & The Understeer Gradient (K_us)", "Handling Theory",
            "Predicting whether front or rear tires run out of grip first in steady-state turns.",
            "Passenger car safety standards mandating mild understeer so ordinary drivers don't spin out.",
            "The bicycle model collapses 4 wheels into single front and rear tires. Understeer gradient K_us = (W_f / C_αf) - (W_r / C_αr). If K_us > 0, the car understeers (front pushes wide); if K_us < 0, it oversteers.",
            [{"sym":"K_{us}","name":"Understeer Gradient","meaning":"Rate of steering increase per g (deg/g)"}],
            [{"label":"Steering Angle Equation","math":"\\delta = \\frac{L}{R} + K_{us} · a_y","desc":"Kinematic Ackerman angle plus dynamic understeer correction"}],
            "vehicle_dynamics",
            [{"id":"veh_steer_ang","label":"Steer Angle","min":-15,"max":15,"step":1,"val":6,"unit":"°"}],
            [{"id":"v5-p1","title":"Problem 1: Identifying Understeer Behavior","statement":"If a car requires more steering angle as speed increases in a constant radius turn, it is:",
             "options":[{"id":"a","label":"A) Understeering (K_us > 0)","correct":True},{"id":"b","label":"B) Oversteering","correct":False}],"solution":["Understeer means front tires require higher slip angle to generate needed cornering force."]}]
        ),
        (
            "Oversteer & Lift-Off Spin Recovery", "Vehicle Instability",
            "Why lifting off throttle mid-corner unloads rear tires and triggers snap oversteer.",
            "Electronic Stability Control (ESC) braking individual outer front wheels to arrest spins.",
            "Lifting off throttle causes forward weight transfer, unloading rear tires and reducing rear cornering capacity. If rear slip angle exceeds front, yaw rate diverges into a spin. Recovery requires immediate counter-steering.",
            [{"sym":"ψ̇","name":"Yaw Rate","meaning":"Rotational rate about vertical Z-axis (deg/s)"}],
            [{"label":"Critical Speed (Oversteer)","math":"v_{crit} = \\sqrt{\\frac{L}{-K_{us}}}","desc":"Speed above which oversteering car becomes open-loop unstable"}],
            "vehicle_dynamics",
            [{"id":"veh_steer_ang","label":"Counter-steer Angle","min":-15,"max":15,"step":1,"val":-5,"unit":"°"}],
            [{"id":"v6-p1","title":"Problem 1: Counter-Steering Mechanics","statement":"When a car begins to oversteer (rear slides out to the right), what steering input corrects it?",
             "options":[{"id":"a","label":"A) Counter-steer smoothly into the slide (steer right)","correct":True},{"id":"b","label":"B) Steer harder left","correct":False}],"solution":["Counter-steering aligns front tires with vehicle velocity vector, restoring rear traction balance."]}]
        ),
        (
            "Roll Center Height & Anti-Roll Bars", "Roll Stiffness",
            "Controlling body lean in corners without stiffening primary ride springs.",
            "Adding a stiffer rear anti-roll bar to reduce front understeer in front-wheel-drive cars.",
            "The kinematic roll center is the point about which the body rotates in roll. Anti-roll bars (sway bars) connect left and right suspension arms with a torsion spring, transferring roll resistance across the axle.",
            [{"sym":"k_\\phi","name":"Roll Stiffness","meaning":"Roll resistance torque per degree (N·m/deg)"}],
            [{"label":"Lateral Load Transfer in Roll","math":"\\Delta F_{z,lat} = \\frac{k_\\phi · \\phi + m a_y h_{rc}}{t}","desc":"Total roll load transfer across track width t"}],
            "vehicle_dynamics",
            [{"id":"veh_cg_h","label":"CG Height (m)","min":0.3,"max":0.8,"step":0.05,"val":0.48,"unit":"m"}],
            [{"id":"v7-p1","title":"Problem 1: Tuning Sway Bars","statement":"Stiffening the front anti-roll bar causes the car to handle with:",
             "options":[{"id":"a","label":"A) More understeer (shifts dynamic roll load to front axle)","correct":True},{"id":"b","label":"B) More oversteer","correct":False}],"solution":["The axle with higher roll stiffness carries more dynamic load transfer, losing net grip first."]}]
        ),
        (
            "Quarter-Car Suspension: Sprung vs Unsprung Mass", "Ride Dynamics",
            "Why lightweight forged alloy wheels dramatically improve ride quality and tire road holding.",
            "Heavy solid truck axles pogo-sticking and bouncing off road ripples at high speed.",
            "Sprung mass is supported above the springs (chassis, engine, passengers). Unsprung mass is below the springs (wheels, tires, brakes). A high sprung-to-unsprung mass ratio allows tires to track road bumps without shaking the car.",
            [{"sym":"m_s","name":"Sprung Mass","meaning":"Chassis mass supported on suspension"},{"sym":"m_u","name":"Unsprung Mass","meaning":"Wheel, tire, and brake caliper mass"}],
            [{"label":"Sprung-to-Unsprung Ratio","math":"\\text{Ratio} = \\frac{m_s}{m_u}","desc":"Higher ratio gives superior ride comfort"}],
            "vehicle_dynamics",
            [{"id":"veh_wheelbase","label":"Wheelbase L","min":2.0,"max":3.5,"step":0.1,"val":2.7,"unit":"m"}],
            [{"id":"v8-p1","title":"Problem 1: Unsprung Mass Components","statement":"Which components belong to the 'Unsprung Mass' of a vehicle?",
             "options":[{"id":"a","label":"A) Wheels, tires, brake calipers, wheel hubs, and suspension uprights","correct":True},{"id":"b","label":"B) Engine and passengers","correct":False}],"solution":["Unsprung mass is everything between the road and the suspension springs."]}]
        ),
        (
            "Suspension Natural Frequency (f_n = 1/2π √(k/m))", "Spring Rates",
            "Targeting 1.2 Hz for plush luxury sedans vs 3.0 Hz for track race cars.",
            "Why excessively stiff springs bounce tires off rough pavement and destroy cornering traction.",
            "The natural ride frequency f_n = (1/2π) √(k / m_s) determines ride firmness. Passenger cars use 1.0–1.4 Hz to avoid human motion sickness. Formula cars use 3.0–4.0 Hz to support aerodynamic downforce.",
            [{"sym":"f_n","name":"Natural Frequency","meaning":"Ride frequency in Hertz (Hz)"},{"sym":"k","name":"Spring Rate","meaning":"Suspension stiffness (N/m)"}],
            [{"label":"Natural Frequency Formula","math":"f_n = \\frac{1}{2\\pi} · \\sqrt{\\frac{k}{m_s}}","desc":"Undamped ride bounce frequency"}],
            "vehicle_dynamics",
            [{"id":"veh_cg_h","label":"CG Height","min":0.3,"max":0.7,"step":0.05,"val":0.5,"unit":"m"}],
            [{"id":"v9-p1","title":"Problem 1: Calculating Ride Frequency","statement":"A quarter-car mass is 350 kg and spring rate is k = 35,000 N/m. What is natural frequency f_n?",
             "options":[{"id":"a","label":"A) 1.59 Hz","correct":True},{"id":"b","label":"B) 10.0 Hz","correct":False}],"solution":["ω_n = √(35000 / 350) = √100 = 10 rad/s. f_n = 10 / 2π = 1.59 Hz."]}]
        ),
        (
            "Shock Absorber Damping Ratio (ζ) & Resonance", "Damper Tuning",
            "Controlling spring oscillations with viscous hydraulic valves.",
            "Worn shock absorbers causing cars to bounce continuously like a pogo stick after hitting a highway dip.",
            "A damper dissipates spring energy into heat. The damping ratio ζ = c / (2 √(k m_s)). Road cars target ζ ≈ 0.25–0.35 (comfortable underdamped, settles in 1.5 cycles). Race cars target ζ ≈ 0.65–0.70 for fast transient control.",
            [{"sym":"ζ","name":"Damping Ratio","meaning":"Fraction of critical damping (dimensionless)"}],
            [{"label":"Damping Ratio Formula","math":"\\zeta = \\frac{c}{2 · \\sqrt{k · m_s}} = \\frac{c}{c_{crit}}","desc":"Underdamped (<1), critically damped (=1)"}],
            "vehicle_dynamics",
            [{"id":"veh_accel","label":"Braking Pitch","min":-1,"max":0,"step":0.1,"val":-0.6,"unit":"g"}],
            [{"id":"v10-p1","title":"Problem 1: Optimal Road Car Damping","statement":"What damping ratio ζ provides optimal compromise between bump compliance and body control for road cars?",
             "options":[{"id":"a","label":"A) ζ ≈ 0.25 to 0.35 (Underdamped, settles within 1–2 cycles)","correct":True},{"id":"b","label":"B) ζ = 5.0 (Rigid)","correct":False}],"solution":["A damping ratio around 0.3 gives excellent comfort while damping out rebound within 1.5 cycles."]}]
        )
    ]
    return make_track(
        "vehicle", "Vehicle Dynamics & Chassis Engineering", "🏎️", "Automotive",
        "Braking weight transfer, tire friction circle, cornering slip angle, understeer gradient, and suspension damping.",
        "Capstone Project: Formula Student Race Car Suspension & Handling Setup",
        "Tune front and rear spring rates, roll center heights, and anti-roll bar stiffness for a 220 kg race car to achieve a neutral-to-slight-understeer gradient (K_us = +0.5 deg/g) at 1.4g cornering.",
        [{"label":"Understeer Gradient K_us","req":"+0.4 to +0.6 deg/g"},{"label":"Dynamic Braking Dive","req":"<= 25 mm"},{"label":"Front/Rear Damping Ratio","req":"0.65 - 0.70"}],
        [{"id":"cap_veh_kfront","label":"Front Spring k (N/mm)","min":25,"max":80,"step":5,"val":45,"unit":"N/mm"},{"id":"cap_veh_krear","label":"Rear Spring k (N/mm)","min":25,"max":80,"step":5,"val":40,"unit":"N/mm"}],
        lessons
    )
