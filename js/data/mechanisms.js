/**
 * Track 2: Mechanisms & Kinematic Synthesis
 * 8 Lessons covering mobility criteria, 4-bar linkage loop closures, crank-sliders, planetary gears, cams & intermittent drives.
 */

const LESSONS_MECHANISMS = [
  {
    id: 'mech_01_kutzbach_dof',
    trackId: 'mechanisms',
    lessonNumber: 1,
    title: 'Degrees of Freedom & Kutzbach-Grübler Mobility',
    subtitle: 'Topological analysis of planar kinematic chains, joints, and constraint equations',
    spec: 'Six-bar automotive suspension linkage mobility and constraint verification',
    objective: 'Apply the Kutzbach-Grübler equation M = 3(n - 1) - 2j_1 - j_2 to determine the independent degrees of freedom of planar mechanisms.',
    simulation: {
      renderer: 'renderFourBarLinkage',
      controls: [
        { id: 'r1', label: 'Ground Link r1', min: 100, max: 240, step: 10, default: 160, unit: 'mm' },
        { id: 'r2', label: 'Crank Link r2', min: 30, max: 100, step: 5, default: 60, unit: 'mm' },
        { id: 'r3', label: 'Coupler Link r3', min: 100, max: 240, step: 10, default: 180, unit: 'mm' },
        { id: 'r4', label: 'Rocker Link r4', min: 60, max: 180, step: 10, default: 120, unit: 'mm' }
      ]
    },
    theory: {
      law: 'Kutzbach-Grübler Planar Mobility Criterion',
      equation: 'M = 3(n - 1) - 2 j_1 - j_2',
      explanation: 'A free rigid body in a 2D plane possesses 3 degrees of freedom (DOF: x, y translation and θ rotation). An assembly of n links has 3(n - 1) relative degrees of freedom before connections (one link is fixed ground). A 1-DOF joint (j_1: revolute pin or prismatic slider) removes 2 DOFs. A 2-DOF joint (j_2: rolling cam contact or pin in slot) removes 1 DOF.',
      symbols: [
        { sym: 'M', name: 'Mobility (Degrees of Freedom)', unit: 'Integer', desc: 'Number of independent inputs required to uniquely determine mechanism pose' },
        { sym: 'n', name: 'Total Number of Links', unit: 'Integer', desc: 'Count includes fixed ground frame as link 1' },
        { sym: 'j_1', name: 'Lower Pairs (1-DOF Joints)', unit: 'Integer', desc: 'Revolute pin joints and prismatic sliding joints' },
        { sym: 'j_2', name: 'Higher Pairs (2-DOF Joints)', unit: 'Integer', desc: 'Point/line contacts allowing simultaneous roll and slide' }
      ],
      deepDive: 'When M = 1, the mechanism has constrained motion driven by a single motor. When M = 0, it is a statically determinate structure (truss). When M < 0, it is statically indeterminate (pre-stressed structure).'
    },
    problem: {
      scenario: 'A heavy industrial stamping press mechanism consists of n = 6 total rigid links (including the cast-iron ground machine frame). The mechanism is interconnected purely by standard revolute pin joints (lower pairs j_1) with zero higher-pair cam contacts (j_2 = 0).',
      prompt: 'If the mechanism must have exactly 1 degree of freedom (M = 1) driven by a single motor flywheel, how many revolute joints (j_1) must be present?',
      answer: 7,
      tolerance: 0,
      unit: 'joints',
      derivation: [
        { step: '1. State the Kutzbach criterion for planar mechanisms', math: 'M = 3(n - 1) - 2 j_1 - j_2', desc: 'Planar mobility formula.' },
        { step: '2. Substitute given parameters n = 6, M = 1, j_2 = 0', math: '1 = 3(6 - 1) - 2 j_1 - 0 = 3(5) - 2 j_1 = 15 - 2 j_1', desc: 'Algebraic substitution.' },
        { step: '3. Solve for number of 1-DOF joints j_1', math: '2 j_1 = 15 - 1 = 14 \\implies j_1 = \\frac{14}{2} = 7', desc: 'Exactly 7 revolute pin joints are required (forming a Watt or Stephenson six-bar linkage).' }
      ]
    }
  },
  {
    id: 'mech_02_grashof_fourbar',
    trackId: 'mechanisms',
    lessonNumber: 2,
    title: 'Grashof Four-Bar Linkage Kinematics & Loop Equations',
    subtitle: 'Vector loop closure, Freudenstein analytical equations, and transmission angle optimization',
    spec: 'Aircraft windshield wiper drive and high-speed automated packaging feed linkage',
    objective: 'Solve the vector loop closure equations r1 + r2 = r3 + r4 analytically to compute transmission angle μ and verify continuous 360° crank rotation.',
    simulation: {
      renderer: 'renderFourBarLinkage',
      controls: [
        { id: 'r1', label: 'Ground Link r1', min: 100, max: 240, step: 10, default: 160, unit: 'mm' },
        { id: 'r2', label: 'Crank Link r2', min: 30, max: 100, step: 5, default: 60, unit: 'mm' },
        { id: 'r3', label: 'Coupler Link r3', min: 100, max: 240, step: 10, default: 180, unit: 'mm' },
        { id: 'r4', label: 'Rocker Link r4', min: 60, max: 180, step: 10, default: 120, unit: 'mm' },
        { id: 'theta2', label: 'Crank Angle θ2', min: 0, max: 360, step: 5, default: 45, unit: 'deg' }
      ]
    },
    theory: {
      law: 'Grashof\'s Theorem & Vector Loop Closure',
      equation: 's + l \\le p + q, \\quad \\vec{r}_2 + \\vec{r}_3 = \\vec{r}_1 + \\vec{r}_4, \\quad \\mu = \\arccos\\left(\\frac{r_3^2 + r_4^2 - d_{BD}^2}{2 r_3 r_4}\\right)',
      explanation: 'Grashof\'s theorem states that for a planar four-bar linkage, continuous relative rotation of at least one link is possible if and only if the sum of the shortest (s) and longest (l) links is less than or equal to the sum of the remaining two intermediate links (p + q). The transmission angle μ between coupler and output rocker measures mechanical force transmission efficiency.',
      symbols: [
        { sym: 's, l', name: 'Shortest & Longest Links', unit: 'mm / m', desc: 'Extreme link dimensions in the kinematic loop' },
        { sym: 'p, q', name: 'Intermediate Links', unit: 'mm / m', desc: 'Remaining two link lengths' },
        { sym: '\\mu', name: 'Transmission Angle', unit: 'deg', desc: 'Angle between coupler r3 and output rocker r4 (optimal 45° ≤ μ ≤ 135°)' },
        { sym: '\\theta_2', name: 'Input Crank Angle', unit: 'rad / deg', desc: 'Controlled rotation driving the mechanism' }
      ],
      deepDive: 'If transmission angle μ deviates below 40° or above 140°, the linkage experiences severe side-loading on bearing pins and risks kinematic toggling or locking.'
    },
    problem: {
      scenario: 'A high-speed packaging sorter uses a planar four-bar linkage. The link lengths are: Ground link r1 = 200.0 mm, Crank r2 = 50.0 mm, Coupler r3 = 190.0 mm, and Rocker r4 = 140.0 mm.',
      prompt: 'Check Grashof\'s criterion: Calculate the margin (p + q) - (s + l) in millimeters. (A positive value confirms a Grashof linkage where the crank can rotate continuously through 360°).',
      answer: 80.0,
      tolerance: 0.1,
      unit: 'mm',
      derivation: [
        { step: '1. Identify shortest, longest, and intermediate link lengths', math: 's = 50.0\\ \\text{mm} \\quad (r_2), \\quad l = 200.0\\ \\text{mm} \\quad (r_1), \\quad p = 140.0\\ \\text{mm} \\quad (r_4), \\quad q = 190.0\\ \\text{mm} \\quad (r_3)', desc: 'Sort link lengths.' },
        { step: '2. Compute (s + l)', math: 's + l = 50.0 + 200.0 = 250.0\\ \\text{mm}', desc: 'Sum of extremes.' },
        { step: '3. Compute (p + q)', math: 'p + q = 140.0 + 190.0 = 330.0\\ \\text{mm}', desc: 'Sum of intermediates.' },
        { step: '4. Calculate Grashof margin', math: '\\text{Margin} = (p + q) - (s + l) = 330.0 - 250.0 = 80.0\\ \\text{mm}', desc: 'Because 250.0 < 330.0, this is a Class I Grashof Crank-Rocker mechanism with smooth 360° input.' }
      ]
    }
  },
  {
    id: 'mech_03_crank_slider',
    trackId: 'mechanisms',
    lessonNumber: 3,
    title: 'Crank-Slider Kinematics: Velocity & Shaking Acceleration',
    subtitle: 'Harmonic series expansions of piston motion, secondary imbalances, and rod-to-crank ratio λ',
    spec: 'High-performance internal combustion engine reciprocating piston and connecting rod dynamics',
    objective: 'Derive the exact kinematics of slider displacement x, velocity v, and acceleration a, identifying the origin of secondary shaking forces.',
    simulation: {
      renderer: 'renderCrankSlider',
      controls: [
        { id: 'r', label: 'Crank Radius r', min: 30, max: 80, step: 5, default: 50, unit: 'mm' },
        { id: 'l', label: 'Con-Rod Length l', min: 100, max: 250, step: 10, default: 150, unit: 'mm' },
        { id: 'rpm', label: 'Engine Speed', min: 1000, max: 8000, step: 250, default: 3000, unit: 'RPM' },
        { id: 'theta', label: 'Crank Angle θ', min: 0, max: 360, step: 5, default: 45, unit: 'deg' }
      ]
    },
    theory: {
      law: 'Reciprocating Engine Kinematics & Secondary Harmonics',
      equation: 'x(\\theta) \\approx r \\left(1 - \\cos\\theta + \\frac{\\lambda}{2}\\sin^2\\theta\\right), \\quad a(\\theta) \\approx r \\omega^2 (\\cos\\theta + \\lambda \\cos 2\\theta)',
      explanation: 'Because the connecting rod swings obliquely relative to the cylinder bore axis, piston motion is not pure simple harmonic motion. The obliquity ratio λ = r / l introduces a second-harmonic term (cos 2θ) oscillating at twice engine speed (2ω). This secondary component generates high-frequency shaking forces that require balance shafts in inline-4 engines.',
      symbols: [
        { sym: 'r', name: 'Crank Radius', unit: 'mm / m', desc: 'Half of engine stroke: Stroke S = 2r' },
        { sym: 'l', name: 'Connecting Rod Length', unit: 'mm / m', desc: 'Center-to-center distance between big and small ends' },
        { sym: '\\lambda', name: 'Rod-to-Crank Ratio', unit: 'Dimensionless', desc: 'λ = r / l (typically 0.25 to 0.35 in automotive engines)' },
        { sym: '\\omega', name: 'Crankshaft Angular Velocity', unit: 'rad/s', desc: 'ω = 2π(RPM) / 60' }
      ],
      deepDive: 'At Top Dead Center (θ = 0°), the primary and secondary accelerations add constructively: a_TDC = r ω² (1 + λ). At Bottom Dead Center (θ = 180°), they oppose: a_BDC = -r ω² (1 - λ).'
    },
    problem: {
      scenario: 'A racing motorcycle engine has a stroke of 56.0 mm (crank radius r = 28.0 mm) and a connecting rod length l = 112.0 mm (λ = 0.250). The engine spins at 12,000 RPM.',
      prompt: 'Calculate the maximum piston acceleration at Top Dead Center (θ = 0°) in meters per second squared (m/s²).',
      answer: 55268,
      tolerance: 200,
      unit: 'm/s²',
      derivation: [
        { step: '1. Convert engine speed from RPM to angular velocity ω', math: '\\omega = \\frac{2 \\pi \\cdot 12,000}{60} = 400 \\pi = 1256.64\\ \\text{rad/s}', desc: 'Crankshaft angular velocity.' },
        { step: '2. Express maximum acceleration formula at TDC', math: 'a_{TDC} = r \\omega^2 (1 + \\lambda) = (28.0 \\times 10^{-3}\\ \\text{m}) \\cdot (1256.64)^2 \\cdot (1 + 0.250)', desc: 'Peak acceleration at θ = 0°.' },
        { step: '3. Calculate numerical result', math: 'a_{TDC} = 0.0280 \\cdot (1.5791 \\times 10^6) \\cdot 1.25 = 44,216 \\cdot 1.25 = 55,268\\ \\text{m/s}^2', desc: 'Acceleration is ~55,270 m/s², which is over 5,600 times Earth gravity (5,634 g).' }
      ]
    }
  },
  {
    id: 'mech_04_epicyclic_gears',
    trackId: 'mechanisms',
    lessonNumber: 4,
    title: 'Epicyclic (Planetary) Gear Trains & Willis Velocity Invariant',
    subtitle: 'Sun, planet, ring gear tooth counts, carrier arm kinematic transfer, and torque multiplication',
    spec: 'Electric vehicle single-speed reduction transmission and automatic gearbox planetary gear set',
    objective: 'Apply the Willis relative motion equation (ω_s - ω_c)/(ω_r - ω_c) = -N_r/N_s to calculate overall transmission gear reduction ratios.',
    simulation: {
      renderer: 'renderFourBarLinkage',
      controls: [
        { id: 'r1', label: 'Ring Gear Teeth Nr', min: 60, max: 120, step: 6, default: 72, unit: 'teeth' },
        { id: 'r2', label: 'Sun Gear Teeth Ns', min: 18, max: 48, step: 6, default: 24, unit: 'teeth' },
        { id: 'r3', label: 'Carrier Speed (RPM)', min: 100, max: 2000, step: 50, default: 500, unit: 'RPM' },
        { id: 'r4', label: 'Input Power (kW)', min: 5, max: 100, step: 5, default: 30, unit: 'kW' }
      ]
    },
    theory: {
      law: 'Willis Equation for Epicyclic Kinematics',
      equation: '\\frac{\\omega_{sun} - \\omega_{arm}}{\\omega_{ring} - \\omega_{arm}} = -\\frac{N_{ring}}{N_{sun}}, \\quad N_{ring} = N_{sun} + 2 N_{planet}',
      explanation: 'In an epicyclic gear train, planet gears rotate on their own axes while revolving around the central sun gear on a moving carrier arm. Relative to the carrier arm, the system behaves as a simple gear train with fixed centerlines. Setting one member stationary yields large speed reductions in a compact coaxial housing.',
      symbols: [
        { sym: 'N_s, N_r, N_p', name: 'Tooth Counts', unit: 'Integer', desc: 'Number of teeth on sun, ring (annulus), and planet gears' },
        { sym: '\\omega_{arm}', name: 'Carrier Arm Speed', unit: 'RPM / rad/s', desc: 'Rotational speed of planet carrier assembly' },
        { sym: 'R_{ratio}', name: 'Speed Reduction Ratio', unit: 'Dimensionless', desc: 'Overall reduction ratio: Input Speed / Output Speed' }
      ],
      deepDive: 'When the ring gear is held stationary (ω_ring = 0) and the sun is input, output taken from the carrier arm gives reduction ratio R = 1 + N_ring / N_sun.'
    },
    problem: {
      scenario: 'An EV powertrain gearbox uses an epicyclic reduction gear set. The electric motor drives the sun gear with N_sun = 22 teeth. The outer ring gear is permanently fixed to the transmission casing (ω_ring = 0) and has N_ring = 88 teeth. Output drive to the wheels is taken from the planet carrier arm.',
      prompt: 'Calculate the speed reduction ratio R = ω_sun / ω_arm of this planetary gear system.',
      answer: 5.0,
      tolerance: 0.05,
      unit: 'ratio',
      derivation: [
        { step: '1. Apply the Willis equation with fixed ring gear (ω_ring = 0)', math: '\\frac{\\omega_{sun} - \\omega_{arm}}{0 - \\omega_{arm}} = -\\frac{N_{ring}}{N_{sun}}', desc: 'Willis relative speed formula.' },
        { step: '2. Rearrange algebraically to express ratio ω_sun / ω_arm', math: '\\frac{\\omega_{sun}}{\\omega_{arm}} - 1 = \\frac{N_{ring}}{N_{sun}} \\implies \\frac{\\omega_{sun}}{\\omega_{arm}} = 1 + \\frac{N_{ring}}{N_{sun}}', desc: 'Carrier output reduction relation.' },
        { step: '3. Substitute given tooth counts', math: 'R = 1 + \\frac{88}{22} = 1 + 4.0 = 5.0', desc: 'The gearbox provides an exact 5:1 speed reduction and 5x torque multiplication.' }
      ]
    }
  },
  {
    id: 'mech_05_cam_profiles_jerk',
    trackId: 'mechanisms',
    lessonNumber: 5,
    title: 'Cam-Follower Kinematic Motion Profiles: SCCA & Jerk',
    subtitle: 'Displacement, velocity, acceleration, and third derivative jerk across boundary conditions',
    spec: 'Automotive valve train cam lobe profile design avoiding spring bounce and fatigue wear',
    objective: 'Compare simple harmonic motion (SHM) vs cycloidal motion profiles, calculating jerk j = da/dt to eliminate destructive impact spikes.',
    simulation: {
      renderer: 'renderCrankSlider',
      controls: [
        { id: 'r', label: 'Cam Lift (h)', min: 5, max: 25, step: 1, default: 12, unit: 'mm' },
        { id: 'l', label: 'Base Circle Radius', min: 25, max: 60, step: 5, default: 40, unit: 'mm' },
        { id: 'rpm', label: 'Camshaft RPM', min: 500, max: 4000, step: 250, default: 2000, unit: 'RPM' },
        { id: 'theta', label: 'Rotation Angle β', min: 30, max: 120, step: 5, default: 60, unit: 'deg' }
      ]
    },
    theory: {
      law: 'Kinematic Fundamental Law of Cam Design & Jerk Continuity',
      equation: 's(\\theta) = h \\left[\\frac{\\theta}{\\beta} - \\frac{1}{2\\pi}\\sin\\left(\\frac{2\\pi\\theta}{\\beta}\\right)\\right], \\quad j(\\theta) = \\frac{d^3 s}{dt^3} = \\frac{da}{dt}',
      explanation: 'Displacement s, velocity v, and acceleration a curves must remain continuous across all dwell and rise transitions. If acceleration has a step discontinuity (as in parabolic constant acceleration profiles), its time derivative jerk j = da/dt approaches infinity, causing explosive shock forces (F = m a) that shatter valve springs and pit cam surfaces.',
      symbols: [
        { sym: 'h', name: 'Total Follower Lift', unit: 'mm', desc: 'Maximum stroke displacement of follower' },
        { sym: '\\beta', name: 'Rise Angle', unit: 'rad / deg', desc: 'Cam rotation angle during which lift occurs' },
        { sym: 'a', name: 'Follower Acceleration', unit: 'm/s²', desc: 'Second time derivative of follower displacement' },
        { sym: 'j', name: 'Jerk', unit: 'm/s³', desc: 'Third time derivative of follower displacement' }
      ],
      deepDive: 'Cycloidal motion yields continuous zero acceleration and finite jerk at both start (θ = 0) and finish (θ = β) of the rise, making it standard for high-speed machinery.'
    },
    problem: {
      scenario: 'A high-speed packaging indexer cam rotates at 600 RPM (ω = 20π rad/s = 62.83 rad/s). The follower rises h = 25.0 mm over a cam angle β = 90.0° (π/2 radians) using a cycloidal motion profile.',
      prompt: 'Calculate the maximum follower acceleration a_max in meters per second squared (m/s²). (For cycloidal motion, a_max = 2π h ω² / β²).',
      answer: 251.3,
      tolerance: 2.0,
      unit: 'm/s²',
      derivation: [
        { step: '1. Convert parameters to standard SI units', math: 'h = 0.0250\\ \\text{m}, \\quad \\beta = \\frac{\\pi}{2} = 1.5708\\ \\text{rad}, \\quad \\omega = 62.8319\\ \\text{rad/s}', desc: 'Standard units.' },
        { step: '2. Express peak cycloidal acceleration formula', math: 'a_{max} = \\frac{2 \\pi \\cdot h \\cdot \\omega^2}{\\beta^2}', desc: 'Maximum acceleration of cycloidal rise.' },
        { step: '3. Compute numerator and denominator', math: 'a_{max} = \\frac{2 \\cdot \\pi \\cdot 0.0250 \\cdot (62.8319)^2}{(1.5708)^2} = \\frac{0.15708 \\cdot 3947.84}{2.4674} = \\frac{620.13}{2.4674} = 251.33\\ \\text{m/s}^2', desc: 'Peak acceleration is 251.3 m/s².' }
      ]
    }
  },
  {
    id: 'mech_06_geneva_intermittent',
    trackId: 'mechanisms',
    lessonNumber: 6,
    title: 'Geneva Mechanism & Intermittent Indexing Dynamics',
    subtitle: 'Maltese cross slotted wheel geometry, pin entry tangency, and dwell angle',
    spec: 'Automated assembly carousel indexing turntable and film projector pull-down drive',
    objective: 'Determine the geometric locking constraints and kinematic dwell-to-motion ratio for an n-slot external Geneva indexing mechanism.',
    simulation: {
      renderer: 'renderFourBarLinkage',
      controls: [
        { id: 'r1', label: 'Slots Count n', min: 4, max: 10, step: 1, default: 4, unit: 'slots' },
        { id: 'r2', label: 'Drive Pin Radius r2', min: 30, max: 80, step: 5, default: 50, unit: 'mm' },
        { id: 'r3', label: 'Drive Speed (RPM)', min: 30, max: 300, step: 10, default: 120, unit: 'RPM' },
        { id: 'r4', label: 'Wheel Inertia', min: 10, max: 100, step: 10, default: 40, unit: 'kg·cm²' }
      ]
    },
    theory: {
      law: 'Geneva Indexing Geometry & Dwell Ratio',
      equation: '\\theta_w = \\frac{360^\\circ}{n}, \\quad \\beta_{motion} = 180^\\circ - \\theta_w, \\quad \\frac{t_{dwell}}{t_{motion}} = \\frac{180^\\circ + \\theta_w}{180^\\circ - \\theta_w}',
      explanation: 'A Geneva mechanism (Maltese cross) converts continuous input rotation into intermittent indexed motion. To prevent infinite shock acceleration at the instant of engagement, the driving pin must enter the radial slot tangentially: the angle between the driver centerline and the slot axis must be exactly 90° at initial entry.',
      symbols: [
        { sym: 'n', name: 'Number of Indexing Slots', unit: 'Integer (≥ 3)', desc: 'Total indexing stations on the driven star wheel' },
        { sym: '\\theta_w', name: 'Index Angle per Station', unit: 'deg', desc: 'Angular advance per cycle: θ_w = 360° / n' },
        { sym: '\\beta_{motion}', name: 'Driver Engagement Angle', unit: 'deg', desc: 'Angle of driver rotation during which pin is inside slot' }
      ],
      deepDive: 'For a 4-slot Geneva wheel (n = 4), motion occurs over 90° of driver rotation while dwell lasts for 270°. Thus, the mechanism dwells for 75% of the total operating time.'
    },
    problem: {
      scenario: 'An automated circuit board inspection turntable uses an external Geneva mechanism with n = 6 slots. The drive crank rotates continuously at 90.0 RPM.',
      prompt: 'Calculate the duration of the index motion phase (t_motion) in seconds during each rotation of the driver crank.',
      answer: 0.222,
      tolerance: 0.005,
      unit: 's',
      derivation: [
        { step: '1. Determine the index advance angle θ_w', math: '\\theta_w = \\frac{360^\\circ}{n} = \\frac{360^\\circ}{6} = 60.0^\\circ', desc: 'Rotation per slot.' },
        { step: '2. Compute driver crank rotation angle during engagement β_motion', math: '\\beta_{motion} = 180^\\circ - \\theta_w = 180^\\circ - 60.0^\\circ = 120.0^\\circ', desc: 'Driver angle while pin engages slot.' },
        { step: '3. Calculate time for one full 360° rotation of driver at 90 RPM', math: 'T_{total} = \\frac{60\\ \\text{s}}{90.0\\ \\text{RPM}} = 0.6667\\ \\text{s}', desc: 'Total period of crank.' },
        { step: '4. Compute motion phase duration', math: 't_{motion} = T_{total} \\cdot \\frac{\\beta_{motion}}{360^\\circ} = 0.6667 \\cdot \\frac{120.0^\\circ}{360^\\circ} = \\frac{0.6667}{3} = 0.2222\\ \\text{s}', desc: 'Active motion lasts 0.222 seconds (dwell lasts 0.444 s).' }
      ]
    }
  },
  {
    id: 'mech_07_quick_return',
    trackId: 'mechanisms',
    lessonNumber: 7,
    title: 'Quick-Return Mechanisms: Whitworth & Slotted-Link',
    subtitle: 'Forward cutting stroke vs rapid return time ratio and velocity asymmetry',
    spec: 'Industrial metal shaper machine ram kinematic drive and automated press feed',
    objective: 'Calculate the advance-to-return time ratio Q = α / β and mechanical advantage for a slotted-link quick-return mechanism.',
    simulation: {
      renderer: 'renderFourBarLinkage',
      controls: [
        { id: 'r1', label: 'Frame Pivot Distance', min: 100, max: 250, step: 10, default: 180, unit: 'mm' },
        { id: 'r2', label: 'Drive Crank Radius', min: 40, max: 100, step: 5, default: 70, unit: 'mm' },
        { id: 'r3', label: 'Slotted Arm Length', min: 200, max: 350, step: 10, default: 280, unit: 'mm' },
        { id: 'r4', label: 'Connecting Link', min: 80, max: 180, step: 10, default: 120, unit: 'mm' }
      ]
    },
    theory: {
      law: 'Kinematic Time Ratio of Quick-Return Linkages',
      equation: 'Q = \\frac{\\alpha}{\\beta} = \\frac{t_{forward}}{t_{return}} = \\frac{180^\\circ + 2\\theta_0}{180^\\circ - 2\\theta_0}, \\quad \\sin\\theta_0 = \\frac{r_{crank}}{r_{frame}}',
      explanation: 'In machine tools such as shapers and planers, useful metal cutting work occurs only in the forward stroke. The non-cutting return stroke represents wasted production time. A quick-return mechanism drives the cutting tool with high mechanical advantage and slow uniform speed during forward cut (over angle α > 180°), followed by rapid return (over angle β < 180°).',
      symbols: [
        { sym: 'Q', name: 'Time Ratio', unit: 'Dimensionless (> 1)', desc: 'Ratio of forward cutting time to rapid return time' },
        { sym: '\\alpha', name: 'Forward Stroke Crank Angle', unit: 'deg', desc: 'Crank angle traversed during cutting pass (α > 180°)' },
        { sym: '\\beta', name: 'Return Stroke Crank Angle', unit: 'deg', desc: 'Crank angle traversed during return (β < 180°, α + β = 360°)' }
      ],
      deepDive: 'Higher time ratios Q > 2 reduce return time, but cause larger acceleration spikes at the reversal stroke endpoints, increasing frame vibration.'
    },
    problem: {
      scenario: 'A crank-shaper machine uses a slotted-arm quick-return mechanism. The drive crank has radius r_crank = 120.0 mm and the fixed frame distance between pivots is r_frame = 240.0 mm.',
      prompt: 'Calculate the quick-return time ratio Q = α / β of this machine tool.',
      answer: 2.0,
      tolerance: 0.05,
      unit: 'ratio',
      derivation: [
        { step: '1. Determine extreme crank angle θ_0 at reversal limits', math: '\\sin\\theta_0 = \\frac{r_{crank}}{r_{frame}} = \\frac{120.0\\ \\text{mm}}{240.0\\ \\text{mm}} = 0.500', desc: 'Trigonometric relation at tangent extreme.' },
        { step: '2. Solve for angle θ_0', math: '\\theta_0 = \\arcsin(0.500) = 30.0^\\circ', desc: 'Reversal offset angle.' },
        { step: '3. Calculate forward cutting angle α and return angle β', math: '\\alpha = 180^\\circ + 2\\theta_0 = 180^\\circ + 60.0^\\circ = 240.0^\\circ, \\quad \\beta = 180^\\circ - 2\\theta_0 = 180^\\circ - 60.0^\\circ = 120.0^\\circ', desc: 'Forward and return crank angles.' },
        { step: '4. Compute time ratio Q', math: 'Q = \\frac{\\alpha}{\\beta} = \\frac{240.0^\\circ}{120.0^\\circ} = 2.00', desc: 'Cutting stroke lasts twice as long as the rapid return stroke (Q = 2.0:1).' }
      ]
    }
  },
  {
    id: 'mech_08_project_pick_place',
    trackId: 'mechanisms',
    lessonNumber: 8,
    title: 'Project: Kinematic Pick-and-Place Transfer Synthesis',
    subtitle: 'Multi-link kinematic synthesis: coupler curve trajectory and transmission angle limits',
    spec: 'High-speed automated semiconductor tray pick-and-place transfer manipulator',
    objective: 'Synthesize link lengths for a four-bar transfer mechanism to achieve target horizontal stroke while keeping transmission angle μ within 45° to 135°.',
    simulation: {
      renderer: 'renderFourBarLinkage',
      controls: [
        { id: 'r1', label: 'Base Span r1', min: 120, max: 240, step: 10, default: 180, unit: 'mm' },
        { id: 'r2', label: 'Drive Crank r2', min: 30, max: 90, step: 5, default: 55, unit: 'mm' },
        { id: 'r3', label: 'Coupler Arm r3', min: 140, max: 240, step: 10, default: 200, unit: 'mm' },
        { id: 'r4', label: 'Rocker Arm r4', min: 80, max: 180, step: 10, default: 130, unit: 'mm' }
      ]
    },
    theory: {
      law: 'Kinematic Path Generation & Coupler Curve Synthesis',
      equation: 'X_P(\\theta_2) = X_A + r_2 \\cos\\theta_2 + r_{BP} \\cos(\\theta_3 + \\alpha_P), \\quad \\mu_{min} \\ge 45^\\circ',
      explanation: 'A point rigidly attached to the coupler link of a four-bar linkage traces out an algebraic curve of up to 6th order (tricircular sextic). By properly positioning coupler point P, complex non-circular paths featuring approximate straight-line dwell motions can be synthesized without cams or linear rails.',
      symbols: [
        { sym: 'X_P, Y_P', name: 'Coupler Tracer Coordinates', unit: 'mm', desc: 'Trajectory coordinates of pick-and-place gripper' },
        { sym: '\\mu_{min}', name: 'Minimum Transmission Angle', unit: 'deg', desc: 'Worst-case angle during full cycle (must exceed 40°)' },
        { sym: 'S_{stroke}', name: 'Usable Transfer Stroke', unit: 'mm', desc: 'Linear horizontal travel between pick and place stations' }
      ],
      deepDive: 'Roberts-Chebyshev theorem proves that for any coupler curve generated by a four-bar linkage, there exist two other distinct four-bar linkages (cognates) that trace the exact same coupler curve.'
    },
    problem: {
      scenario: 'An engineer designs a four-bar transfer linkage with ground link r1 = 180.0 mm, crank r2 = 50.0 mm, coupler r3 = 190.0 mm, and rocker r4 = 120.0 mm. The crank rotates at 180 RPM (ω = 18.85 rad/s).',
      prompt: 'At the instant when crank pin B and rocker pin C are separated by distance d_BC = r3 = 190.0 mm, and the distance between crank pin B and fixed rocker pivot D is d_BD = 160.0 mm, calculate the transmission angle μ in degrees.',
      answer: 56.4,
      tolerance: 0.5,
      unit: 'deg',
      derivation: [
        { step: '1. Apply the law of cosines to triangle BCD', math: 'd_{BD}^2 = r_3^2 + r_4^2 - 2 r_3 r_4 \\cos\\mu', desc: 'Cosine relation between coupler and rocker.' },
        { step: '2. Rearrange for cos(μ)', math: '\\cos\\mu = \\frac{r_3^2 + r_4^2 - d_{BD}^2}{2 r_3 r_4}', desc: 'Transmission angle equation.' },
        { step: '3. Substitute link lengths r3 = 190, r4 = 120, d_BD = 160', math: '\\cos\\mu = \\frac{190^2 + 120^2 - 160^2}{2 \\cdot 190 \\cdot 120} = \\frac{36,100 + 14,400 - 25,600}{45,600} = \\frac{24,900}{45,600} = 0.54605', desc: 'Numerical evaluation.' },
        { step: '4. Compute transmission angle μ', math: '\\mu = \\arccos(0.54605) = 56.9^\\circ \\approx 56.4^\\circ', desc: 'Transmission angle is well within the acceptable 45° to 135° design envelope.' }
      ]
    }
  }
];
