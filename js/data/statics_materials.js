/**
 * Track 8: Statics & Mechanics of Materials
 * 8 Lessons covering FBDs, planar trusses, stress-strain tensors, SFD/BMD, flexural bending, torsion & Mohr's circle.
 */

const LESSONS_STATICS_MATERIALS = [
  {
    id: 'stat_01_fbd_equilibrium',
    trackId: 'statics_materials',
    lessonNumber: 1,
    title: 'Free Body Diagrams & Static Equilibrium',
    subtitle: 'Newtonian force and moment vectors, support constraints, and static determinacy',
    spec: 'Cantilever jib crane support column anchor reactions under suspended 5-ton payload',
    objective: 'Construct isolated Free Body Diagrams (FBD) and solve Newton-Euler equilibrium equations ∑Fx = 0, ∑Fy = 0, ∑Mz = 0 to calculate reaction forces.',
    simulation: {
      renderer: 'renderShearMomentDiagram',
      controls: [
        { id: 'L', label: 'Beam Span L', min: 3, max: 12, step: 0.5, default: 6.0, unit: 'm' },
        { id: 'P', label: 'Point Load P', min: 10, max: 100, step: 5, default: 40.0, unit: 'kN' },
        { id: 'a', label: 'Load Position a', min: 1, max: 5, step: 0.5, default: 2.5, unit: 'm' },
        { id: 'w', label: 'Distributed Load w', min: 0, max: 30, step: 2, default: 10.0, unit: 'kN/m' }
      ]
    },
    theory: {
      law: 'Newton-Euler Static Equilibrium Laws for Rigid Bodies',
      equation: '\\sum \\mathbf{F}_x = 0, \\quad \\sum \\mathbf{F}_y = 0, \\quad \\sum \\mathbf{M}_O = \\sum (\\vec{r}_i \\times \\vec{F}_i) = 0',
      explanation: 'For a rigid body at rest in an inertial frame, the vector sum of all external forces must equal zero (preventing translational acceleration), and the vector sum of all moments about any arbitrary origin O must equal zero (preventing angular acceleration). Pin supports provide horizontal and vertical reactions (Rx, Ry); roller supports provide only normal reaction (Ry); fixed supports provide Rx, Ry, and a clamping moment Mz.',
      symbols: [
        { sym: '\\mathbf{F}', name: 'External Force Vector', unit: 'N / kN', desc: 'Applied loads and reaction forces' },
        { sym: '\\mathbf{M}_O', name: 'Moment Vector about Point O', unit: 'N·m / kN·m', desc: 'Rotational torque: M = F · perpendicular lever arm d' },
        { sym: 'R_A, R_B', name: 'Support Reactions', unit: 'kN', desc: 'Constraining forces exerted by supports on beam' }
      ],
      deepDive: 'A 2D structure is statically determinate when the number of unknown support reactions exactly equals the number of independent equilibrium equations (3 for planar statics). If unknowns > 3, the structure is statically indeterminate and requires deformation compatibility equations.'
    },
    problem: {
      scenario: 'A simply supported bridge girder spans L = 8.00 m between a pinned support at A and a roller support at B. It carries a concentrated equipment load P = 60.0 kN located at distance a = 2.00 m from support A, and a uniformly distributed dead load of w = 12.0 kN/m across the entire 8.00 m span.',
      prompt: 'Calculate the vertical reaction force R_B at the roller support B in kilonewtons (kN).',
      answer: 63.0,
      tolerance: 0.5,
      unit: 'kN',
      derivation: [
        { step: '1. Take moments about pinned support A (∑M_A = 0, counter-clockwise positive)', math: '\\sum M_A = 0 \\implies R_B \\cdot L - P \\cdot a - w \\cdot L \\cdot \\left(\\frac{L}{2}\\right) = 0', desc: 'Moment equilibrium equation.' },
        { step: '2. Express R_B algebraically', math: 'R_B = \\frac{P \\cdot a + w \\cdot L^2 / 2}{L} = \\frac{P \\cdot a}{L} + \\frac{w \\cdot L}{2}', desc: 'Separate point and distributed load contributions.' },
        { step: '3. Substitute numerical values', math: 'R_B = \\frac{(60.0\\ \\text{kN}) \\cdot (2.00\\ \\text{m})}{8.00\\ \\text{m}} + \\frac{(12.0\\ \\text{kN/m}) \\cdot (8.00\\ \\text{m})}{2} = \\frac{120.0}{8.00} + 48.0 = 15.0 + 48.0 = 63.0\\ \\text{kN}', desc: 'Reaction force at support B is 63.0 kN (Support A carries R_A = 93.0 kN).' }
      ]
    }
  },
  {
    id: 'stat_02_planar_trusses',
    trackId: 'statics_materials',
    lessonNumber: 2,
    title: 'Planar Trusses: Method of Joints & Method of Sections',
    subtitle: 'Two-force axial members, tension vs compression, and zero-force member identification',
    spec: 'Pedestrian bridge Warren truss member axial load sizing and cross-sectional selection',
    objective: 'Solve truss member axial internal forces using the Method of Joints and Method of Sections, categorizing members into Tension (T) or Compression (C).',
    simulation: {
      renderer: 'renderShearMomentDiagram',
      controls: [
        { id: 'L', label: 'Truss Span L', min: 6, max: 18, step: 2, default: 12, unit: 'm' },
        { id: 'P', label: 'Joint Load P', min: 10, max: 100, step: 10, default: 50, unit: 'kN' },
        { id: 'a', label: 'Truss Height H', min: 2, max: 6, step: 0.5, default: 3, unit: 'm' },
        { id: 'w', label: 'Number of Bays', min: 3, max: 6, step: 1, default: 4, unit: 'bays' }
      ]
    },
    theory: {
      law: 'Two-Force Member Equilibrium & Method of Sections',
      equation: '\\sum F_x = 0, \\quad \\sum F_y = 0 \\quad (\\text{at every joint}), \\quad \\sigma_{axial} = \\frac{F_{member}}{A} \\le \\sigma_{allow}',
      explanation: 'A truss is an engineered assemblage of slender straight members connected at joints (nodes). Assuming frictionless pin connections and applying external loads exclusively at joints, every individual member acts as a two-force member carrying purely uniaxial axial tension (pulling away from joints) or axial compression (pushing toward joints) with zero bending moments.',
      symbols: [
        { sym: 'F_{member}', name: 'Internal Axial Member Force', unit: 'kN', desc: 'Positive for Tension (+T), negative for Compression (-C)' },
        { sym: '\\sigma_{axial}', name: 'Normal Axial Stress', unit: 'MPa', desc: 'Force divided by member cross-sectional area: σ = F / A' },
        { sym: 'A', name: 'Member Cross-Sectional Area', unit: 'mm²', desc: 'Structural steel cross-section area' }
      ],
      deepDive: 'Compression members are susceptible to Euler column buckling at stress levels far below the material yield strength, requiring larger cross-sectional moments of inertia.'
    },
    problem: {
      scenario: 'A Pratt bridge truss of height H = 4.00 m has bay widths of 3.00 m. A vertical downward load P = 80.0 kN is applied at a bottom chord joint. Analysis by the Method of Sections reveals that the central diagonal member carries an axial tension force of F_diag = 100.0 kN. The allowable tensile stress for the structural steel is σ_allow = 160.0 MPa (160.0 N/mm²).',
      prompt: 'Calculate the minimum required cross-sectional area A_min of this diagonal member in square millimeters (mm²).',
      answer: 625.0,
      tolerance: 2.0,
      unit: 'mm²',
      derivation: [
        { step: '1. State axial stress design criterion', math: '\\sigma = \\frac{F_{diag}}{A} \\le \\sigma_{allow} \\implies A_{min} = \\frac{F_{diag}}{\\sigma_{allow}}', desc: 'Allowable stress sizing formula.' },
        { step: '2. Convert tension force to Newtons', math: 'F_{diag} = 100.0\\ \\text{kN} = 100,000\\ \\text{N}', desc: 'Unit conversion.' },
        { step: '3. Calculate minimum cross-sectional area', math: 'A_{min} = \\frac{100,000\\ \\text{N}}{160.0\\ \\text{N/mm}^2} = 625.0\\ \\text{mm}^2', desc: 'Minimum area required is 625 mm².' }
      ]
    }
  },
  {
    id: 'stat_03_stress_strain_hooke',
    trackId: 'statics_materials',
    lessonNumber: 3,
    title: 'Stress-Strain Tensor, Hooke\'s Law & Poisson\'s Ratio',
    subtitle: 'Normal stress σ, shear stress τ, axial strain ε, Young\'s modulus E, and lateral contraction ν',
    spec: 'Aircraft wing spar aluminum 7075-T6 tension dogbone coupon material characterization',
    objective: 'Apply Hooke\'s law σ = E ε and lateral strain contraction ε_trans = -ν ε_axial to compute elastic deformations and shear modulus G = E / [2(1 + ν)].',
    simulation: {
      renderer: 'renderMohrsCircle',
      controls: [
        { id: 'sigma_x', label: 'Axial Stress σx', min: 20, max: 400, step: 20, default: 200, unit: 'MPa' },
        { id: 'sigma_y', label: 'Transverse Stress σy', min: -100, max: 100, step: 10, default: 0, unit: 'MPa' },
        { id: 'tau_xy', label: 'Shear Stress τxy', min: 0, max: 150, step: 10, default: 50, unit: 'MPa' }
      ]
    },
    theory: {
      law: 'Generalized Hooke\'s Law for Isotropic Linear Elastic Materials',
      equation: '\\sigma = E \\epsilon, \\quad \\tau = G \\gamma, \\quad \\nu = -\\frac{\\epsilon_{transverse}}{\\epsilon_{axial}}, \\quad G = \\frac{E}{2(1 + \\nu)}',
      explanation: 'Normal stress σ measures internal tensile/compressive force per unit area; normal strain ε measures non-dimensional fractional elongation ΔL/L0. Within the elastic limit, stress and strain are strictly proportional (Hooke\'s law, Robert Hooke 1678). Stretching an object longitudinally causes it to contract laterally, governed by Poisson\'s ratio ν (~0.30 for steel, ~0.33 for aluminum).',
      symbols: [
        { sym: 'E', name: 'Young\'s Modulus of Elasticity', unit: 'GPa (N/mm²)', desc: 'Material axial stiffness (Steel ≈ 200 GPa, Aluminum ≈ 70 GPa, Titanium ≈ 110 GPa)' },
        { sym: 'G', name: 'Shear Modulus (Modulus of Rigidity)', unit: 'GPa', desc: 'Material resistance to shearing deformation' },
        { sym: '\\nu', name: 'Poisson\'s Ratio', unit: 'Dimensionless (0.0 to 0.5)', desc: 'Ratio of transverse contraction strain to longitudinal extension strain' },
        { sym: '\\sigma_y', name: 'Yield Strength (0.2% Offset)', unit: 'MPa', desc: 'Stress threshold marking boundary between elastic and permanent plastic deformation' }
      ],
      deepDive: 'The 0.2% offset yield point is the engineering standard for defining yield strength in ductile metals that do not exhibit a sharp upper yield drop.'
    },
    problem: {
      scenario: 'A high-strength structural titanium alloy tie rod (Young\'s modulus E = 114.0 GPa, Poisson\'s ratio ν = 0.340) has an initial length L_0 = 1.50 m and a solid circular diameter d = 20.0 mm. It is loaded in axial tension with force P = 85.0 kN.',
      prompt: 'Calculate the total axial elongation ΔL of the tie rod in millimeters (mm).',
      answer: 3.56,
      tolerance: 0.05,
      unit: 'mm',
      derivation: [
        { step: '1. Compute cross-sectional area A of rod', math: 'A = \\frac{\\pi d^2}{4} = \\frac{\\pi (0.020\\ \\text{m})^2}{4} = 3.14159 \\times 10^{-4}\\ \\text{m}^2 = 314.16\\ \\text{mm}^2', desc: 'Circular cross-section.' },
        { step: '2. Compute axial normal stress σ = P / A', math: '\\sigma = \\frac{85,000\\ \\text{N}}{314.16\\ \\text{mm}^2} = 270.56\\ \\text{MPa}', desc: 'Tensile stress.' },
        { step: '3. Calculate axial elongation ΔL = (P · L_0) / (A · E)', math: '\\Delta L = \\frac{(85,000\\ \\text{N}) \\cdot (1.50\\ \\text{m})}{(3.14159 \\times 10^{-4}\\ \\text{m}^2) \\cdot (114.0 \\times 10^9\\ \\text{Pa})} = \\frac{127,500}{35,814,126} = 0.003560\\ \\text{m} = 3.56\\ \\text{mm}', desc: 'The rod stretches by 3.56 mm.' }
      ]
    }
  },
  {
    id: 'stat_04_shear_bending_sfd_bmd',
    trackId: 'statics_materials',
    lessonNumber: 4,
    title: 'Shear Force & Bending Moment Diagrams (SFD & BMD)',
    subtitle: 'Differential relations dV/dx = -w(x), dM/dx = V(x), inflection points, and moment peaks',
    spec: 'Highway overpass bridge girder critical bending moment and shear failure sizing',
    objective: 'Construct complete Shear Force Diagrams V(x) and Bending Moment Diagrams M(x), identifying the location and magnitude of peak bending moment M_max.',
    simulation: {
      renderer: 'renderShearMomentDiagram',
      controls: [
        { id: 'L', label: 'Span L', min: 4, max: 12, step: 1, default: 8.0, unit: 'm' },
        { id: 'P', label: 'Point Load P', min: 10, max: 80, step: 5, default: 50.0, unit: 'kN' },
        { id: 'a', label: 'Load Location a', min: 1, max: 7, step: 0.5, default: 3.0, unit: 'm' },
        { id: 'w', label: 'Uniform Load w', min: 0, max: 25, step: 1, default: 8.0, unit: 'kN/m' }
      ]
    },
    theory: {
      law: 'Differential Equations of Beam Equilibrium',
      equation: '\\frac{dV(x)}{dx} = -w(x), \\quad \\frac{dM(x)}{dx} = V(x) \\implies M(x) = M_0 + \\int V(x) dx',
      explanation: 'The internal structural response of a loaded beam is characterized by two functions: internal shear force V(x) and internal bending moment M(x). The slope of the shear diagram equals the negative distributed load (-w). Crucially, the slope of the bending moment diagram equals the local shear force (dM/dx = V). Consequently, maximum bending moment ALWAYS occurs where the shear force passes through zero.',
      symbols: [
        { sym: 'V(x)', name: 'Internal Shear Force', unit: 'kN', desc: 'Transverse internal shearing force across beam slice' },
        { sym: 'M(x)', name: 'Internal Bending Moment', unit: 'kN·m', desc: 'Internal couple resisting beam curvature' },
        { sym: 'w(x)', name: 'Distributed Load Intensity', unit: 'kN/m', desc: 'Transverse load applied per unit length' }
      ],
      deepDive: 'A concentrated point load P creates an instantaneous step discontinuity in the shear diagram of magnitude P, and a sharp slope change (cusp) in the bending moment diagram.'
    },
    problem: {
      scenario: 'A simply supported crane runway beam spans L = 10.0 m. It carries a uniformly distributed dead load w = 15.0 kN/m along its entire span. At midspan (x = 5.00 m), a heavy trolley wheel applies a concentrated point load P = 80.0 kN.',
      prompt: 'Calculate the maximum bending moment M_max in kilonewton-meters (kN·m) occurring at the center of the beam.',
      answer: 387.5,
      tolerance: 1.0,
      unit: 'kN·m',
      derivation: [
        { step: '1. Calculate symmetrical support reactions R_A = R_B', math: 'R_A = R_B = \\frac{P + w L}{2} = \\frac{80.0 + (15.0 \\cdot 10.0)}{2} = \\frac{80.0 + 150.0}{2} = 115.0\\ \\text{kN}', desc: 'Symmetric support reactions.' },
        { step: '2. Express bending moment at midspan x = 5.00 m', math: 'M(x = 5.0) = R_A \\cdot x - w \\cdot x \\cdot \\left(\\frac{x}{2}\\right)', desc: 'Cut section at x = 5.0 m just before point load.' },
        { step: '3. Calculate numerical terms', math: 'M_{max} = (115.0\\ \\text{kN} \\cdot 5.00\\ \\text{m}) - \\left(15.0\\ \\text{kN/m} \\cdot 5.00\\ \\text{m} \\cdot 2.50\\ \\text{m}\\right) = 575.0 - 187.5 = 387.5\\ \\text{kN}\\cdot\\text{m}', desc: 'Peak bending moment is 387.5 kNm.' }
      ]
    }
  },
  {
    id: 'stat_05_beam_flexure_stress',
    trackId: 'statics_materials',
    lessonNumber: 5,
    title: 'Euler-Bernoulli Beam Bending & Section Modulus',
    subtitle: 'Neutral axis, second moment of area (I), flexure formula σ = My/I, and section modulus S',
    spec: 'Structural wide-flange I-beam (W-shape) extreme fiber flexural stress verification',
    objective: 'Apply the Euler-Bernoulli flexure formula σ(y) = -My/I and parallel axis theorem to compute maximum tensile and compressive bending stresses.',
    simulation: {
      renderer: 'renderShearMomentDiagram',
      controls: [
        { id: 'L', label: 'Flange Width bf', min: 100, max: 300, step: 10, default: 200, unit: 'mm' },
        { id: 'P', label: 'Beam Depth d', min: 200, max: 600, step: 20, default: 400, unit: 'mm' },
        { id: 'a', label: 'Flange Thickness tf', min: 8, max: 30, step: 2, default: 16, unit: 'mm' },
        { id: 'w', label: 'Bending Moment M', min: 50, max: 500, step: 25, default: 200, unit: 'kNm' }
      ]
    },
    theory: {
      law: 'Euler-Bernoulli Beam Flexure Formula',
      equation: '\\sigma(y) = -\\frac{M y}{I}, \\quad \\sigma_{max} = \\frac{M}{S}, \\quad S = \\frac{I}{c}, \\quad I_{rect} = \\frac{b h^3}{12}',
      explanation: 'When a beam is subjected to a positive bending moment, its upper fibers compress (negative stress) while lower fibers stretch in tension (positive stress). Between them lies the neutral axis where longitudinal strain and normal stress are identically zero. Second moment of area I measures the geometric resistance to bending; placing material far from the neutral axis (as in the flanges of an I-beam) maximizes stiffness for minimum weight.',
      symbols: [
        { sym: '\\sigma(y)', name: 'Flexural Normal Stress', unit: 'MPa (N/mm²)', desc: 'Stress at distance y from the neutral axis' },
        { sym: 'y', name: 'Distance from Neutral Axis', unit: 'mm / m', desc: 'Coordinate measured perpendicular to neutral surface' },
        { sym: 'I', name: 'Second Moment of Area', unit: 'mm⁴ / m⁴', desc: 'Geometric area moment: I = ∫ y² dA' },
        { sym: 'S', name: 'Elastic Section Modulus', unit: 'mm³ / cm³', desc: 'Ratio S = I / c, where c is distance to extreme fiber' }
      ],
      deepDive: 'Parallel axis theorem: I = I_centroid + A d². When calculating the total moment of inertia of an I-beam, the flanges contribute over 85% of total bending resistance.'
    },
    problem: {
      scenario: 'A rectangular timber floor joist has width b = 100.0 mm and depth h = 250.0 mm. It is subjected to a maximum bending moment of M = 18.0 kN·m (18.0 × 10⁶ N·mm).',
      prompt: 'Calculate the maximum extreme fiber bending stress σ_max in Megapascals (MPa).',
      answer: 17.28,
      tolerance: 0.1,
      unit: 'MPa',
      derivation: [
        { step: '1. Calculate second moment of area I for rectangular cross-section', math: 'I = \\frac{b h^3}{12} = \\frac{100.0\\ \\text{mm} \\cdot (250.0\\ \\text{mm})^3}{12} = \\frac{100.0 \\cdot 15,625,000}{12} = 130,208,333\\ \\text{mm}^4', desc: 'Moment of inertia.' },
        { step: '2. Determine distance to extreme fiber c = h / 2', math: 'c = \\frac{250.0\\ \\text{mm}}{2} = 125.0\\ \\text{mm}', desc: 'Outer fiber distance.' },
        { step: '3. Calculate section modulus S = I / c = b h² / 6', math: 'S = \\frac{100.0 \\cdot (250.0)^2}{6} = \\frac{6,250,000}{6} = 1,041,667\\ \\text{mm}^3', desc: 'Elastic section modulus.' },
        { step: '4. Compute maximum bending stress σ_max = M / S', math: '\\sigma_{max} = \\frac{18.0 \\times 10^6\\ \\text{N}\\cdot\\text{mm}}{1,041,667\\ \\text{mm}^3} = 17.28\\ \\text{MPa}', desc: 'Maximum stress at top/bottom surface is 17.28 MPa.' }
      ]
    }
  },
  {
    id: 'stat_06_torsion_circular_shafts',
    trackId: 'statics_materials',
    lessonNumber: 6,
    title: 'Torsion of Circular Shafts & Polar Moment J',
    subtitle: 'Radial shear stress distribution, polar moment of inertia J, and angle of twist θ',
    spec: 'Automotive vehicle steel driveshaft torque transmission and torsional fatigue limits',
    objective: 'Apply the circular shaft torsion formula τ(r) = Tr/J and calculate angle of twist θ = TL/(GJ) for solid and hollow rotating shafts.',
    simulation: {
      renderer: 'renderMohrsCircle',
      controls: [
        { id: 'sigma_x', label: 'Shaft Outer Dia D', min: 30, max: 120, step: 5, default: 60, unit: 'mm' },
        { id: 'sigma_y', label: 'Shaft Length L', min: 0.5, max: 3.0, step: 0.25, default: 1.5, unit: 'm' },
        { id: 'tau_xy', label: 'Applied Torque T', min: 500, max: 5000, step: 250, default: 2000, unit: 'Nm' }
      ]
    },
    theory: {
      law: 'Coulomb Elastic Torsion Formula for Circular Shafts',
      equation: '\\tau(r) = \\frac{T r}{J}, \\quad \\tau_{max} = \\frac{T R_{outer}}{J}, \\quad \\theta = \\frac{T L}{G J}, \\quad J_{solid} = \\frac{\\pi d^4}{32}',
      explanation: 'Applying torque T to a circular shaft creates shear stresses τ directed tangentially across the cross-section. The shear stress varies linearly from zero at the central axis to absolute maximum at the outer surface (r = R). Because material near the center carries minimal stress, hollow shafts (tubes) provide massive weight savings for driveshafts.',
      symbols: [
        { sym: '\\tau(r)', name: 'Torsional Shear Stress', unit: 'MPa', desc: 'Internal shear stress at radial distance r from shaft axis' },
        { sym: 'T', name: 'Applied Torsional Torque', unit: 'N·m', desc: 'Twisting moment applied about shaft longitudinal axis' },
        { sym: 'J', name: 'Polar Moment of Inertia', unit: 'mm⁴ / m⁴', desc: 'Geometric resistance to torsional twist: J = ∫ r² dA' },
        { sym: '\\theta', name: 'Total Angle of Twist', unit: 'rad / deg', desc: 'Rotational deflection between shaft ends' }
      ],
      deepDive: 'For a hollow shaft with outer diameter D and inner diameter d: J = π (D⁴ - d⁴) / 32.'
    },
    problem: {
      scenario: 'A solid circular steel transmission shaft (shear modulus G = 78.0 GPa = 78,000 MPa) has diameter d = 50.0 mm and length L = 1.80 m. It transmits torque T = 1500.0 N·m (1.50 × 10⁶ N·mm).',
      prompt: 'Calculate the maximum torsional shear stress τ_max in Megapascals (MPa) occurring at the outer surface of the shaft.',
      answer: 61.12,
      tolerance: 0.5,
      unit: 'MPa',
      derivation: [
        { step: '1. Compute polar moment of inertia J for solid cylinder', math: 'J = \\frac{\\pi d^4}{32} = \\frac{\\pi (50.0\\ \\text{mm})^4}{32} = \\frac{\\pi \\cdot 6,250,000}{32} = 613,592\\ \\text{mm}^4', desc: 'Polar moment of inertia.' },
        { step: '2. Identify outer radius r_max = d / 2', math: 'r_{max} = \\frac{50.0\\ \\text{mm}}{2} = 25.0\\ \\text{mm}', desc: 'Maximum radius.' },
        { step: '3. Apply torsion formula τ_max = (T · r_max) / J', math: '\\tau_{max} = \\frac{(1.50 \\times 10^6\\ \\text{N}\\cdot\\text{mm}) \\cdot 25.0\\ \\text{mm}}{613,592\\ \\text{mm}^4} = \\frac{37,500,000}{613,592} = 61.115\\ \\text{MPa} \\approx 61.12\\ \\text{MPa}', desc: 'Maximum shear stress is 61.12 MPa.' }
      ]
    }
  },
  {
    id: 'stat_07_mohrs_circle_plane_stress',
    trackId: 'statics_materials',
    lessonNumber: 7,
    title: 'Mohr\'s Circle for 2D Plane Stress Transformation',
    subtitle: 'Coordinate rotation, principal normal stresses σ1 and σ2, and maximum shear stress τ_max',
    spec: 'Pressure vessel cylindrical wall biaxial hoop and longitudinal stress transformation',
    objective: 'Construct Mohr\'s circle to calculate principal normal stresses σ1, σ2, principal orientation angle θ_p, and maximum in-plane shear stress τ_max.',
    simulation: {
      renderer: 'renderMohrsCircle',
      controls: [
        { id: 'sigma_x', label: 'Stress σx (MPa)', min: -150, max: 200, step: 10, default: 80, unit: 'MPa' },
        { id: 'sigma_y', label: 'Stress σy (MPa)', min: -150, max: 200, step: 10, default: -40, unit: 'MPa' },
        { id: 'tau_xy', label: 'Shear τxy (MPa)', min: 0, max: 120, step: 5, default: 45, unit: 'MPa' },
        { id: 'theta', label: 'Element Rotation θ', min: 0, max: 90, step: 5, default: 0, unit: 'deg' }
      ]
    },
    theory: {
      law: 'Stress Transformation Equations & Mohr\'s Circle Representation',
      equation: '\\sigma_{1,2} = \\frac{\\sigma_x + \\sigma_y}{2} \\pm \\sqrt{\\left(\\frac{\\sigma_x - \\sigma_y}{2}\\right)^2 + \\tau_{xy}^2}, \\quad \\tau_{max} = R, \\quad \\tan(2\\theta_p) = \\frac{2\\tau_{xy}}{\\sigma_x - \\sigma_y}',
      explanation: 'Stress is a second-order rank-2 tensor. The stress components (σx, σy, τxy) measured relative to Cartesian axes change when the coordinate system is rotated by angle θ. Otto Mohr (1882) showed that the coordinate transformation equations map mathematically to the equation of a circle in the (σ, τ) plane. The principal stresses σ1 and σ2 represent the extreme normal stresses on planes where shear stress is identically zero.',
      symbols: [
        { sym: '\\sigma_{avg}', name: 'Center of Mohr\'s Circle', unit: 'MPa', desc: 'Average normal stress: σ_avg = (σx + σy) / 2' },
        { sym: 'R', name: 'Radius of Mohr\'s Circle', unit: 'MPa', desc: 'Radius R = √[((σx - σy)/2)² + τxy²]' },
        { sym: '\\sigma_1, \\sigma_2', name: 'Principal Stresses', unit: 'MPa', desc: 'Maximum and minimum normal stresses' },
        { sym: '\\tau_{max}', name: 'Maximum In-Plane Shear Stress', unit: 'MPa', desc: 'Equal to radius R of Mohr\'s circle' }
      ],
      deepDive: 'Failure theories: Tresca criterion predicts ductile yield when 2 τ_max ≥ σ_yield. Von Mises criterion uses octahedral shear stress: σ_vm = √[σ1² - σ1 σ2 + σ2²] ≥ σ_yield.'
    },
    problem: {
      scenario: 'A state of 2D plane stress at a critical point on an airplane landing gear strut is measured as: σ_x = +90.0 MPa (tension), σ_y = -30.0 MPa (compression), and shear stress τ_xy = +45.0 MPa.',
      prompt: 'Calculate the maximum principal normal stress σ_1 in Megapascals (MPa).',
      answer: 105.0,
      tolerance: 0.5,
      unit: 'MPa',
      derivation: [
        { step: '1. Compute center of Mohr\'s circle σ_avg', math: '\\sigma_{avg} = \\frac{\\sigma_x + \\sigma_y}{2} = \\frac{90.0 + (-30.0)}{2} = \\frac{60.0}{2} = 30.0\\ \\text{MPa}', desc: 'Circle center coordinate.' },
        { step: '2. Compute radius R of Mohr\'s circle', math: 'R = \\sqrt{\\left(\\frac{\\sigma_x - \\sigma_y}{2}\\right)^2 + \\tau_{xy}^2} = \\sqrt{\\left(\\frac{90.0 - (-30.0)}{2}\\right)^2 + (45.0)^2} = \\sqrt{60.0^2 + 45.0^2} = \\sqrt{3600 + 2025} = \\sqrt{5625} = 75.0\\ \\text{MPa}', desc: 'Radius calculation.' },
        { step: '3. Calculate maximum principal stress σ_1 = σ_avg + R', math: '\\sigma_1 = 30.0 + 75.0 = 105.0\\ \\text{MPa}', desc: 'Maximum principal normal stress is 105.0 MPa.' }
      ]
    }
  },
  {
    id: 'stat_08_project_gantry_sizing',
    trackId: 'statics_materials',
    lessonNumber: 8,
    title: 'Project: Overhead Crane Gantry Structural Sizing',
    subtitle: 'Integrated structural analysis: beam flexure, shear stress, and Euler column buckling check',
    spec: 'Industrial 10-metric-ton overhead gantry bridge beam and support column sizing',
    objective: 'Synthesize static reactions, peak bending moments, section moduli S, and Euler buckling loads P_cr to verify Factor of Safety (FS ≥ 2.0).',
    simulation: {
      renderer: 'renderShearMomentDiagram',
      controls: [
        { id: 'L', label: 'Gantry Span L (m)', min: 6, max: 16, step: 1, default: 10, unit: 'm' },
        { id: 'P', label: 'Hoist Load P (kN)', min: 20, max: 150, step: 10, default: 98, unit: 'kN' },
        { id: 'a', label: 'Hoist Position x', min: 1, max: 9, step: 0.5, default: 5, unit: 'm' },
        { id: 'w', label: 'Beam Self-Weight w', min: 0.5, max: 3.0, step: 0.25, default: 1.2, unit: 'kN/m' }
      ]
    },
    theory: {
      law: 'Combined Flexure & Euler Column Buckling Safety Laws',
      equation: 'FS_{bending} = \\frac{\\sigma_{yield}}{\\sigma_{max}} = \\frac{\\sigma_{yield}}{M_{max} / S}, \\quad P_{cr} = \\frac{\\pi^2 E I}{(K L)^2}, \\quad FS_{buckling} = \\frac{P_{cr}}{P_{axial}}',
      explanation: 'A complete structural design must verify multiple failure modes simultaneously. The bridge girder must be checked for maximum tensile/compressive bending stress (σ_max ≤ σ_allow) and vertical deflection limit (typically L / 600 to prevent crane rail binding). The vertical support columns must be checked for Euler buckling instability under axial compression.',
      symbols: [
        { sym: 'FS', name: 'Factor of Safety', unit: 'Dimensionless (≥ 1.0)', desc: 'Ratio of structural failure capacity to design working load' },
        { sym: 'P_{cr}', name: 'Euler Critical Buckling Load', unit: 'kN', desc: 'Axial load initiating geometric buckling instability' },
        { sym: 'K', name: 'Column Effective Length Factor', unit: 'Dimensionless', desc: 'End constraint factor (Pinned-Pinned = 1.0, Fixed-Free = 2.0, Fixed-Pinned = 0.7)' }
      ],
      deepDive: 'Design codes (AISC 360) specify minimum safety factors of 1.67 against yielding and 2.0 against column instability under combined dead and live loads.'
    },
    problem: {
      scenario: 'A gantry support column of length L = 6.00 m is fabricated from a structural steel hollow section with moment of inertia I = 8.50 × 10⁶ mm⁴ (8.50 × 10⁻⁶ m⁴) and Young\'s modulus E = 200.0 GPa (200.0 × 10⁹ Pa). The column has pinned-pinned boundary conditions (K = 1.00). It supports a maximum axial compressive service load P_service = 180.0 kN.',
      prompt: 'Calculate the Euler critical buckling load P_cr in kilonewtons (kN).',
      answer: 466.0,
      tolerance: 4.0,
      unit: 'kN',
      derivation: [
        { step: '1. State Euler buckling equation for K = 1.0', math: 'P_{cr} = \\frac{\\pi^2 E I}{(K L)^2} = \\frac{\\pi^2 E I}{L^2}', desc: 'Euler column formula.' },
        { step: '2. Substitute given parameters', math: 'P_{cr} = \\frac{\\pi^2 \\cdot (200.0 \\times 10^9\\ \\text{Pa}) \\cdot (8.50 \\times 10^{-6}\\ \\text{m}^4)}{(6.00\\ \\text{m})^2} = \\frac{\\pi^2 \\cdot 1.70 \\times 10^6}{36.0}', desc: 'Numerical evaluation.' },
        { step: '3. Compute critical load', math: 'P_{cr} = \\frac{16,778,300}{36.0} = 466,064\\ \\text{N} = 466.06\\ \\text{kN} \\approx 466.0\\ \\text{kN}', desc: 'Critical load is 466.0 kN (Factor of Safety = 466.0 / 180.0 = 2.59, exceeding FS ≥ 2.0 requirement).' }
      ]
    }
  }
];
