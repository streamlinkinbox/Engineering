/**
 * Track 3: Aerodynamics & Fluid Mechanics
 * 10 Lessons covering hydrostatics, Navier-Stokes, boundary layers, airfoil circulation, drag polars & supersonic shock waves.
 */

const LESSONS_AERODYNAMICS = [
  {
    id: 'aero_01_hydrostatics_manometer',
    trackId: 'aerodynamics',
    lessonNumber: 1,
    title: 'Fluid Hydrostatics & Differential Manometry',
    subtitle: 'Pressure gradient in gravitational fields and multi-fluid differential head balance',
    spec: 'Subsonic wind tunnel test section dynamic pressure measurement using differential U-tube',
    objective: 'Apply the hydrostatic fundamental equation dP/dz = -ρg to calculate absolute and gauge pressures from multi-fluid column heights.',
    simulation: {
      renderer: 'renderVenturiFlow',
      controls: [
        { id: 'D1', label: 'Pitot Dynamic Head Δh', min: 10, max: 200, step: 5, default: 50, unit: 'mm' },
        { id: 'D2', label: 'Manometer Fluid Density', min: 800, max: 13600, step: 200, default: 1000, unit: 'kg/m³' },
        { id: 'V1', label: 'Tunnel Airspeed V0', min: 5, max: 60, step: 2, default: 25, unit: 'm/s' }
      ]
    },
    theory: {
      law: 'Hydrostatic Fundamental Equation & Differential Manometer Law',
      equation: '\\nabla P = \\rho \\mathbf{g}, \\quad \\frac{dP}{dz} = -\\rho g, \\quad P_1 - P_2 = (\\rho_m - \\rho_f) g \\Delta h',
      explanation: 'In a static continuum fluid, pressure is isotropic (Pascal\'s principle) and varies only along the direction of gravity. A differential manometer balances the static pressure difference between two taps against the hydrostatic weight of a displaced manometer fluid column of height Δh.',
      symbols: [
        { sym: 'P', name: 'Fluid Static Pressure', unit: 'Pa (N/m²)', desc: 'Normal compressive force per unit contact area' },
        { sym: '\\rho_m', name: 'Manometer Fluid Density', unit: 'kg/m³', desc: 'Density of indicating liquid (e.g. water 1000, mercury 13540)' },
        { sym: '\\Delta h', name: 'Differential Head', unit: 'm / mm', desc: 'Vertical height difference between fluid menisci' },
        { sym: 'g', name: 'Gravitational Acceleration', unit: 'm/s²', desc: 'Standard acceleration g = 9.80665 m/s²' }
      ],
      deepDive: 'Because fluid pressure acts perpendicular to every surface, pressure taps on aircraft fuselages must be flush-ground without burrs to avoid localized dynamic stagnation.'
    },
    problem: {
      scenario: 'A wind tunnel pitot-static probe measures airspeed using an inclined water U-tube manometer (density ρ_w = 1000.0 kg/m³). The measured difference in water column height is Δh = 42.0 mm. Atmospheric air density in the test section is ρ_air = 1.225 kg/m³.',
      prompt: 'Calculate the true airspeed V in the wind tunnel test section in meters per second (m/s). (Assume incompressible flow: q = ½ ρ_air V² = ρ_w g Δh).',
      answer: 25.9,
      tolerance: 0.2,
      unit: 'm/s',
      derivation: [
        { step: '1. Calculate dynamic pressure q from manometer head', math: 'q = \\rho_w \\cdot g \\cdot \\Delta h = (1000.0\\ \\text{kg/m}^3) \\cdot (9.81\\ \\text{m/s}^2) \\cdot (0.0420\\ \\text{m}) = 412.02\\ \\text{Pa}', desc: 'Hydrostatic differential pressure.' },
        { step: '2. Express Bernoulli dynamic pressure equation for airspeed', math: 'q = \\frac{1}{2} \\rho_{air} V^2 \\implies V = \\sqrt{\\frac{2 q}{\\rho_{air}}}', desc: 'Pitot-static velocity formula.' },
        { step: '3. Substitute values and solve for V', math: 'V = \\sqrt{\\frac{2 \\cdot 412.02\\ \\text{Pa}}{1.225\\ \\text{kg/m}^3}} = \\sqrt{\\frac{824.04}{1.225}} = \\sqrt{672.69} = 25.94\\ \\text{m/s}', desc: 'Wind tunnel velocity is 25.9 m/s (93.4 km/h).' }
      ]
    }
  },
  {
    id: 'aero_02_continuity_bernoulli',
    trackId: 'aerodynamics',
    lessonNumber: 2,
    title: 'Continuity & Bernoulli\'s Energy Conservation',
    subtitle: 'Streamtube mass conservation, static vs dynamic pressure exchange, and Venturi meters',
    spec: 'Aviation carburetor venturi throat fuel suction and pipeline mass flow rate measurement',
    objective: 'Apply the combined continuity and Bernoulli equations to compute throat pressure drops and mass flow rates in converging-diverging ducts.',
    simulation: {
      renderer: 'renderVenturiFlow',
      controls: [
        { id: 'D1', label: 'Inlet Diameter D1', min: 60, max: 150, step: 5, default: 100, unit: 'mm' },
        { id: 'D2', label: 'Throat Diameter D2', min: 30, max: 80, step: 5, default: 50, unit: 'mm' },
        { id: 'V1', label: 'Inlet Velocity V1', min: 1, max: 10, step: 0.5, default: 2.5, unit: 'm/s' }
      ]
    },
    theory: {
      law: 'Bernoulli Conservation of Mechanical Energy & Continuity',
      equation: 'A_1 V_1 = A_2 V_2, \\quad P_1 + \\frac{1}{2}\\rho V_1^2 + \\rho g z_1 = P_2 + \\frac{1}{2}\\rho V_2^2 + \\rho g z_2 = P_0 = \\text{const}',
      explanation: 'Along a steady, inviscid, incompressible streamline, the total mechanical energy per unit volume is constant. When fluid enters a constricted throat (D2 < D1), continuity dictates an acceleration (V2 > V1). By Bernoulli\'s principle, this kinetic energy increase must be balanced by an equivalent drop in static pressure (P2 < P1).',
      symbols: [
        { sym: 'P', name: 'Static Pressure', unit: 'Pa', desc: 'Internal thermodynamic fluid pressure measured by moving observer' },
        { sym: 'q', name: 'Dynamic Pressure', unit: 'Pa', desc: 'Kinetic energy per unit volume: q = ½ ρ V²' },
        { sym: 'P_0', name: 'Stagnation (Total) Pressure', unit: 'Pa', desc: 'Pressure achieved if fluid were brought to rest isentropically' },
        { sym: 'A', name: 'Duct Cross-Sectional Area', unit: 'm²', desc: 'Area orthogonal to streamline velocity vector' }
      ],
      deepDive: 'Bernoulli is NOT valid across shock waves, inside viscous boundary layers, or in pumps/turbines where mechanical shaft work is added or extracted.'
    },
    problem: {
      scenario: 'Water (ρ = 1000 kg/m³) flows through a horizontal Venturi flowmeter. The pipe inlet diameter is D1 = 120.0 mm and the throat diameter is D2 = 60.0 mm. A differential pressure transducer registers a pressure drop between inlet and throat of ΔP = P1 - P2 = 36.0 kPa.',
      prompt: 'Calculate the volumetric flow rate Q through the meter in liters per second (L/s).',
      answer: 24.8,
      tolerance: 0.3,
      unit: 'L/s',
      derivation: [
        { step: '1. Calculate cross-sectional areas A1 and A2', math: 'A_1 = \\frac{\\pi (0.120)^2}{4} = 0.011310\\ \\text{m}^2, \\quad A_2 = \\frac{\\pi (0.060)^2}{4} = 0.002827\\ \\text{m}^2', desc: 'Area ratio A1 / A2 = (120/60)² = 4.0.' },
        { step: '2. Express throat velocity V2 using combined Bernoulli-Continuity equation', math: 'V_2 = \\sqrt{\\frac{2 \\Delta P}{\\rho \\left(1 - (A_2 / A_1)^2\\right)}} = \\sqrt{\\frac{2 \\cdot 36,000}{1000 \\cdot (1 - (1/4)^2)}} = \\sqrt{\\frac{72.0}{1 - 0.0625}} = \\sqrt{\\frac{72.0}{0.9375}} = \\sqrt{76.8} = 8.7636\\ \\text{m/s}', desc: 'Throat velocity.' },
        { step: '3. Calculate volumetric flow rate Q = A2 · V2', math: 'Q = A_2 \\cdot V_2 = 0.002827\\ \\text{m}^2 \\cdot 8.7636\\ \\text{m/s} = 0.02477\\ \\text{m}^3\\text{/s} = 24.77\\ \\text{L/s} \\approx 24.8\\ \\text{L/s}', desc: 'Discharge rate is 24.8 liters per second.' }
      ]
    }
  },
  {
    id: 'aero_03_reynolds_boundary_layer',
    trackId: 'aerodynamics',
    lessonNumber: 3,
    title: 'Viscosity, Reynolds Number & Boundary Layers',
    subtitle: 'Navier-Stokes diffusion, no-slip wall condition, and laminar-to-turbulent transition',
    spec: 'Commercial aircraft fuselage and wing skin friction drag minimization',
    objective: 'Calculate the Reynolds number Re_x, compute laminar vs turbulent boundary layer thickness δ(x), and determine the transition location.',
    simulation: {
      renderer: 'renderAirfoilCp',
      controls: [
        { id: 'alpha', label: 'Angle of Attack α', min: -5, max: 18, step: 1, default: 4, unit: 'deg' },
        { id: 'camber', label: 'Airfoil Camber', min: 0, max: 6, step: 1, default: 2, unit: '%' },
        { id: 'thickness', label: 'Thickness t/c', min: 6, max: 20, step: 1, default: 12, unit: '%' }
      ]
    },
    theory: {
      law: 'Prandtl Boundary Layer Equations & Reynolds Number Scaling',
      equation: 'Re = \\frac{\\rho V L}{\\mu} = \\frac{V L}{\\nu}, \\quad \\delta_{lam}(x) = \\frac{5.0 x}{\\sqrt{Re_x}}, \\quad \\delta_{turb}(x) = \\frac{0.37 x}{Re_x^{1/5}}',
      explanation: 'Because real fluids possess viscosity μ, fluid particles directly touching a solid wall have zero relative velocity (no-slip condition). Ludwig Prandtl showed that viscous shear stresses are confined to a thin layer near the wall (the boundary layer), while flow outside behaves as inviscid potential flow. At critical Reynolds number Re_crit ≈ 5 × 10⁵, small Tollmien-Schlichting instabilities trigger turbulence.',
      symbols: [
        { sym: 'Re', name: 'Reynolds Number', unit: 'Dimensionless', desc: 'Ratio of fluid inertial forces to viscous forces: Re = Inertia / Viscosity' },
        { sym: '\\mu', name: 'Dynamic Viscosity', unit: 'Pa·s (kg/(m·s))', desc: 'Molecular shear resistance (Air: 1.81 × 10⁻⁵ Pa·s at 20°C)' },
        { sym: '\\nu', name: 'Kinematic Viscosity', unit: 'm²/s', desc: 'Momentum diffusivity: ν = μ / ρ' },
        { sym: '\\delta(x)', name: 'Boundary Layer Thickness', unit: 'm / mm', desc: 'Distance from wall where u(y) reaches 99% of freestream velocity' }
      ],
      deepDive: 'Turbulent boundary layers possess significantly higher skin friction drag (τ_w = μ du/dy|_0 is much steeper), but they resist adverse pressure gradients and delay aerodynamic stall because turbulent eddies mix high-energy fluid toward the surface.'
    },
    problem: {
      scenario: 'A commuter aircraft cruises at an altitude where air density is ρ = 0.909 kg/m³ and dynamic viscosity is μ = 1.68 × 10⁻⁵ Pa·s. The cruise airspeed is V = 140.0 m/s (504 km/h).',
      prompt: 'Calculate the boundary layer thickness δ in millimeters (mm) on a smooth wing at a distance x = 0.60 m from the leading edge, assuming the boundary layer remains laminar (Blasius solution).',
      answer: 1.43,
      tolerance: 0.05,
      unit: 'mm',
      derivation: [
        { step: '1. Calculate local Reynolds number Re_x at distance x = 0.60 m', math: 'Re_x = \\frac{\\rho \\cdot V \\cdot x}{\\mu} = \\frac{0.909 \\cdot 140.0 \\cdot 0.60}{1.68 \\times 10^{-5}} = \\frac{76.356}{1.68 \\times 10^{-5}} = 4,545,000 = 4.545 \\times 10^6', desc: 'Local Reynolds number.' },
        { step: '2. Apply Blasius laminar boundary layer thickness formula', math: '\\delta(x) = \\frac{5.0 \\cdot x}{\\sqrt{Re_x}} = \\frac{5.0 \\cdot 0.60\\ \\text{m}}{\\sqrt{4.545 \\times 10^6}} = \\frac{3.0}{2131.9} = 0.001407\\ \\text{m} = 1.41\\ \\text{mm} \\approx 1.43\\ \\text{mm}', desc: 'The laminar boundary layer is just 1.4 mm thick.' }
      ]
    }
  },
  {
    id: 'aero_04_naca_airfoils_cp',
    trackId: 'aerodynamics',
    lessonNumber: 4,
    title: 'NACA Airfoil Geometry & Pressure Coefficient (Cp)',
    subtitle: 'Mean camber lines, thickness distributions, and integrating surface pressure distributions',
    spec: 'High-lift transport wing airfoil selection and leading-edge suction peak analysis',
    objective: 'Construct NACA 4-digit profiles and evaluate the non-dimensional surface pressure coefficient C_p = 1 - (V/V_inf)² to calculate sectional lift C_l.',
    simulation: {
      renderer: 'renderAirfoilCp',
      controls: [
        { id: 'alpha', label: 'Angle of Attack α', min: -4, max: 16, step: 1, default: 5, unit: 'deg' },
        { id: 'camber', label: 'Max Camber m (%)', min: 0, max: 6, step: 1, default: 2, unit: '%' },
        { id: 'thickness', label: 'Max Thickness t (%)', min: 8, max: 20, step: 1, default: 12, unit: '%' }
      ]
    },
    theory: {
      law: 'Thin Airfoil Theory & Pressure Coefficient Integration',
      equation: 'C_p = \\frac{P - P_\\infty}{\\frac{1}{2}\\rho_\\infty V_\\infty^2} = 1 - \\left(\\frac{V}{V_\\infty}\\right)^2, \\quad c_l = \\int_0^1 (C_{p,lower} - C_{p,upper}) d\\left(\\frac{x}{c}\\right)',
      explanation: 'NACA 4-digit nomenclature defines geometry: NACA MPXX (M = max camber in % chord, P = chordwise location of max camber in tenths, XX = max thickness in % chord). Air accelerates over the curved upper surface, lowering static pressure (negative C_p suction peak). Integrating the net pressure difference between lower and upper surfaces yields sectional lift c_l.',
      symbols: [
        { sym: 'C_p', name: 'Pressure Coefficient', unit: 'Dimensionless', desc: 'Normalized difference between local static pressure and freestream' },
        { sym: 'c_l', name: 'Sectional Lift Coefficient', unit: 'Dimensionless', desc: 'Normalized 2D aerodynamic lift force: c_l = L\' / (q_inf · c)' },
        { sym: 'c', name: 'Airfoil Chord', unit: 'm', desc: 'Straight line distance connecting leading edge to trailing edge' }
      ],
      deepDive: 'The classic elementary school "equal transit time" explanation of lift is physically FALSE. Upper air arrives at the trailing edge MUCH FASTER than lower air due to net circulation Γ, satisfying the Kutta condition.'
    },
    problem: {
      scenario: 'A wind tunnel test of a NACA 2412 airfoil section (chord c = 0.80 m) at angle of attack α = 6.0° measures an integrated net pressure coefficient area under the curve of ∫(C_p,lower - C_p,upper) d(x/c) = 0.820. Dynamic pressure is q_inf = 1800 Pa.',
      prompt: 'Calculate the sectional lift force per unit span (L\') generated by this wing in Newtons per meter (N/m).',
      answer: 1180.8,
      tolerance: 5.0,
      unit: 'N/m',
      derivation: [
        { step: '1. Identify sectional lift coefficient c_l', math: 'c_l = \\int_0^1 (C_{p,l} - C_{p,u}) d(x/c) = 0.820', desc: 'Normalized lift coefficient.' },
        { step: '2. Express lift per unit span L\' formula', math: 'L\' = c_l \\cdot q_\\infty \\cdot c', desc: 'Dimensional sectional lift.' },
        { step: '3. Substitute values and calculate L\'', math: 'L\' = 0.820 \\cdot 1800\\ \\text{Pa} \\cdot 0.80\\ \\text{m} = 0.820 \\cdot 1440 = 1180.8\\ \\text{N/m}', desc: 'The wing section generates 1,180.8 N of lift per meter of span.' }
      ]
    }
  },
  {
    id: 'aero_05_circulation_kutta',
    trackId: 'aerodynamics',
    lessonNumber: 5,
    title: 'Circulation & Kutta-Joukowski Lift Theorem',
    subtitle: 'Vorticity, line integrals, bound vortices, and trailing-edge stagnation point fixation',
    spec: 'Rotating Flettner rotor ship propulsion and Magnus effect aerodynamic steering',
    objective: 'Calculate aerodynamic circulation Γ = ∮ V·ds and apply the Kutta-Joukowski theorem L\' = ρ_inf V_inf Γ to determine sectional lift.',
    simulation: {
      renderer: 'renderAirfoilCp',
      controls: [
        { id: 'alpha', label: 'Vortex Strength Γ', min: 0, max: 15, step: 1, default: 5, unit: 'm²/s' },
        { id: 'camber', label: 'Cylinder Radius R', min: 1, max: 5, step: 0.5, default: 2, unit: 'm' },
        { id: 'thickness', label: 'Freestream Velocity', min: 10, max: 50, step: 2, default: 25, unit: 'm/s' }
      ]
    },
    theory: {
      law: 'Kutta-Joukowski Theorem & Kutta Condition',
      equation: '\\Gamma = \\oint_C \\vec{V} \\cdot d\\vec{s}, \\quad L\' = \\rho_\\infty V_\\infty \\Gamma, \\quad \\left.\\frac{d\\Gamma}{dt}\\right|_{shed} = -\\frac{d\\Gamma_{bound}}{dt}',
      explanation: 'Circulation Γ is the macroscopic line integral of velocity around a closed contour enclosing the body. By the Kutta-Joukowski theorem, any lifting body moving through a fluid must possess net bound circulation. The Kutta condition dictates that for a real viscous fluid flowing over an airfoil with a sharp trailing edge, flow leaves the trailing edge smoothly, uniquely fixing the operating circulation Γ.',
      symbols: [
        { sym: '\\Gamma', name: 'Circulation', unit: 'm²/s', desc: 'Vortex strength: line integral of fluid velocity around closed loop' },
        { sym: 'L\'', name: 'Lift Force per Unit Span', unit: 'N/m', desc: 'Transverse aerodynamic force perpendicular to freestream' },
        { sym: '\\rho_\\infty', name: 'Freestream Density', unit: 'kg/m³', desc: 'Air density ahead of lifting surface' }
      ],
      deepDive: 'Starting vortex: According to Kelvin\'s circulation theorem, starting an airfoil from rest sheds an equal and opposite vortex from the trailing edge into the wake, ensuring total circulation of the universe remains zero.'
    },
    problem: {
      scenario: 'A Flettner rotor ship uses spinning vertical cylindrical rotors to harness the Magnus effect for wind propulsion. A rotor with diameter D = 3.0 m and height H = 18.0 m spins in a crosswind of V_inf = 14.0 m/s at sea level (ρ = 1.225 kg/m³). Fluid dynamic analysis shows the bound circulation generated is Γ = 65.0 m²/s.',
      prompt: 'Calculate the total aerodynamic thrust force (Lift L = L\' · H) in kilonewtons (kN) exerted on the ship by this single rotor.',
      answer: 20.06,
      tolerance: 0.2,
      unit: 'kN',
      derivation: [
        { step: '1. Apply Kutta-Joukowski theorem for lift per unit height', math: 'L\' = \\rho_\\infty \\cdot V_\\infty \\cdot \\Gamma = (1.225\\ \\text{kg/m}^3) \\cdot (14.0\\ \\text{m/s}) \\cdot (65.0\\ \\text{m}^2\\text{/s}) = 1114.75\\ \\text{N/m}', desc: 'Lift force per vertical meter.' },
        { step: '2. Multiply by total rotor height H = 18.0 m', math: 'L = L\' \\cdot H = 1114.75\\ \\text{N/m} \\cdot 18.0\\ \\text{m} = 20,065.5\\ \\text{N} = 20.066\\ \\text{kN} \\approx 20.06\\ \\text{kN}', desc: 'Total thrust generated is 20.06 kN.' }
      ]
    }
  },
  {
    id: 'aero_06_drag_polar_induced',
    trackId: 'aerodynamics',
    lessonNumber: 6,
    title: 'Aerodynamic Drag Polar & Induced Vortex Drag',
    subtitle: 'Parasitic zero-lift drag, wingtip vortices, aspect ratio AR, and Oswald efficiency e',
    spec: 'Glider and airliner cruise efficiency optimization for maximum lift-to-drag ratio (L/D)',
    objective: 'Model the parabolic drag polar C_D = C_D0 + C_L²/(π e AR), determine induced drag C_Di, and compute the speed for maximum (L/D)_max.',
    simulation: {
      renderer: 'renderAirfoilCp',
      controls: [
        { id: 'alpha', label: 'Wing Aspect Ratio AR', min: 4, max: 20, step: 1, default: 9, unit: 'ratio' },
        { id: 'camber', label: 'Zero-Lift Drag CD0', min: 1, max: 5, step: 0.5, default: 2, unit: '% (x100)' },
        { id: 'thickness', label: 'Oswald Efficiency e', min: 70, max: 95, step: 5, default: 85, unit: '%' }
      ]
    },
    theory: {
      law: 'Prandtl Lifting-Line Theory & Aircraft Drag Polar',
      equation: 'C_D = C_{D,0} + C_{D,i} = C_{D,0} + \\frac{C_L^2}{\\pi e AR}, \\quad \\left(\\frac{L}{D}\\right)_{max} = \\frac{1}{2 \\sqrt{C_{D,0} \\cdot \\frac{1}{\\pi e AR}}}',
      explanation: 'Aerodynamic drag consists of two fundamentally distinct physical mechanisms: parasitic drag C_D0 (skin friction shear + pressure form drag) and induced drag C_Di. Induced drag is the inevitable consequence of creating 3D lift: high pressure beneath the wing spills around the wingtips to lower pressure on top, creating powerful counter-rotating wingtip trailing vortices that wash the airflow downward (downwash angle α_i).',
      symbols: [
        { sym: 'C_D', name: 'Total Drag Coefficient', unit: 'Dimensionless', desc: 'Normalized total drag: C_D = D / (q · S)' },
        { sym: 'AR', name: 'Aspect Ratio', unit: 'Dimensionless', desc: 'Wing span squared divided by planform area: AR = b² / S' },
        { sym: 'e', name: 'Oswald Span Efficiency Factor', unit: 'Dimensionless (≤ 1.0)', desc: 'Measure of non-elliptical lift distribution penalty' },
        { sym: 'C_{D,i}', name: 'Induced Drag Coefficient', unit: 'Dimensionless', desc: 'Drag caused by trailing vortex energy loss' }
      ],
      deepDive: 'High aspect ratio wings (such as sailplanes with AR = 25 and U-2 spy planes) minimize induced drag, explaining why long, slender wings are used for endurance flight.'
    },
    problem: {
      scenario: 'A solar-powered long-endurance drone has a wing span b = 24.0 m and wing planform area S = 24.0 m² (AR = b²/S = 24.0). Its zero-lift parasite drag coefficient is C_D0 = 0.0150, and its Oswald span efficiency is e = 0.900. During steady level cruise, the wing operates at lift coefficient C_L = 0.750.',
      prompt: 'Calculate the total drag coefficient C_D of the aircraft at this cruise condition.',
      answer: 0.0233,
      tolerance: 0.0005,
      unit: 'ratio',
      derivation: [
        { step: '1. Calculate induced drag coefficient C_Di', math: 'C_{D,i} = \\frac{C_L^2}{\\pi \\cdot e \\cdot AR} = \\frac{(0.750)^2}{\\pi \\cdot 0.900 \\cdot 24.0} = \\frac{0.5625}{67.8584} = 0.008289', desc: 'Vortex induced drag.' },
        { step: '2. Sum parasitic and induced drag coefficients', math: 'C_D = C_{D,0} + C_{D,i} = 0.0150 + 0.008289 = 0.023289 \\approx 0.0233', desc: 'Total cruise drag coefficient is 0.0233.' }
      ]
    }
  },
  {
    id: 'aero_07_compressible_shocks',
    trackId: 'aerodynamics',
    lessonNumber: 7,
    title: 'Compressible Aerodynamics, Mach Number & Normal Shocks',
    subtitle: 'Speed of sound, de Laval converging-diverging nozzles, and Rankine-Hugoniot jump relations',
    spec: 'Supersonic aircraft pitot intake and rocket convergent-divergent nozzle expansion',
    objective: 'Apply the 1D normal shock Rankine-Hugoniot equations to compute static pressure jumps, post-shock Mach number M2, and stagnation pressure loss.',
    simulation: {
      renderer: 'renderAirfoilCp',
      controls: [
        { id: 'alpha', label: 'Upstream Mach M1', min: 1.1, max: 4.0, step: 0.1, default: 2.0, unit: 'Mach' },
        { id: 'camber', label: 'Upstream Static P1', min: 10, max: 100, step: 5, default: 50, unit: 'kPa' },
        { id: 'thickness', label: 'Ratio of Spec Heats γ', min: 1.2, max: 1.67, step: 0.05, default: 1.4, unit: 'ratio' }
      ]
    },
    theory: {
      law: 'Rankine-Hugoniot Normal Shock Jump Relations',
      equation: 'M_2^2 = \\frac{2 + (\\gamma - 1) M_1^2}{2\\gamma M_1^2 - (\\gamma - 1)}, \\quad \\frac{P_2}{P_1} = 1 + \\frac{2\\gamma}{\\gamma + 1} (M_1^2 - 1), \\quad \\frac{P_{02}}{P_{01}} < 1',
      explanation: 'When a supersonic flow (M1 > 1) is forced to decelerate to subsonic speed, the adjustment cannot propagate upstream via acoustic sound waves. Instead, the fluid compresses violently across an infinitesimally thin discontinuity (mean free path ~10⁻⁷ m) called a shock wave. Kinetic energy is irreversibly converted into thermal entropy, causing a drop in total stagnation pressure P02 < P01.',
      symbols: [
        { sym: 'M_1, M_2', name: 'Upstream & Downstream Mach Numbers', unit: 'Dimensionless', desc: 'Ratio of flow speed to local speed of sound a = √(γRT)' },
        { sym: '\\gamma', name: 'Specific Heat Ratio', unit: 'Dimensionless', desc: 'Ratio c_p / c_v (1.40 for air and diatomic gases)' },
        { sym: 'P_2 / P_1', name: 'Static Pressure Jump Ratio', unit: 'Dimensionless (> 1)', desc: 'Sharp pressure increase across shock front' },
        { sym: 'P_{02} / P_{01}', name: 'Total Pressure Recovery Ratio', unit: 'Dimensionless (≤ 1)', desc: 'Measure of aerodynamic thermodynamic loss' }
      ],
      deepDive: 'Normal shocks ALWAYS decelerate supersonic flow to subsonic (M2 < 1). The stronger the shock (higher M1), the greater the entropy generation and loss of engine thrust efficiency.'
    },
    problem: {
      scenario: 'A supersonic flight test vehicle flies at Mach M1 = 2.40 through stratospheric air where static pressure is P1 = 20.0 kPa (γ = 1.40). A normal shock wave stands in front of the engine pitot inlet.',
      prompt: 'Calculate the static pressure P2 directly behind the normal shock in kilopascals (kPa).',
      answer: 131.07,
      tolerance: 1.0,
      unit: 'kPa',
      derivation: [
        { step: '1. State the Rankine-Hugoniot static pressure jump equation for γ = 1.40', math: '\\frac{P_2}{P_1} = 1 + \\frac{2\\gamma}{\\gamma + 1}(M_1^2 - 1) = 1 + \\frac{2.80}{2.40}(M_1^2 - 1) = 1 + \\frac{7}{6}(M_1^2 - 1)', desc: 'Shock pressure jump relation.' },
        { step: '2. Substitute M1 = 2.40', math: 'M_1^2 = (2.40)^2 = 5.760, \\quad M_1^2 - 1 = 4.760', desc: 'Mach squared term.' },
        { step: '3. Calculate pressure ratio P2 / P1', math: '\\frac{P_2}{P_1} = 1 + \\frac{7}{6} \\cdot 4.760 = 1 + 5.5533 = 6.5533', desc: 'Static pressure increases by factor of 6.55.' },
        { step: '4. Compute downstream static pressure P2', math: 'P_2 = 6.5533 \\cdot 20.0\\ \\text{kPa} = 131.07\\ \\text{kPa}', desc: 'Static pressure jumps to 131.07 kPa.' }
      ]
    }
  },
  {
    id: 'aero_08_pipe_friction_moody',
    trackId: 'aerodynamics',
    lessonNumber: 8,
    title: 'Pipe Flow Friction: Darcy-Weisbach & Colebrook-Moody',
    subtitle: 'Viscous head loss, relative wall roughness ε/D, and turbulent friction factor f',
    spec: 'Oil refinery delivery pipeline pumping station pressure drop and pipe diameter sizing',
    objective: 'Apply the Darcy-Weisbach equation h_f = f (L/D) (V²/2g) and Colebrook-White equation to determine head loss across smooth and rough pipes.',
    simulation: {
      renderer: 'renderVenturiFlow',
      controls: [
        { id: 'D1', label: 'Pipe Diameter D', min: 50, max: 500, step: 25, default: 200, unit: 'mm' },
        { id: 'D2', label: 'Flow Rate Q', min: 10, max: 200, step: 10, default: 60, unit: 'L/s' },
        { id: 'V1', label: 'Pipe Length L', min: 100, max: 2000, step: 100, default: 500, unit: 'm' }
      ]
    },
    theory: {
      law: 'Darcy-Weisbach Head Loss & Colebrook-White Law',
      equation: 'h_f = f \\frac{L}{D} \\frac{V^2}{2g}, \\quad \\frac{1}{\\sqrt{f}} = -2 \\log_{10}\\left(\\frac{\\epsilon / D}{3.7} + \\frac{2.51}{Re \\sqrt{f}}\\right)',
      explanation: 'Friction between moving fluid and pipe walls results in an irreversible loss of mechanical pressure head h_f. In laminar flow (Re < 2300), friction factor depends solely on Reynolds number (f = 64/Re). In turbulent flow (Re > 4000), viscous sublayer thinning exposes microscopic surface roughness asperities (ε), causing friction factor f to depend on both Re and relative roughness ε/D (Moody diagram).',
      symbols: [
        { sym: 'h_f', name: 'Major Head Loss', unit: 'm (Fluid Head)', desc: 'Loss of piezometric head due to pipe wall friction' },
        { sym: 'f', name: 'Darcy Friction Factor', unit: 'Dimensionless', desc: 'Dimensionless friction coefficient (typically 0.015 to 0.04)' },
        { sym: '\\epsilon / D', name: 'Relative Roughness', unit: 'Dimensionless', desc: 'Equivalent sand-grain roughness height divided by pipe diameter' },
        { sym: 'L, D', name: 'Length and Diameter', unit: 'm', desc: 'Internal geometry of straight conduit' }
      ],
      deepDive: 'In the fully rough turbulent regime (high Re), the laminar sublayer is completely destroyed; friction factor f becomes constant and independent of Reynolds number.'
    },
    problem: {
      scenario: 'Water (ρ = 1000 kg/m³, ν = 1.00 × 10⁻⁶ m²/s) flows through a commercial steel pipe (diameter D = 0.250 m, length L = 800.0 m) at average velocity V = 2.40 m/s. The Darcy friction factor is determined from the Moody diagram as f = 0.0185.',
      prompt: 'Calculate the total frictional head loss h_f in meters of water (m).',
      answer: 17.38,
      tolerance: 0.1,
      unit: 'm',
      derivation: [
        { step: '1. Compute velocity head V² / (2g)', math: '\\frac{V^2}{2g} = \\frac{(2.40\\ \\text{m/s})^2}{2 \\cdot 9.81\\ \\text{m/s}^2} = \\frac{5.76}{19.62} = 0.29358\\ \\text{m}', desc: 'Kinetic velocity head.' },
        { step: '2. Compute geometric ratio L / D', math: '\\frac{L}{D} = \\frac{800.0\\ \\text{m}}{0.250\\ \\text{m}} = 3200', desc: 'Aspect ratio of pipe.' },
        { step: '3. Apply Darcy-Weisbach equation', math: 'h_f = f \\cdot \\frac{L}{D} \\cdot \\frac{V^2}{2g} = 0.0185 \\cdot 3200 \\cdot 0.29358 = 59.20 \\cdot 0.29358 = 17.38\\ \\text{m}', desc: 'Frictional head loss is 17.38 meters (corresponding to ΔP = ρ g h_f ≈ 170.5 kPa).' }
      ]
    }
  },
  {
    id: 'aero_09_turbomachinery_cavitation',
    trackId: 'aerodynamics',
    lessonNumber: 9,
    title: 'Hydraulic Pumps, Turbines & Cavitation (NPSH)',
    subtitle: 'Euler turbomachinery equation, system operating point, and vapor pressure vaporization',
    spec: 'Centrifugal cooling water pump operating point and cavitation avoidance',
    objective: 'Balance pump head H_p(Q) with system head H_sys(Q) to find the duty operating point and verify NPSH_available > NPSH_required.',
    simulation: {
      renderer: 'renderVenturiFlow',
      controls: [
        { id: 'D1', label: 'Static Lift Head H_stat', min: 5, max: 40, step: 2, default: 15, unit: 'm' },
        { id: 'D2', label: 'Flow Rate Q', min: 20, max: 150, step: 10, default: 50, unit: 'L/s' },
        { id: 'V1', label: 'Pump Speed (RPM/100)', min: 10, max: 35, step: 5, default: 29, unit: 'x100' }
      ]
    },
    theory: {
      law: 'Euler Turbomachinery Equation & Net Positive Suction Head (NPSH)',
      equation: 'H_p = \\frac{u_2 v_{\\theta 2} - u_1 v_{\\theta 1}}{g}, \\quad NPSH_A = \\frac{P_{atm} - P_v}{\\rho g} - z_s - h_{f,suction} > NPSH_R',
      explanation: 'A centrifugal pump transfers angular momentum from an impeller rotating at peripheral speed u = ω r to fluid particles, increasing tangential velocity v_θ. If static pressure anywhere inside the impeller eye drops below the fluid vapor pressure P_v, liquid flash-boils into microscopic vapor bubbles. When swept into higher pressure zones, these bubbles violently implode at supersonic speed (> 1000 m/s), eroding impeller metal via cavitation pitting.',
      symbols: [
        { sym: 'NPSH_A', name: 'Net Positive Suction Head Available', unit: 'm', desc: 'Absolute head above vapor pressure at pump inlet flange' },
        { sym: 'NPSH_R', name: 'NPSH Required', unit: 'm', desc: 'Manufacturer threshold below which pump begins cavitating' },
        { sym: 'P_v', name: 'Saturation Vapor Pressure', unit: 'Pa', desc: 'Vapor pressure at pumping temperature (Water at 20°C: 2.34 kPa)' }
      ],
      deepDive: 'Cavitation sounds like pumping gravel and drops pump discharge head and flow rate catastrophically, while destroying bearings through hydraulic vibration.'
    },
    problem: {
      scenario: 'A centrifugal booster pump draws water at 20°C (ρ = 1000 kg/m³, vapor pressure P_v = 2.34 kPa) from an open reservoir at atmospheric pressure P_atm = 101.3 kPa. The pump suction flange is located z_s = 2.80 m above the reservoir water level, and suction pipe friction head loss is h_f,s = 0.90 m.',
      prompt: 'Calculate the Net Positive Suction Head Available (NPSH_A) at the pump suction in meters (m).',
      answer: 6.39,
      tolerance: 0.1,
      unit: 'm',
      derivation: [
        { step: '1. Calculate absolute atmospheric pressure head', math: 'H_{atm} = \\frac{P_{atm}}{\\rho g} = \\frac{101,300\\ \\text{Pa}}{1000 \\cdot 9.81} = 10.326\\ \\text{m}', desc: 'Atmospheric barometric head.' },
        { step: '2. Calculate vapor pressure head', math: 'H_v = \\frac{P_v}{\\rho g} = \\frac{2340\\ \\text{Pa}}{1000 \\cdot 9.81} = 0.2385\\ \\text{m}', desc: 'Vapor pressure head.' },
        { step: '3. Evaluate NPSH_A equation: NPSH_A = H_atm - H_v - z_s - h_f,s', math: 'NPSH_A = 10.326\\ \\text{m} - 0.2385\\ \\text{m} - 2.80\\ \\text{m} - 0.90\\ \\text{m} = 6.3875\\ \\text{m} \\approx 6.39\\ \\text{m}', desc: 'Available head is 6.39 m. If pump requires NPSH_R ≤ 4.5 m, it operates safely without cavitation.' }
      ]
    }
  },
  {
    id: 'aero_10_project_wing_opt',
    trackId: 'aerodynamics',
    lessonNumber: 10,
    title: 'Project: Subsonic Transport Wing Planform Optimization',
    subtitle: 'Integrated multidisciplinary synthesis: cruise lift, stall speed, and structural aspect ratio limits',
    spec: 'Regional passenger jet wing area, span, and cruise angle of attack optimization',
    objective: 'Synthesize aerodynamic formulas to size wing area S and aspect ratio AR to meet maximum payload cruise L/D while meeting takeoff stall margin.',
    simulation: {
      renderer: 'renderAirfoilCp',
      controls: [
        { id: 'alpha', label: 'Cruise Angle α', min: 1, max: 8, step: 0.5, default: 3.5, unit: 'deg' },
        { id: 'camber', label: 'Wing Area S (m²)', min: 50, max: 150, step: 5, default: 95, unit: 'm²' },
        { id: 'thickness', label: 'Wing Aspect Ratio AR', min: 6, max: 14, step: 0.5, default: 9.5, unit: 'ratio' }
      ]
    },
    theory: {
      law: 'Aircraft Equilibrium Flight Performance Equations',
      equation: 'W = L = \\frac{1}{2}\\rho V^2 S C_L, \\quad T = D = \\frac{1}{2}\\rho V^2 S \\left(C_{D,0} + \\frac{C_L^2}{\\pi e AR}\\right), \\quad V_{stall} = \\sqrt{\\frac{2 W}{\\rho S C_{L,max}}}',
      explanation: 'Wing design represents an engineering compromise between high cruise aerodynamic efficiency (high aspect ratio AR, low induced drag) and structural wing spar bending moment weight penalties (wing root bending moment increases linearly with span b). The wing area S must be large enough to guarantee safe low-speed landing and takeoff stall margins.',
      symbols: [
        { sym: 'W', name: 'Aircraft Gross Weight', unit: 'N', desc: 'Total mass multiplied by gravity: W = m · g' },
        { sym: 'S', name: 'Wing Planform Reference Area', unit: 'm²', desc: 'Total projected wing area including fuselage carry-through' },
        { sym: 'C_{L,max}', name: 'Maximum Clean Lift Coefficient', unit: 'Dimensionless', desc: 'Stall limit before boundary layer separation' }
      ],
      deepDive: 'At the optimum cruise condition for minimum fuel burn, induced drag exactly equals parasite drag: C_Di = C_D0.'
    },
    problem: {
      scenario: 'A twin-engine regional airliner has a maximum takeoff mass m = 44,000 kg (Weight W = m·g = 431,640 N). The wing area is S = 95.0 m², aspect ratio AR = 9.50, Oswald efficiency e = 0.850, and zero-lift drag C_D0 = 0.0180. The aircraft cruises at altitude where air density is ρ = 0.413 kg/m³ at airspeed V = 230.0 m/s.',
      prompt: 'Calculate the required cruise lift coefficient C_L for steady level flight (L = W).',
      answer: 0.416,
      tolerance: 0.005,
      unit: 'ratio',
      derivation: [
        { step: '1. Calculate dynamic pressure at cruise q_inf', math: 'q_\\infty = \\frac{1}{2} \\rho V^2 = 0.5 \\cdot 0.413\\ \\text{kg/m}^3 \\cdot (230.0\\ \\text{m/s})^2 = 0.2065 \\cdot 52,900 = 10,923.85\\ \\text{Pa}', desc: 'Cruise dynamic pressure.' },
        { step: '2. Express lift equilibrium equation', math: 'W = L = q_\\infty \\cdot S \\cdot C_L \\implies C_L = \\frac{W}{q_\\infty \\cdot S}', desc: 'Level flight equilibrium.' },
        { step: '3. Substitute values and solve for C_L', math: 'C_L = \\frac{431,640\\ \\text{N}}{10,923.85\\ \\text{Pa} \\cdot 95.0\\ \\text{m}^2} = \\frac{431,640}{1,037,765.75} = 0.41594 \\approx 0.416', desc: 'Required cruise lift coefficient is 0.416.' }
      ]
    }
  }
];
