/**
 * Track 10: Dynamics, Projectiles & Vehicle Dynamics
 * 8 Lessons covering projectile drag integration, rotational inertia, vehicle bicycle models, braking weight transfer & suspension damping.
 */

const LESSONS_DYNAMICS_VEHICLES = [
  {
    id: 'dyn_01_projectile_drag',
    trackId: 'dynamics_vehicles',
    lessonNumber: 1,
    title: '2D Projectile Motion with Quadratic Aerodynamic Drag',
    subtitle: 'Coupled non-linear differential equations, velocity vector magnitude, and terminal velocity',
    spec: 'Long-range artillery and aerospace reentry trajectory trajectory simulation',
    objective: 'Formulate and integrate the coupled differential equations m dv/dt = -mg - ½ρ Cd A v² to compute downrange distance loss compared to vacuum parabolic paths.',
    simulation: {
      renderer: 'renderProjectileDrag',
      controls: [
        { id: 'v0', label: 'Launch Speed v0', min: 40, max: 200, step: 10, default: 120, unit: 'm/s' },
        { id: 'angle', label: 'Launch Angle θ', min: 15, max: 75, step: 5, default: 45, unit: 'deg' },
        { id: 'm', label: 'Projectile Mass m', min: 1, max: 50, step: 2, default: 10, unit: 'kg' },
        { id: 'Cd', label: 'Drag Coeff Cd', min: 0.1, max: 0.8, step: 0.05, default: 0.45, unit: 'Cd' }
      ]
    },
    theory: {
      law: 'Newton-Euler Dynamics with Quadratic Aerodynamic Drag',
      equation: 'm \\frac{d\\vec{v}}{dt} = m \\mathbf{g} - \\frac{1}{2} \\rho C_d A |\\vec{v}| \\vec{v}, \\quad v_t = \\sqrt{\\frac{2 m g}{\\rho C_d A}}, \\quad x_{vac} = \\frac{v_0^2 \\sin(2\\theta)}{g}',
      explanation: 'In vacuum, projectile motion is symmetric: horizontal velocity is constant (vx = v0 cos θ), and vertical motion is uniform acceleration (vy = v0 sin θ - gt), creating a parabola. In air, aerodynamic drag opposes velocity direction proportionally to speed squared (F_d ∝ v²), coupling horizontal and vertical motion non-linearly. The downward descent becomes steeper than the ascent, and the projectile asymptotically approaches vertical terminal velocity v_t.',
      symbols: [
        { sym: 'F_d', name: 'Aerodynamic Drag Force', unit: 'N (Newtons)', desc: 'Resistive fluid force: F_d = ½ ρ C_d A v²' },
        { sym: 'v_t', name: 'Terminal Velocity', unit: 'm/s', desc: 'Velocity where aerodynamic drag exactly balances gravitational weight' },
        { sym: 'C_d', name: 'Drag Coefficient', unit: 'Dimensionless', desc: 'Shape-dependent drag factor (~0.47 for sphere, ~0.15 for streamlined bullet)' },
        { sym: 'A', name: 'Frontal Projected Area', unit: 'm²', desc: 'Cross-sectional area normal to velocity vector' }
      ],
      deepDive: 'Because air density decreases exponentially with altitude (barometric formula), high-angle long-range artillery shells climb into the thin upper stratosphere where reduced drag massively extends trajectory range (the Paris Gun effect).'
    },
    problem: {
      scenario: 'A spherical meteorological probe of mass m = 8.00 kg and diameter d = 0.200 m (cross-sectional area A = π (0.100)² = 0.031416 m²) falls vertically through air (density ρ = 1.225 kg/m³, drag coefficient C_d = 0.470).',
      prompt: 'Calculate the terminal velocity v_t of the probe in meters per second (m/s). (g = 9.81 m/s²).',
      answer: 29.5,
      tolerance: 0.3,
      unit: 'm/s',
      derivation: [
        { step: '1. Equate gravitational weight force and aerodynamic drag force', math: 'm g = \\frac{1}{2} \\rho C_d A v_t^2', desc: 'Terminal equilibrium condition.' },
        { step: '2. Rearrange for terminal velocity v_t', math: 'v_t = \\sqrt{\\frac{2 m g}{\\rho C_d A}}', desc: 'Terminal velocity formula.' },
        { step: '3. Substitute given numerical values', math: 'v_t = \\sqrt{\\frac{2 \\cdot (8.00\\ \\text{kg}) \\cdot (9.81\\ \\text{m/s}^2)}{(1.225\\ \\text{kg/m}^3) \\cdot (0.470) \\cdot (0.031416\\ \\text{m}^2)}} = \\sqrt{\\frac{156.96}{0.018087}} = \\sqrt{8678.0} = 29.46\\ \\text{m/s} \\approx 29.5\\ \\text{m/s}', desc: 'Terminal velocity is 29.5 m/s (~106 km/h).' }
      ]
    }
  },
  {
    id: 'dyn_02_rotational_inertia_rolling',
    trackId: 'dynamics_vehicles',
    lessonNumber: 2,
    title: 'Rotational Dynamics & Rolling without Slipping',
    subtitle: 'Moment of inertia I, torque τ = I α, parallel axis theorem, and energy partition',
    spec: 'Automotive lightweight alloy wheel vs heavy steel wheel rotational inertia comparison',
    objective: 'Apply rotational dynamics and conservation of energy to compute linear acceleration a = (g sin θ) / [1 + I/(m R²)] for bodies rolling down inclined planes.',
    simulation: {
      renderer: 'renderBicycleModelVehicle',
      controls: [
        { id: 'L', label: 'Incline Angle θ', min: 10, max: 45, step: 5, default: 25, unit: 'deg' },
        { id: 'm', label: 'Object Mass m', min: 1, max: 20, step: 1, default: 5, unit: 'kg' },
        { id: 'a', label: 'Object Radius R', min: 50, max: 300, step: 25, default: 150, unit: 'mm' },
        { id: 'V', label: 'Body Shape Mode', min: 1, max: 3, step: 1, default: 2, unit: 'shape' }
      ]
    },
    theory: {
      law: 'Newton\'s Second Law for Rotation & Rolling Energy Conservation',
      equation: '\\sum \\tau = I \\alpha, \\quad E_k = \\frac{1}{2} m v^2 + \\frac{1}{2} I \\omega^2, \\quad a_{rolling} = \\frac{g \\sin\\theta}{1 + \\frac{I}{m R^2}}, \\quad v = \\omega R',
      explanation: 'When a rigid body rolls down an inclined plane without slipping, gravitational potential energy mgh converts into both translational kinetic energy (½ m v²) and rotational kinetic energy (½ I ω²). The greater the non-dimensional moment of inertia ratio c = I / (m R²), the more energy is diverted into spinning rather than forward translation, resulting in lower linear acceleration.',
      symbols: [
        { sym: 'I', name: 'Mass Moment of Inertia', unit: 'kg·m²', desc: 'Rotational resistance to angular acceleration (Solid sphere: 0.4 mR², Solid cylinder: 0.5 mR², Thin hoop: 1.0 mR²)' },
        { sym: '\\tau', name: 'Net Torque', unit: 'N·m', desc: 'Rotational force couple: τ = r × F' },
        { sym: '\\alpha', name: 'Angular Acceleration', unit: 'rad/s²', desc: 'Rate of change of angular velocity: α = a / R' }
      ],
      deepDive: 'Racecars use ultra-light forged magnesium wheels because saving 1 kg on the tire rim reduces rotational kinetic energy twice as effectively as saving 1 kg on the stationary chassis.'
    },
    problem: {
      scenario: 'A solid uniform cylindrical steel roller (mass m = 12.0 kg, radius R = 0.150 m, moment of inertia I = ½ m R² = 0.500 m R²) is released from rest at the top of a smooth incline tilted at angle θ = 30.0° (sin 30° = 0.500, g = 9.81 m/s²). It rolls down without slipping.',
      prompt: 'Calculate the linear acceleration a of the cylinder down the incline in meters per second squared (m/s²).',
      answer: 3.27,
      tolerance: 0.05,
      unit: 'm/s²',
      derivation: [
        { step: '1. State acceleration formula for rolling without slipping', math: 'a = \\frac{g \\sin\\theta}{1 + \\frac{I}{m R^2}}', desc: 'Rolling acceleration formula.' },
        { step: '2. Evaluate inertia ratio for solid cylinder', math: '\\frac{I}{m R^2} = \\frac{0.500 m R^2}{m R^2} = 0.500', desc: 'Dimensionless shape factor.' },
        { step: '3. Calculate acceleration', math: 'a = \\frac{(9.81\\ \\text{m/s}^2) \\cdot \\sin(30.0^\\circ)}{1 + 0.500} = \\frac{9.81 \\cdot 0.500}{1.500} = \\frac{4.905}{1.500} = 3.27\\ \\text{m/s}^2', desc: 'Linear acceleration is 3.27 m/s² (exactly 2/3 of frictionless sliding acceleration 4.905 m/s²).' }
      ]
    }
  },
  {
    id: 'dyn_03_work_energy_potentials',
    trackId: 'dynamics_vehicles',
    lessonNumber: 3,
    title: 'Work-Energy Theorem & Conservative Potential Wells',
    subtitle: 'Line integrals of force, conservative vector fields, and equilibrium point stability',
    spec: 'Aircraft ejection seat rocket motor kinetic energy and safety arrestor cables',
    objective: 'Apply the Work-Energy theorem W_net = ΔE_k and evaluate potential energy gradients F = -∇V to determine stable and unstable equilibrium states.',
    simulation: {
      renderer: 'renderProjectileDrag',
      controls: [
        { id: 'v0', label: 'Initial Speed v0', min: 10, max: 80, step: 5, default: 30, unit: 'm/s' },
        { id: 'angle', label: 'Spring Stiffness k', min: 5, max: 50, step: 5, default: 20, unit: 'kN/m' },
        { id: 'm', label: 'Arrestor Mass m', min: 500, max: 3000, step: 250, default: 1500, unit: 'kg' },
        { id: 'Cd', label: 'Braking Friction μ', min: 0.1, max: 0.8, step: 0.05, default: 0.3, unit: 'coeff' }
      ]
    },
    theory: {
      law: 'Work-Energy Theorem & Potential Energy Gradient',
      equation: 'W_{net} = \\int_{\\vec{r}_1}^{\\vec{r}_2} \\mathbf{F} \\cdot d\\vec{r} = \\Delta E_k = \\frac{1}{2} m v_2^2 - \\frac{1}{2} m v_1^2, \\quad \\mathbf{F}_{cons} = -\\nabla V(x, y, z)',
      explanation: 'Work is the line integral of force along a displacement path. When work is performed by conservative forces (gravity, linear elasticity), energy is stored reversibly in potential field V. An equilibrium point occurs where net force is zero (dV/dx = 0). The equilibrium is stable if the second derivative is positive (d²V/dx² > 0, bottom of a potential well), and unstable if negative (d²V/dx² < 0, hilltop).',
      symbols: [
        { sym: 'W', name: 'Mechanical Work Done', unit: 'J (Joules) = N·m', desc: 'Energy transferred by force acting over distance' },
        { sym: 'E_k', name: 'Kinetic Energy', unit: 'J', desc: 'Translational energy of motion: E_k = ½ m v²' },
        { sym: 'V(\\vec{r})', name: 'Potential Energy Function', unit: 'J', desc: 'Position-dependent scalar energy field' }
      ],
      deepDive: 'Non-conservative forces (coulomb friction, aerodynamic drag) dissipate mechanical energy into irreversible thermal entropy, reducing total mechanical energy: Δ(E_k + V) = W_non-conservative.'
    },
    problem: {
      scenario: 'An aircraft carrier arresting gear wire catches a landing jet of mass m = 18,000 kg touching down at velocity v_1 = 70.0 m/s (252 km/h). The hydraulic arresting engine exerts an average retarding force F_avg to bring the aircraft to a complete stop (v_2 = 0) over a deck runout distance d = 95.0 m.',
      prompt: 'Calculate the magnitude of the average arresting force F_avg in kilonewtons (kN) exerted on the aircraft.',
      answer: 464.2,
      tolerance: 2.0,
      unit: 'kN',
      derivation: [
        { step: '1. Compute initial kinetic energy of the landing jet', math: 'E_{k1} = \\frac{1}{2} m v_1^2 = 0.5 \\cdot (18,000\\ \\text{kg}) \\cdot (70.0\\ \\text{m/s})^2 = 9000 \\cdot 4900 = 44,100,000\\ \\text{J} = 44.10\\ \\text{MJ}', desc: 'Kinetic energy.' },
        { step: '2. Apply Work-Energy theorem: W = -F_avg · d = ΔE_k = 0 - E_k1', math: 'F_{avg} \\cdot d = E_{k1} \\implies F_{avg} = \\frac{E_{k1}}{d}', desc: 'Work-energy relation.' },
        { step: '3. Calculate average retarding force', math: 'F_{avg} = \\frac{44,100,000\\ \\text{J}}{95.0\\ \\text{m}} = 464,210.5\\ \\text{N} = 464.21\\ \\text{kN} \\approx 464.2\\ \\text{kN}', desc: 'Average arresting force is 464.2 kN (deceleration is ~2.63 g).' }
      ]
    }
  },
  {
    id: 'dyn_04_vehicle_bicycle_model',
    trackId: 'dynamics_vehicles',
    lessonNumber: 4,
    title: 'Vehicle Dynamics: The Bicycle Model & Understeer Gradient',
    subtitle: 'Tire slip angles, cornering stiffness C_α, understeer gradient K_us, and yaw rate response',
    spec: 'Formula SAE racecar chassis steady-state cornering balance and neutral steer tuning',
    objective: 'Apply the single-track (bicycle) model to compute front/rear slip angles α_f, α_r, cornering forces, and understeer gradient K_us = W_f/C_αf - W_r/C_αr.',
    simulation: {
      renderer: 'renderBicycleModelVehicle',
      controls: [
        { id: 'L', label: 'Wheelbase L (m)', min: 2.2, max: 3.2, step: 0.1, default: 2.7, unit: 'm' },
        { id: 'a', label: 'CG to Front Axle a', min: 0.9, max: 1.6, step: 0.05, default: 1.2, unit: 'm' },
        { id: 'm', label: 'Vehicle Mass m', min: 1000, max: 2200, step: 100, default: 1400, unit: 'kg' },
        { id: 'V', label: 'Vehicle Speed (km/h)', min: 40, max: 160, step: 10, default: 80, unit: 'km/h' },
        { id: 'delta', label: 'Steering Angle δ', min: 1, max: 8, step: 0.5, default: 4, unit: 'deg' }
      ]
    },
    theory: {
      law: 'Pacejka Linear Cornering Law & Milliken Vehicle Stability',
      equation: 'F_y = C_\\alpha \\alpha, \\quad K_{us} = \\frac{W_f}{C_{\\alpha f}} - \\frac{W_r}{C_{\\alpha r}}, \\quad \\delta = \\frac{L}{R} + K_{us} \\frac{V^2}{g R}, \\quad V_{crit} = \\sqrt{\\frac{g L}{-K_{us}}}',
      explanation: 'Pneumatic tires do not steer by pure geometric rolling; lateral force F_y is generated by elastic carcass twisting at slip angle α relative to heading. The single-track (bicycle) model simplifies a four-wheel vehicle into front and rear wheels along the centerline. Understeer gradient K_us dictates high-speed handling: if K_us > 0 (understeer), steering angle must increase with speed; if K_us < 0 (oversteer), the car turns in excessively and becomes dynamically unstable above critical speed V_crit.',
      symbols: [
        { sym: 'K_{us}', name: 'Understeer Gradient', unit: 'deg/g or rad/(m/s²)', desc: 'Handling balance: positive = understeer (push), negative = oversteer (loose)' },
        { sym: 'C_\\alpha', name: 'Tire Cornering Stiffness', unit: 'N/deg or N/rad', desc: 'Lateral tire force per unit slip angle: C_α = dF_y / dα|_0' },
        { sym: '\\alpha_f, \\alpha_r', name: 'Front & Rear Slip Angles', unit: 'deg', desc: 'Angular discrepancy between wheel heading and actual travel vector' },
        { sym: 'L', name: 'Wheelbase', unit: 'm', desc: 'Distance between front and rear axle centers' }
      ],
      deepDive: 'Passenger cars are universally tuned by law with moderate understeer (K_us ≈ +2 to +4 deg/g) because an understeering vehicle naturally stabilizes if an inexperienced driver lifts off the throttle.'
    },
    problem: {
      scenario: 'A sport sedan has wheelbase L = 2.60 m, total mass m = 1500 kg, and a static weight distribution of 55% on the front axle and 45% on the rear axle (W_f = 0.55 · 1500 · 9.81 = 8093.25 N, W_r = 0.45 · 1500 · 9.81 = 6621.75 N). The front tires have cornering stiffness C_αf = 75,000 N/rad, and the rear tires have C_αr = 85,000 N/rad.',
      prompt: 'Calculate the understeer gradient K_us in degrees per g (deg/g). (1 rad = 57.30 deg).',
      answer: 1.72,
      tolerance: 0.1,
      unit: 'deg/g',
      derivation: [
        { step: '1. State formula for understeer gradient in rad/(m/s²)', math: 'K_{us} = \\frac{W_f}{C_{\\alpha f}} - \\frac{W_r}{C_{\\alpha r}}', desc: 'Understeer gradient.' },
        { step: '2. Compute individual axle compliance terms', math: '\\frac{W_f}{C_{\\alpha f}} = \\frac{8093.25\\ \\text{N}}{75,000\\ \\text{N/rad}} = 0.10791\\ \\text{rad/g}, \\quad \\frac{W_r}{C_{\\alpha r}} = \\frac{6621.75\\ \\text{N}}{85,000\\ \\text{N/rad}} = 0.07790\\ \\text{rad/g}', desc: 'Compliance in rad/g.' },
        { step: '3. Subtract rear from front compliance', math: 'K_{us} = 0.10791 - 0.07790 = 0.03001\\ \\text{rad/g}', desc: 'Net understeer gradient in radians per g.' },
        { step: '4. Convert to degrees per g', math: 'K_{us} = 0.03001\\ \\text{rad/g} \\cdot \\left(\\frac{180}{\\pi}\\right) = 1.719\\ \\text{deg/g} \\approx 1.72\\ \\text{deg/g}', desc: 'Vehicle exhibits stable understeer of +1.72 deg/g.' }
      ]
    }
  },
  {
    id: 'dyn_05_braking_weight_transfer',
    trackId: 'dynamics_vehicles',
    lessonNumber: 5,
    title: 'Braking Dynamics & Dynamic Longitudinal Weight Transfer',
    subtitle: 'D\'Alembert inertial couples, center of gravity height hcg, and front/rear brake proportioning',
    spec: 'Automotive Electronic Brakeforce Distribution (EBD) anti-lock brake proportioning',
    objective: 'Calculate dynamic normal axle load shifts during deceleration a_x and determine optimal front-to-rear brake torque proportioning.',
    simulation: {
      renderer: 'renderBicycleModelVehicle',
      controls: [
        { id: 'L', label: 'Wheelbase L (m)', min: 2.0, max: 3.5, step: 0.1, default: 2.7, unit: 'm' },
        { id: 'a', label: 'CG Height hcg (m)', min: 0.3, max: 0.8, step: 0.05, default: 0.5, unit: 'm' },
        { id: 'm', label: 'Vehicle Mass m', min: 1000, max: 2500, step: 100, default: 1500, unit: 'kg' },
        { id: 'V', label: 'Deceleration (g)', min: 0.2, max: 1.2, step: 0.1, default: 0.8, unit: 'g' }
      ]
    },
    theory: {
      law: 'Dynamic Longitudinal Axle Normal Load Transfer Law',
      equation: 'F_{z,front} = W \\left(\\frac{b}{L} + \\frac{a_x}{g}\\frac{h_{cg}}{L}\\right), \\quad F_{z,rear} = W \\left(\\frac{a}{L} - \\frac{a_x}{g}\\frac{h_{cg}}{L}\\right), \\quad \\Delta F_z = m a_x \\frac{h_{cg}}{L}',
      explanation: 'During braking deceleration a_x, the D\'Alembert inertial reaction force acting at the elevated Center of Gravity (h_cg > 0) creates an overturning pitching couple. This dynamically unloads the rear tires and transfers vertical downward force onto the front tires. Because tire friction traction limit is proportional to normal load (F_brake,max = μ F_z), brake bias must dynamically favor the front axle to prevent premature rear wheel lockup (which causes violent spin-outs).',
      symbols: [
        { sym: 'F_{z,front}, F_{z,rear}', name: 'Dynamic Axle Normal Loads', unit: 'N', desc: 'Instantaneous vertical contact forces on road' },
        { sym: 'h_{cg}', name: 'Center of Gravity Height', unit: 'm', desc: 'Height of vehicle center of mass above road surface' },
        { sym: 'a_x', name: 'Longitudinal Deceleration', unit: 'm/s² (or g)', desc: 'Rate of forward velocity reduction' },
        { sym: 'L', name: 'Wheelbase', unit: 'm', desc: 'Distance between front and rear tire contact patches' }
      ],
      deepDive: 'In sport motorcycles under maximum braking (1.2g), dynamic weight transfer ΔFz equals 100% of rear weight, causing the rear tire to lift off the tarmac entirely (stoppie).'
    },
    problem: {
      scenario: 'A high-performance coupe of mass m = 1600 kg (total weight W = 15,696 N) has wheelbase L = 2.80 m and center of gravity height h_cg = 0.480 m. Static weight distribution is 50% front / 50% rear (b = a = 1.40 m). The vehicle undergoes maximum emergency braking at deceleration a_x = 0.900 g (8.829 m/s²).',
      prompt: 'Calculate the total dynamic vertical normal load on the front axle F_z,front in kilonewtons (kN) during this 0.900g stop.',
      answer: 10.27,
      tolerance: 0.1,
      unit: 'kN',
      derivation: [
        { step: '1. Compute static front axle load F_z,front,static', math: 'F_{z,front,stat} = W \\cdot \\frac{b}{L} = 15,696\\ \\text{N} \\cdot 0.500 = 7848.0\\ \\text{N}', desc: 'Static baseline load.' },
        { step: '2. Compute dynamic load transfer increment ΔF_z', math: '\\Delta F_z = W \\cdot \\left(\\frac{a_x}{g}\\right) \\cdot \\left(\\frac{h_{cg}}{L}\\right) = 15,696\\ \\text{N} \\cdot 0.900 \\cdot \\left(\\frac{0.480\\ \\text{m}}{2.80\\ \\text{m}}\\right)', desc: 'Pitching couple load transfer.' },
        { step: '3. Calculate numerical transfer value', math: '\\Delta F_z = 14,126.4 \\cdot 0.17143 = 2421.7\\ \\text{N}', desc: 'Weight transferred from rear to front.' },
        { step: '4. Sum total front dynamic normal load', math: 'F_{z,front} = 7848.0 + 2421.7 = 10,269.7\\ \\text{N} = 10.27\\ \\text{kN}', desc: 'Front axle load increases from 7.85 kN to 10.27 kN (65.4% of vehicle weight).' }
      ]
    }
  },
  {
    id: 'dyn_06_quarter_car_suspension',
    trackId: 'dynamics_vehicles',
    lessonNumber: 6,
    title: 'Vehicle Suspension: Quarter-Car 2-DOF Model',
    subtitle: 'Sprung vs unsprung masses, natural bounce frequency ωn, and damping ratio ζ',
    spec: 'Automotive passenger vehicle coil spring and hydraulic shock absorber tuning',
    objective: 'Model the quarter-car 2-DOF suspension system to compute sprung body bounce frequency f_n1 ≈ 1-1.5 Hz and critical damping ratio ζ = c / (2√(k m)).',
    simulation: {
      renderer: 'renderBicycleModelVehicle',
      controls: [
        { id: 'L', label: 'Sprung Mass ms (kg)', min: 250, max: 600, step: 25, default: 350, unit: 'kg' },
        { id: 'a', label: 'Spring Stiffness ks', min: 15, max: 60, step: 5, default: 28, unit: 'kN/m' },
        { id: 'm', label: 'Damper Coeff cs', min: 1000, max: 4000, step: 250, default: 2000, unit: 'N·s/m' },
        { id: 'V', label: 'Unsprung Mass mu', min: 30, max: 80, step: 5, default: 45, unit: 'kg' }
      ]
    },
    theory: {
      law: 'Quarter-Car 2-DOF Vibrational Dynamics & Damping Ratio',
      equation: 'm_s \\ddot{x}_s + c_s (\\dot{x}_s - \\dot{x}_u) + k_s (x_s - x_u) = 0, \\quad \\omega_{n1} = \\sqrt{\\frac{k_s}{m_s}}, \\quad \\zeta = \\frac{c_s}{2 \\sqrt{k_s m_s}}',
      explanation: 'A vehicle suspension isolates passengers from road roughness while maintaining tire contact. The quarter-car model features two coupled natural frequencies: (1) Sprung body bounce mode (m_s ≈ 300-500 kg, k_s ≈ 25-35 kN/m) tuned to f_n1 ≈ 1.0-1.4 Hz to match natural human walking cadence for comfort; and (2) Unsprung wheel hop mode (m_u ≈ 40 kg, tire stiffness k_t ≈ 200 kN/m) oscillating at f_n2 ≈ 10-12 Hz.',
      symbols: [
        { sym: 'm_s', name: 'Sprung Mass', unit: 'kg', desc: 'Quarter-car chassis body mass supported on spring' },
        { sym: 'k_s', name: 'Suspension Spring Rate', unit: 'N/m', desc: 'Stiffness of coil spring' },
        { sym: 'c_s', name: 'Shock Absorber Damping Coefficient', unit: 'N·s/m', desc: 'Viscous hydraulic damping rate' },
        { sym: '\\zeta', name: 'Damping Ratio', unit: 'Dimensionless', desc: 'Non-dimensional damping (typically 0.25 to 0.40 for passenger comfort, 0.65 for racecars)' }
      ],
      deepDive: 'Underdamped (ζ < 1.0) systems exhibit transient oscillations that decay exponentially at rate e^(-ζ ω_n t). If ζ = 0.707, the system achieves the optimal compromise between fast settling time and minimal resonant peak.'
    },
    problem: {
      scenario: 'A luxury passenger sedan has a quarter-car sprung mass m_s = 380.0 kg. The suspension coil spring has stiffness k_s = 32.0 kN/m (32,000 N/m). The hydraulic damper provides damping coefficient c_s = 2200.0 N·s/m.',
      prompt: 'Calculate the non-dimensional damping ratio ζ of the sprung body bounce motion.',
      answer: 0.315,
      tolerance: 0.01,
      unit: 'ratio',
      derivation: [
        { step: '1. Compute undamped natural angular frequency ω_n', math: '\\omega_n = \\sqrt{\\frac{k_s}{m_s}} = \\sqrt{\\frac{32,000\\ \\text{N/m}}{380.0\\ \\text{kg}}} = \\sqrt{84.21} = 9.1766\\ \\text{rad/s}', desc: 'Natural frequency (f_n = 9.18 / 2π = 1.46 Hz).' },
        { step: '2. State critical damping coefficient formula c_crit', math: 'c_{crit} = 2 \\sqrt{k_s m_s} = 2 \\cdot m_s \\cdot \\omega_n = 2 \\cdot (380.0) \\cdot (9.1766) = 6974.2\\ \\text{N}\\cdot\\text{s/m}', desc: 'Critical damping value.' },
        { step: '3. Calculate damping ratio ζ = c_s / c_crit', math: '\\zeta = \\frac{2200.0\\ \\text{N}\\cdot\\text{s/m}}{6974.2\\ \\text{N}\\cdot\\text{s/m}} = 0.31545 \\approx 0.315', desc: 'Damping ratio is 0.315 (well within the ideal 0.30 to 0.35 passenger comfort zone).' }
      ]
    }
  },
  {
    id: 'dyn_07_gyroscopic_precession',
    trackId: 'dynamics_vehicles',
    lessonNumber: 7,
    title: 'Gyroscopic Precession in Vehicles & Powertrains',
    subtitle: 'Angular momentum vector L = I ω, gyroscopic torque τ = Ω × L, and yaw-pitch coupling',
    spec: 'Aircraft propeller gyroscopic pitching torque during high-rate yaw maneuvers',
    objective: 'Apply the vector angular momentum relation τ = Ω_p × (I ω_s) to calculate gyroscopic couples on bearings during rapid vehicle pitch and yaw maneuvers.',
    simulation: {
      renderer: 'renderBicycleModelVehicle',
      controls: [
        { id: 'L', label: 'Rotor Inertia I', min: 0.5, max: 10, step: 0.5, default: 3.5, unit: 'kg·m²' },
        { id: 'a', label: 'Spin RPM', min: 1000, max: 5000, step: 250, default: 2400, unit: 'RPM' },
        { id: 'm', label: 'Precession Yaw Rate', min: 5, max: 45, step: 5, default: 20, unit: 'deg/s' },
        { id: 'V', label: 'Bearing Span', min: 0.3, max: 1.2, step: 0.1, default: 0.6, unit: 'm' }
      ]
    },
    theory: {
      law: 'Gyroscopic Precession & Torque Couple Theorem',
      equation: '\\vec{\\tau}_{gyro} = \\vec{\\Omega}_p \\times \\mathbf{L} = \\vec{\\Omega}_p \\times (I \\vec{\\omega}_s) \\implies \\tau_{gyro} = I \\omega_s \\Omega_p',
      explanation: 'A spinning rotor possesses angular momentum L = I ω_s directed along its rotation axis. When forced to precess about an orthogonal axis at angular velocity Ω_p, the rate of change of the angular momentum vector (dL/dt) requires an external torque couple τ = Ω_p × L acting perpendicular to both spin and precession axes. In single-engine propeller aircraft, turning sharply to the left produces an unexpected gyroscopic pitching couple that pitches the aircraft nose up or down.',
      symbols: [
        { sym: '\\tau_{gyro}', name: 'Gyroscopic Couple Torque', unit: 'N·m', desc: 'Torque generated on engine mounting bearings' },
        { sym: 'I', name: 'Polar Moment of Inertia of Rotor', unit: 'kg·m²', desc: 'Inertia of spinning flywheel, propeller, or turbine spool' },
        { sym: '\\omega_s', name: 'Spin Angular Velocity', unit: 'rad/s', desc: 'Rotor spin speed' },
        { sym: '\\Omega_p', name: 'Precession Angular Velocity', unit: 'rad/s', desc: 'Vehicle turning/yawing rate' }
      ],
      deepDive: 'High-speed motorcycle stability: At 150 km/h, the spinning wheels provide gyroscopic stabilization, but also resist steering inputs, requiring riders to counter-steer to lean the chassis.'
    },
    problem: {
      scenario: 'A turboprop airplane has a four-blade propeller with polar moment of inertia I = 4.20 kg·m². The propeller spins clockwise (viewed from behind) at 2200 RPM (ω_s = 230.38 rad/s). During a sudden flight maneuver, the aircraft yaws sharply to the left at an angular rate of Ω_p = 25.0 degrees per second (0.4363 rad/s).',
      prompt: 'Calculate the magnitude of the gyroscopic pitching torque τ_gyro in Newton-meters (N·m) exerted on the engine motor mounts.',
      answer: 422.2,
      tolerance: 2.0,
      unit: 'N·m',
      derivation: [
        { step: '1. Convert spin speed from RPM to rad/s', math: '\\omega_s = \\frac{2 \\pi \\cdot 2200}{60} = 230.383\\ \\text{rad/s}', desc: 'Propeller spin angular speed.' },
        { step: '2. Convert yaw precession rate from deg/s to rad/s', math: '\\Omega_p = 25.0^\\circ\\text{/s} \\cdot \\left(\\frac{\\pi}{180}\\right) = 0.43633\\ \\text{rad/s}', desc: 'Precession rate.' },
        { step: '3. Calculate gyroscopic torque couple τ_gyro = I · ω_s · Ω_p', math: '\\tau_{gyro} = (4.20\\ \\text{kg}\\cdot\\text{m}^2) \\cdot (230.383\\ \\text{rad/s}) \\cdot (0.43633\\ \\text{rad/s}) = 967.61 \\cdot 0.43633 = 422.20\\ \\text{N}\\cdot\\text{m}', desc: 'Gyroscopic torque is 422.2 N·m.' }
      ]
    }
  },
  {
    id: 'dyn_08_project_racecar_balance',
    trackId: 'dynamics_vehicles',
    lessonNumber: 8,
    title: 'Project: Racecar Chassis Balance & Anti-Roll Bar Tuning',
    subtitle: 'Integrated vehicle dynamics: roll stiffness distribution, lateral load transfer, and understeer tuning',
    spec: 'Formula SAE open-wheel racecar front and rear anti-roll bar roll stiffness distribution',
    objective: 'Synthesize vehicle dynamics models to tune front vs rear roll stiffness ratio K_φf / K_φ_total to adjust understeer gradient K_us from oversteer to neutral steer.',
    simulation: {
      renderer: 'renderBicycleModelVehicle',
      controls: [
        { id: 'L', label: 'Front ARB Rate (N/mm)', min: 10, max: 80, step: 5, default: 45, unit: 'N/mm' },
        { id: 'a', label: 'Rear ARB Rate (N/mm)', min: 5, max: 60, step: 5, default: 25, unit: 'N/mm' },
        { id: 'm', label: 'Cornering Speed V', min: 60, max: 180, step: 10, default: 110, unit: 'km/h' },
        { id: 'V', label: 'Target Balance Mode', min: 1, max: 3, step: 1, default: 2, unit: 'mode' }
      ]
    },
    theory: {
      law: 'Milliken Roll Moment Distribution & Tire Load Sensitivity Law',
      equation: '\\Delta F_{z,front} = \\frac{m a_y}{t_f} \\left[\\frac{h_{roll} K_{\\phi f}}{K_{\\phi f} + K_{\\phi r}} + \\frac{b}{L} h_f\\right], \\quad C_\\alpha = f(F_z) \\quad (\\text{degressive})',
      explanation: 'Pneumatic tires exhibit load sensitivity: as normal load increases, cornering stiffness gains at a diminishing rate (d²Fy/dFz² < 0). Anti-roll bars (ARBs) redistribute lateral load transfer between front and rear axles during cornering without stiffening bump ride. Stiffening the front anti-roll bar forces the front axle to carry more lateral load transfer, degrading front grip and pushing the car into understeer; stiffening the rear bar induces oversteer.',
      symbols: [
        { sym: 'K_{\\phi f}, K_{\\phi r}', name: 'Front & Rear Roll Stiffness', unit: 'N·m/deg', desc: 'Torsional resistance to chassis roll angle' },
        { sym: '\\Delta F_z', name: 'Lateral Load Transfer', unit: 'N', desc: 'Load shifted from inside tire to outside tire during cornering' },
        { sym: 't', name: 'Track Width', unit: 'm', desc: 'Lateral spacing between left and right tire centers' }
      ],
      deepDive: 'Adjustable anti-roll bars (blade-type ARBs) allow race drivers to tune cornering balance from the cockpit to compensate for fuel burnoff and tire wear over a race stint.'
    },
    problem: {
      scenario: 'A Formula SAE racecar has total mass m = 280.0 kg, track width t = 1.20 m, and undergoes a maximum steady-state cornering lateral acceleration a_y = 1.40 g (13.734 m/s²). The total chassis roll stiffness is distributed 60% to the front suspension and 40% to the rear suspension by tuning the anti-roll bars (Front roll stiffness fraction = 0.600). The total lateral load transfer across both axles is ΔF_z,total = (m · a_y · h_cg) / t = 620.0 N.',
      prompt: 'Calculate the lateral load transfer on the front axle ΔF_z,front in Newtons (N).',
      answer: 372.0,
      tolerance: 2.0,
      unit: 'N',
      derivation: [
        { step: '1. State relation between roll stiffness distribution and load transfer', math: '\\Delta F_{z,front} = \\text{Front Roll Fraction} \\cdot \\Delta F_{z,total}', desc: 'Proportional load transfer distribution.' },
        { step: '2. Substitute given values', math: '\\Delta F_{z,front} = 0.600 \\cdot 620.0\\ \\text{N} = 372.0\\ \\text{N}', desc: 'Front axle carries 372.0 N of lateral load transfer (rear carries 248.0 N).' }
      ]
    }
  }
];
