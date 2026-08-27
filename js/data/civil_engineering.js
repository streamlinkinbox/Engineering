/**
 * Track 9: Civil Engineering: Soil Mechanics, Structural Steel & Concrete
 * 8 Lessons covering soil phase diagrams, Mohr-Coulomb shear, Rankine retaining walls, steel plastic moment & reinforced concrete Whitney blocks.
 */

const LESSONS_CIVIL_ENGINEERING = [
  {
    id: 'civ_01_soil_phase_diagram',
    trackId: 'civil_engineering',
    lessonNumber: 1,
    title: 'Soil Phase Relationships: Void Ratio, Porosity & Moisture',
    subtitle: 'Three-phase diagram (air, water, solids), unit weights, and degree of saturation',
    spec: 'Highway embankment soil compaction and moisture content quality assurance',
    objective: 'Apply the volumetric and gravimetric soil phase relations to compute void ratio e, porosity n, moisture content w, and dry unit weight γ_d.',
    simulation: {
      renderer: 'renderConcreteWhitneyBeam',
      controls: [
        { id: 'b', label: 'Void Ratio e', min: 0.3, max: 1.5, step: 0.05, default: 0.65, unit: 'ratio' },
        { id: 'h', label: 'Specific Gravity Gs', min: 2.5, max: 2.8, step: 0.05, default: 2.65, unit: 'Gs' },
        { id: 'd', label: 'Moisture Content w', min: 5, max: 40, step: 1, default: 15, unit: '%' },
        { id: 'fc', label: 'Degree of Saturation', min: 20, max: 100, step: 5, default: 60, unit: '%' }
      ]
    },
    theory: {
      law: 'Fundamental Phase Relations of Soil Mechanics',
      equation: 'e = \\frac{V_v}{V_s}, \\quad n = \\frac{V_v}{V} = \\frac{e}{1 + e}, \\quad w = \\frac{M_w}{M_s}, \\quad S_r = \\frac{V_w}{V_v} = \\frac{w G_s}{e}, \\quad \\gamma_d = \\frac{G_s \\gamma_w}{1 + e}',
      explanation: 'Soil is a three-phase particulate system comprising mineral solid grains, pore water, and pore air. Engineering properties (compressibility, shear strength, permeability) are governed strictly by the relative proportions of voids to solids. Compaction engineering increases dry unit weight γ_d by rolling out air voids at the Optimum Moisture Content (OMC).',
      symbols: [
        { sym: 'e', name: 'Void Ratio', unit: 'Dimensionless', desc: 'Ratio of void volume (air + water) to volume of solid mineral skeleton' },
        { sym: 'n', name: 'Porosity', unit: 'Dimensionless (or %)', desc: 'Ratio of void volume to total bulk soil volume' },
        { sym: 'w', name: 'Moisture Content', unit: '%', desc: 'Gravimetric ratio of pore water mass to dry solid mass' },
        { sym: 'G_s', name: 'Specific Gravity of Soil Solids', unit: 'Dimensionless', desc: 'Ratio of solid grain density to water density (~2.65 for quartz sand)' }
      ],
      deepDive: 'At 100% saturation (S_r = 1.0), all pore voids are completely filled with water (V_v = V_w), and the relation e = w · G_s holds strictly.'
    },
    problem: {
      scenario: 'A geotechnical field sample from a foundation excavation has a void ratio e = 0.600 and a specific gravity of soil solids G_s = 2.70. (Unit weight of water γ_w = 9.81 kN/m³).',
      prompt: 'Calculate the dry unit weight γ_d of the soil in kilonewtons per cubic meter (kN/m³).',
      answer: 16.55,
      tolerance: 0.1,
      unit: 'kN/m³',
      derivation: [
        { step: '1. State formula for dry unit weight in terms of G_s and e', math: '\\gamma_d = \\frac{G_s \\cdot \\gamma_w}{1 + e}', desc: 'Standard geotechnical unit weight relation.' },
        { step: '2. Substitute given parameters', math: '\\gamma_d = \\frac{2.70 \\cdot 9.81\\ \\text{kN/m}^3}{1 + 0.600} = \\frac{26.487}{1.600}', desc: 'Numerical division.' },
        { step: '3. Calculate dry unit weight', math: '\\gamma_d = 16.554\\ \\text{kN/m}^3 \\approx 16.55\\ \\text{kN/m}^3', desc: 'Dry unit weight is 16.55 kN/m³.' }
      ]
    }
  },
  {
    id: 'civ_02_mohr_coulomb_soil',
    trackId: 'civil_engineering',
    lessonNumber: 2,
    title: 'Soil Shear Strength: Mohr-Coulomb Criterion',
    subtitle: 'Effective stress principle σ\' = σ - u, cohesion c\', and internal friction angle φ\'',
    spec: 'Slope stability analysis and shallow foundation ultimate bearing capacity calculation',
    objective: 'Apply the Terzaghi effective stress principle and Mohr-Coulomb failure criterion τ_f = c\' + σ\' tan φ\' to compute drained shear strength.',
    simulation: {
      renderer: 'renderMohrsCircle',
      controls: [
        { id: 'sigma_x', label: 'Effective Stress σ\'', min: 20, max: 300, step: 20, default: 120, unit: 'kPa' },
        { id: 'sigma_y', label: 'Effective Cohesion c\'', min: 0, max: 50, step: 5, default: 15, unit: 'kPa' },
        { id: 'tau_xy', label: 'Friction Angle φ\'', min: 15, max: 45, step: 2, default: 30, unit: 'deg' }
      ]
    },
    theory: {
      law: 'Terzaghi Effective Stress Principle & Mohr-Coulomb Shear Failure Criterion',
      equation: '\\sigma\' = \\sigma - u, \\quad \\tau_f = c\' + \\sigma\' \\tan\\phi\', \\quad \\sigma_1\' = \\sigma_3\' \\tan^2\\left(45^\\circ + \\frac{\\phi\'}{2}\\right) + 2 c\' \\tan\\left(45^\\circ + \\frac{\\phi\'}{2}\\right)',
      explanation: 'Soil strength is derived from inter-particle friction and particle interlocking. Karl Terzaghi proved that water cannot sustain shear; therefore, all shear resistance is governed by effective stress σ\' = σ - u, which represents the compressive contact force carried through solid mineral grain contacts. When pore water pressure u increases (e.g. heavy rainfall), effective stress collapses toward zero, triggering catastrophic landslide slope failure.',
      symbols: [
        { sym: '\\tau_f', name: 'Shear Strength at Failure', unit: 'kPa', desc: 'Maximum shear stress soil can sustain before plastic sliding failure' },
        { sym: 'c\'', name: 'Effective Cohesion Intercept', unit: 'kPa', desc: 'Apparent cementation bonding between fine clay particles' },
        { sym: '\\phi\'', name: 'Effective Angle of Internal Friction', unit: 'deg', desc: 'Shearing friction angle (~30° for loose sand, ~38° for dense sand)' },
        { sym: 'u', name: 'Pore Water Pressure', unit: 'kPa', desc: 'Hydrostatic pressure of water in soil pores' }
      ],
      deepDive: 'Liquefaction: During earthquakes, cyclic shearing of saturated loose sands causes pore pressure u to equal total stress σ, reducing effective stress σ\' to zero so soil abruptly behaves as a dense liquid.'
    },
    problem: {
      scenario: 'A direct shear test on a silty sand specimen measures effective cohesion c\' = 12.0 kPa and effective angle of internal friction φ\' = 32.0°. In the field, the total normal overburden stress is σ = 150.0 kPa, and the piezometer measures pore water pressure u = 45.0 kPa.',
      prompt: 'Calculate the available drained shear strength τ_f of the soil in kilopascals (kPa).',
      answer: 77.6,
      tolerance: 0.5,
      unit: 'kPa',
      derivation: [
        { step: '1. Compute effective normal stress σ\' = σ - u', math: '\\sigma\' = 150.0\\ \\text{kPa} - 45.0\\ \\text{kPa} = 105.0\\ \\text{kPa}', desc: 'Terzaghi effective stress.' },
        { step: '2. Evaluate tan(φ\') for φ\' = 32.0°', math: '\\tan(32.0^\\circ) = 0.62487', desc: 'Coefficient of internal friction.' },
        { step: '3. Apply Mohr-Coulomb failure criterion τ_f = c\' + σ\' tan(φ\')', math: '\\tau_f = 12.0\\ \\text{kPa} + (105.0\\ \\text{kPa} \\cdot 0.62487) = 12.0 + 65.61 = 77.61\\ \\text{kPa} \\approx 77.6\\ \\text{kPa}', desc: 'Available shear strength is 77.6 kPa.' }
      ]
    }
  },
  {
    id: 'civ_03_retaining_wall_rankine',
    trackId: 'civil_engineering',
    lessonNumber: 3,
    title: 'Lateral Earth Pressure on Retaining Walls: Rankine Theory',
    subtitle: 'Active pressure coefficient Ka, passive pressure Kp, and overturning stability',
    spec: 'Cantilever reinforced concrete highway retaining wall lateral thrust sizing',
    objective: 'Apply Rankine\'s active earth pressure theory to calculate lateral thrust force P_a and check retaining wall sliding and overturning factors of safety.',
    simulation: {
      renderer: 'renderConcreteWhitneyBeam',
      controls: [
        { id: 'b', label: 'Wall Height H', min: 3, max: 10, step: 0.5, default: 5, unit: 'm' },
        { id: 'h', label: 'Soil Friction Angle φ', min: 25, max: 40, step: 1, default: 32, unit: 'deg' },
        { id: 'd', label: 'Soil Unit Weight γ', min: 16, max: 22, step: 0.5, default: 18, unit: 'kN/m³' },
        { id: 'fc', label: 'Base Width B', min: 2, max: 6, step: 0.25, default: 3.5, unit: 'm' }
      ]
    },
    theory: {
      law: 'Rankine Lateral Earth Pressure Theory',
      equation: 'K_a = \\frac{1 - \\sin\\phi\'}{1 + \\sin\\phi\'} = \\tan^2\\left(45^\\circ - \\frac{\\phi\'}{2}\\right), \\quad p_a(z) = K_a \\gamma z, \\quad P_a = \\frac{1}{2} K_a \\gamma H^2, \\quad y_{thrust} = \\frac{H}{3}',
      explanation: 'When a retaining wall yields slightly away from the retained backfill soil (active state), the soil expands horizontally, relieving lateral pressure until shear failure wedges form at angle 45° + φ\'/2. Rankine active earth pressure increases linearly with depth z, creating a triangular pressure distribution whose resultant thrust P_a acts at height H/3 above the base.',
      symbols: [
        { sym: 'K_a', name: 'Active Lateral Earth Pressure Coefficient', unit: 'Dimensionless (< 1.0)', desc: 'Ratio of horizontal effective stress to vertical effective stress in active state' },
        { sym: 'K_p', name: 'Passive Earth Pressure Coefficient', unit: 'Dimensionless (> 1.0)', desc: 'K_p = 1 / K_a (when wall is pushed into soil)' },
        { sym: 'P_a', name: 'Total Active Lateral Thrust Force', unit: 'kN per meter span', desc: 'Resultant overturning horizontal load: P_a = ½ K_a γ H²' },
        { sym: 'H', name: 'Retained Wall Height', unit: 'm', desc: 'Vertical height of retained backfill' }
      ],
      deepDive: 'Overturning factor of safety: FS_overturning = ∑ M_resisting / ∑ M_overturning must exceed 2.0. Sliding factor of safety: FS_sliding = μ R_vertical / P_a must exceed 1.5.'
    },
    problem: {
      scenario: 'A vertical cantilever retaining wall of height H = 6.00 m supports a cohesionless sand backfill (unit weight γ = 19.0 kN/m³, effective friction angle φ\' = 30.0°). The backfill surface is horizontal.',
      prompt: 'Calculate the total active lateral earth thrust force P_a in kilonewtons per meter of wall length (kN/m).',
      answer: 114.0,
      tolerance: 1.0,
      unit: 'kN/m',
      derivation: [
        { step: '1. Calculate Rankine active earth pressure coefficient K_a for φ\' = 30.0°', math: 'K_a = \\frac{1 - \\sin(30^\\circ)}{1 + \\sin(30^\\circ)} = \\frac{1 - 0.500}{1 + 0.500} = \\frac{0.500}{1.500} = \\frac{1}{3} = 0.3333', desc: 'Active coefficient.' },
        { step: '2. Express formula for total triangular lateral thrust P_a', math: 'P_a = \\frac{1}{2} K_a \\gamma H^2', desc: 'Resultant thrust equation.' },
        { step: '3. Substitute values and compute P_a', math: 'P_a = \\frac{1}{2} \\cdot \\left(\\frac{1}{3}\\right) \\cdot (19.0\\ \\text{kN/m}^3) \\cdot (6.00\\ \\text{m})^2 = \\frac{1}{6} \\cdot 19.0 \\cdot 36.0 = 19.0 \\cdot 6.0 = 114.0\\ \\text{kN/m}', desc: 'Total lateral thrust is 114.0 kN per linear meter of wall (acting at height H/3 = 2.0 m above base).' }
      ]
    }
  },
  {
    id: 'civ_04_steel_plastic_moment',
    trackId: 'civil_engineering',
    lessonNumber: 4,
    title: 'Structural Steel Design: Yielding & Plastic Moment (Mp)',
    subtitle: 'Elastic section modulus S vs plastic modulus Z, shape factor, and plastic hinge formation',
    spec: 'High-rise structural steel moment-resisting frame beam plastic capacity sizing',
    objective: 'Calculate the plastic section modulus Z, compute plastic moment capacity M_p = F_y Z, and evaluate the section shape factor ξ = Z / S.',
    simulation: {
      renderer: 'renderShearMomentDiagram',
      controls: [
        { id: 'L', label: 'Yield Strength Fy', min: 250, max: 450, step: 25, default: 355, unit: 'MPa' },
        { id: 'P', label: 'Flange Width bf', min: 150, max: 300, step: 10, default: 200, unit: 'mm' },
        { id: 'a', label: 'Beam Depth d', min: 250, max: 600, step: 25, default: 450, unit: 'mm' },
        { id: 'w', label: 'Flange Thickness tf', min: 10, max: 25, step: 1, default: 15, unit: 'mm' }
      ]
    },
    theory: {
      law: 'AISC Plastic Moment Capacity & Shape Factor',
      equation: 'M_y = F_y S, \\quad M_p = F_y Z = F_y \\left(\\frac{A}{2} \\cdot y_{arm}\\right), \\quad \\xi = \\frac{Z}{S} = \\frac{M_p}{M_y}',
      explanation: 'In structural steel engineering (AISC 360), ductile steel does not fail when extreme fibers reach yield stress (first yield moment M_y). As bending moment increases, yielding spreads inward through the cross-section until the entire section yields in tension below the plastic neutral axis and in compression above it. This forms a "plastic hinge" capable of sustaining large rotation at constant plastic moment capacity M_p.',
      symbols: [
        { sym: 'M_p', name: 'Plastic Moment Capacity', unit: 'kN·m', desc: 'Ultimate bending resistance of fully yielded cross-section' },
        { sym: 'Z', name: 'Plastic Section Modulus', unit: 'cm³ / mm³', desc: 'First moment of area of cross-section above and below plastic neutral axis' },
        { sym: 'S', name: 'Elastic Section Modulus', unit: 'cm³ / mm³', desc: 'Section modulus for first yield: S = I / c' },
        { sym: '\\xi', name: 'Shape Factor', unit: 'Dimensionless', desc: 'Reserve plastic strength ratio: ξ = 1.5 for rectangle, ~1.12 to 1.18 for standard I-beams' }
      ],
      deepDive: 'Compact section criteria: To reach full plastic moment M_p without premature local buckling, flange width-to-thickness ratio (b_f / 2 t_f) must satisfy AISC compactness limits.'
    },
    problem: {
      scenario: 'A structural steel wide-flange I-beam (A992 steel, yield strength F_y = 345.0 MPa) has an elastic section modulus S = 1850.0 cm³ (1.850 × 10⁶ mm³) and a plastic section modulus Z = 2100.0 cm³ (2.100 × 10⁶ mm³).',
      prompt: 'Calculate the nominal plastic moment capacity M_p in kilonewton-meters (kN·m).',
      answer: 724.5,
      tolerance: 1.0,
      unit: 'kN·m',
      derivation: [
        { step: '1. State plastic moment formula M_p = F_y · Z', math: 'M_p = F_y \\cdot Z', desc: 'Plastic moment capacity.' },
        { step: '2. Substitute yield strength F_y and plastic modulus Z', math: 'M_p = (345.0\\ \\text{N/mm}^2) \\cdot (2.100 \\times 10^6\\ \\text{mm}^3) = 724,500,000\\ \\text{N}\\cdot\\text{mm}', desc: 'Dimensional multiplication.' },
        { step: '3. Convert to kilonewton-meters (kN·m)', math: 'M_p = \\frac{724,500,000}{10^6} = 724.5\\ \\text{kN}\\cdot\\text{m}', desc: 'Plastic moment capacity is 724.5 kNm.' }
      ]
    }
  },
  {
    id: 'civ_05_concrete_whitney_beam',
    trackId: 'civil_engineering',
    lessonNumber: 5,
    title: 'Reinforced Concrete: Singly Reinforced Beams & Whitney Block',
    subtitle: 'Concrete crushing strain ε_c = 0.003, equivalent rectangular stress block, and nominal moment Mn',
    spec: 'Commercial building floor girder flexural rebar reinforcement design',
    objective: 'Apply the ACI 318 equivalent rectangular Whitney stress block to calculate neutral axis depth c, Whitney depth a, and nominal moment capacity M_n.',
    simulation: {
      renderer: 'renderConcreteWhitneyBeam',
      controls: [
        { id: 'b', label: 'Beam Width b', min: 200, max: 500, step: 25, default: 300, unit: 'mm' },
        { id: 'h', label: 'Total Depth h', min: 350, max: 800, step: 25, default: 500, unit: 'mm' },
        { id: 'd', label: 'Effective Depth d', min: 300, max: 750, step: 25, default: 440, unit: 'mm' },
        { id: 'fc', label: 'Concrete f\'c', min: 20, max: 60, step: 5, default: 30, unit: 'MPa' },
        { id: 'fy', label: 'Steel Rebar fy', min: 300, max: 500, step: 20, default: 420, unit: 'MPa' },
        { id: 'As', label: 'Steel Area As', min: 500, max: 3000, step: 100, default: 1200, unit: 'mm²' }
      ]
    },
    theory: {
      law: 'ACI 318 Equivalent Rectangular Whitney Stress Block',
      equation: 'C = 0.85 f\'_c a b, \\quad T = A_s f_y, \\quad a = \\frac{A_s f_y}{0.85 f\'_c b}, \\quad M_n = A_s f_y \\left(d - \\frac{a}{2}\\right), \\quad c = \\frac{a}{\\beta_1}',
      explanation: 'Plain concrete is brittle and weak in tension (tensile strength ~10% of compressive strength). Longitudinal steel rebar placed in the tension zone carries all tensile forces after cracking. Charles Whitney (1937) replaced the parabolic concrete compressive stress curve with an equivalent uniform stress block of intensity 0.85 f\'_c and depth a = β1 c, providing an exact closed-form algebraic design method.',
      symbols: [
        { sym: 'f\'_c', name: 'Concrete Compressive Strength', unit: 'MPa', desc: 'Standard 28-day cylinder compressive strength (typically 25 to 50 MPa)' },
        { sym: 'f_y', name: 'Rebar Steel Yield Strength', unit: 'MPa', desc: 'Yield stress of longitudinal reinforcing bars (Grade 60 = 420 MPa)' },
        { sym: 'A_s', name: 'Tensile Reinforcement Area', unit: 'mm²', desc: 'Total cross-sectional area of steel rebar bars in tension' },
        { sym: 'a', name: 'Whitney Stress Block Depth', unit: 'mm', desc: 'Depth of equivalent uniform compression zone' },
        { sym: 'd', name: 'Effective Beam Depth', unit: 'mm', desc: 'Distance from extreme compression fiber to centroid of tension rebar' }
      ],
      deepDive: 'Under-reinforced ductile design: To guarantee warning cracks before catastrophic collapse, ACI code limits rebar ratio ρ = As/(bd) so steel yields (ε_t ≥ 0.005) long before concrete crushes.'
    },
    problem: {
      scenario: 'A singly reinforced concrete beam has width b = 350.0 mm and effective depth d = 520.0 mm. Material strengths are concrete f\'_c = 28.0 MPa and reinforcing steel f_y = 420.0 MPa. The tension reinforcement consists of 4 No. 25 rebar bars providing total area A_s = 2000.0 mm².',
      prompt: 'Calculate the nominal flexural moment capacity M_n of the beam in kilonewton-meters (kN·m).',
      answer: 394.4,
      tolerance: 1.5,
      unit: 'kN·m',
      derivation: [
        { step: '1. Equate compressive force C and tensile force T to find Whitney depth a', math: 'a = \\frac{A_s \\cdot f_y}{0.85 \\cdot f\'_c \\cdot b} = \\frac{(2000.0\\ \\text{mm}^2) \\cdot (420.0\\ \\text{MPa})}{0.85 \\cdot (28.0\\ \\text{MPa}) \\cdot (350.0\\ \\text{mm})} = \\frac{840,000}{8330} = 100.84\\ \\text{mm}', desc: 'Depth of compressive stress block.' },
        { step: '2. Determine internal moment lever arm (d - a/2)', math: 'd - \\frac{a}{2} = 520.0\\ \\text{mm} - \\frac{100.84\\ \\text{mm}}{2} = 520.0 - 50.42 = 469.58\\ \\text{mm}', desc: 'Distance between C and T forces.' },
        { step: '3. Calculate nominal flexural strength M_n = T · (d - a/2)', math: 'M_n = (2000.0 \\cdot 420.0\\ \\text{N}) \\cdot (469.58\\ \\text{mm}) = 840,000\\ \\text{N} \\cdot 469.58\\ \\text{mm} = 394,447,200\\ \\text{N}\\cdot\\text{mm} = 394.45\\ \\text{kN}\\cdot\\text{m}', desc: 'Nominal capacity is 394.4 kNm.' }
      ]
    }
  },
  {
    id: 'civ_06_concrete_shear_stirrups',
    trackId: 'civil_engineering',
    lessonNumber: 6,
    title: 'Reinforced Concrete Shear Design & Transverse Stirrups',
    subtitle: 'Diagonal tension cracking at 45°, concrete shear capacity Vc, and stirrup spacing s',
    spec: 'Bridge deck support beam shear stirrup spacing sizing near column supports',
    objective: 'Apply ACI 318 shear design formulas to calculate concrete shear resistance V_c, required steel stirrup shear V_s, and maximum tie spacing s.',
    simulation: {
      renderer: 'renderConcreteWhitneyBeam',
      controls: [
        { id: 'b', label: 'Beam Web Width bw', min: 200, max: 500, step: 25, default: 300, unit: 'mm' },
        { id: 'h', label: 'Effective Depth d', min: 300, max: 700, step: 25, default: 500, unit: 'mm' },
        { id: 'd', label: 'Factored Shear Vu', min: 100, max: 500, step: 25, default: 250, unit: 'kN' },
        { id: 'fc', label: 'Stirrup Bar Area Av', min: 50, max: 300, step: 25, default: 157, unit: 'mm²' }
      ]
    },
    theory: {
      law: 'ACI 318 Concrete Shear Capacity & 45° Truss Model',
      equation: 'V_u \\le \\phi (V_c + V_s), \\quad V_c = 0.17 \\lambda \\sqrt{f\'_c} b_w d \\;\\; (\\text{in MPa}), \\quad V_s = \\frac{A_v f_{yt} d}{s} \\implies s = \\frac{A_v f_{yt} d}{V_s}',
      explanation: 'Unlike flexure which gives warning through ductile tensile rebar stretching, shear failure in reinforced concrete is brittle and catastrophic: principal tensile stresses cause sudden diagonal 45° shear cracks that can snap the beam without warning. Concrete provides base shear resistance V_c through aggregate interlock and uncracked compression zone. Transverse vertical steel stirrups (ties) act as tension ties across diagonal cracks.',
      symbols: [
        { sym: 'V_c', name: 'Concrete Shear Strength', unit: 'kN', desc: 'Shear resistance provided by concrete matrix' },
        { sym: 'V_s', name: 'Stirrup Shear Strength', unit: 'kN', desc: 'Required shear resistance carried by transverse steel ties' },
        { sym: 'A_v', name: 'Stirrup Shear Area', unit: 'mm²', desc: 'Area of all stirrup legs crossing shear crack (for standard 2-leg stirrup, A_v = 2 · A_bar)' },
        { sym: 's', name: 'Stirrup Center-to-Center Spacing', unit: 'mm', desc: 'Longitudinal spacing along beam span (maximum s ≤ d/2)' }
      ],
      deepDive: 'ACI shear strength reduction factor is φ = 0.75 (lower than flexure φ = 0.90) reflecting the severe consequence of sudden brittle shear collapse.'
    },
    problem: {
      scenario: 'A reinforced concrete beam (width b_w = 300.0 mm, effective depth d = 500.0 mm, concrete f\'_c = 25.0 MPa, normal weight λ = 1.00) carries a factored design shear force V_u = 240.0 kN near a support. The concrete shear strength is V_c = 0.17 · 1.00 · √(25.0) · 300 · 500 = 127.5 kN. Using shear strength reduction factor φ = 0.75, the required nominal shear is V_n = V_u / φ = 320.0 kN, so required stirrup capacity is V_s = V_n - V_c = 192.5 kN (192,500 N). Standard 2-leg No. 10 stirrups (A_v = 157.0 mm², yield strength f_yt = 420.0 MPa) are used.',
      prompt: 'Calculate the maximum allowable stirrup spacing s in millimeters (mm) to satisfy shear strength requirements.',
      answer: 171.3,
      tolerance: 1.5,
      unit: 'mm',
      derivation: [
        { step: '1. State the stirrup spacing formula derived from 45° truss analogy', math: 's = \\frac{A_v \\cdot f_{yt} \\cdot d}{V_s}', desc: 'Stirrup spacing equation.' },
        { step: '2. Substitute given parameters', math: 's = \\frac{(157.0\\ \\text{mm}^2) \\cdot (420.0\\ \\text{MPa}) \\cdot (500.0\\ \\text{mm})}{192,500\\ \\text{N}}', desc: 'Numerical evaluation.' },
        { step: '3. Compute spacing s', math: 's = \\frac{32,970,000}{192,500} = 171.27\\ \\text{mm} \\approx 171.3\\ \\text{mm}', desc: 'Calculated spacing is 171.3 mm (engineer would detail at 150 mm on drawings, well below code max limit d/2 = 250 mm).' }
      ]
    }
  },
  {
    id: 'civ_07_soil_consolidation_settlement',
    trackId: 'civil_engineering',
    lessonNumber: 7,
    title: 'Soil Consolidation & Terzaghi 1D Settlement',
    subtitle: 'Primary consolidation, compression index Cc, and long-term foundation settlement',
    spec: 'Heavy storage warehouse foundation long-term settlement on saturated clay strata',
    objective: 'Apply Terzaghi\'s 1D consolidation equation S_c = [C_c H / (1 + e_0)] log10[(σ\'_0 + Δσ\') / σ\'_0] to predict primary foundation settlement.',
    simulation: {
      renderer: 'renderConcreteWhitneyBeam',
      controls: [
        { id: 'b', label: 'Clay Layer Thickness H', min: 2, max: 15, step: 1, default: 6, unit: 'm' },
        { id: 'h', label: 'Initial Void Ratio e0', min: 0.5, max: 1.5, step: 0.1, default: 0.85, unit: 'ratio' },
        { id: 'd', label: 'Compression Index Cc', min: 0.1, max: 0.5, step: 0.05, default: 0.28, unit: 'Cc' },
        { id: 'fc', label: 'Foundation Load Δσ', min: 20, max: 150, step: 10, default: 60, unit: 'kPa' }
      ]
    },
    theory: {
      law: 'Terzaghi 1D Primary Consolidation Theory',
      equation: 'S_c = \\frac{C_c \\cdot H}{1 + e_0} \\log_{10}\\left(\\frac{\\sigma\'_0 + \\Delta\\sigma\'}{\\sigma\'_0}\\right), \\quad T_v = \\frac{c_v t}{H_{dr}^2}',
      explanation: 'When a building applies load Δσ to saturated clay, the low hydraulic permeability of clay prevents water from escaping immediately. Initially, pore water carries the entire load as excess pore pressure Δu. Over years, water slowly squeezes out of the clay pores, transferring load to the mineral skeleton (consolidation) and causing irreversible downward settlement.',
      symbols: [
        { sym: 'S_c', name: 'Primary Consolidation Settlement', unit: 'mm / m', desc: 'Total vertical compression of clay layer' },
        { sym: 'C_c', name: 'Compression Index', unit: 'Dimensionless', desc: 'Slope of e vs log(σ\') virgin compression curve' },
        { sym: 'H', name: 'Initial Thickness of Clay Layer', unit: 'm', desc: 'Depth of compressible saturated clay stratum' },
        { sym: 'e_0', name: 'Initial In-Situ Void Ratio', unit: 'Dimensionless', desc: 'Void ratio before building construction' },
        { sym: '\\sigma\'_0, \\Delta\\sigma\'', name: 'Initial & Added Effective Stresses', unit: 'kPa', desc: 'Overburden stress and foundation induced stress at mid-depth of clay' }
      ],
      deepDive: 'Drainage path H_dr: If the clay layer is bounded by permeable sand layers top and bottom (two-way drainage), H_dr = H/2, speeding up consolidation rate by a factor of 4.'
    },
    problem: {
      scenario: 'A foundation transmits an additional stress Δσ\' = 50.0 kPa to the center of a normally consolidated saturated clay layer of thickness H = 4.50 m. The initial in-situ effective overburden stress is σ\'_0 = 75.0 kPa. Laboratory oedometer tests determine initial void ratio e_0 = 0.800 and compression index C_c = 0.320.',
      prompt: 'Calculate the primary consolidation settlement S_c of the clay layer in millimeters (mm).',
      answer: 177.5,
      tolerance: 2.0,
      unit: 'mm',
      derivation: [
        { step: '1. Compute the stress ratio (σ\'_0 + Δσ\') / σ\'_0', math: '\\frac{\\sigma\'_0 + \\Delta\\sigma\'}{\\sigma\'_0} = \\frac{75.0 + 50.0}{75.0} = \\frac{125.0}{75.0} = 1.6667', desc: 'Effective stress ratio.' },
        { step: '2. Take common logarithm (base 10)', math: '\\log_{10}(1.6667) = 0.22185', desc: 'Logarithmic stress increment.' },
        { step: '3. Apply Terzaghi consolidation formula', math: 'S_c = \\frac{C_c \\cdot H}{1 + e_0} \\cdot \\log_{10}\\left(\\frac{\\sigma\'_0 + \\Delta\\sigma\'}{\\sigma\'_0}\\right) = \\frac{0.320 \\cdot 4.50\\ \\text{m}}{1 + 0.800} \\cdot 0.22185 = \\frac{1.440}{1.800} \\cdot 0.22185 = 0.800 \\cdot 0.22185 = 0.17748\\ \\text{m}', desc: 'Settlement in meters.' },
        { step: '4. Convert to millimeters', math: 'S_c = 0.17748\\ \\text{m} \\times 1000 = 177.48\\ \\text{mm} \\approx 177.5\\ \\text{mm}', desc: 'Total foundation consolidation settlement is 177.5 mm (~7.0 inches).' }
      ]
    }
  },
  {
    id: 'civ_08_project_retaining_wall_design',
    trackId: 'civil_engineering',
    lessonNumber: 8,
    title: 'Project: Earth Retaining Wall & Footing Structural Design',
    subtitle: 'Integrated soil-structure synthesis: Rankine lateral thrust, stem rebar sizing, and overturning safety',
    spec: 'Cantilever reinforced concrete retaining wall structural dimensioning',
    objective: 'Synthesize Rankine geotechnical earth pressure, footing overturning stability (FS_OT ≥ 2.0), and reinforced concrete stem base flexural rebar area A_s.',
    simulation: {
      renderer: 'renderConcreteWhitneyBeam',
      controls: [
        { id: 'b', label: 'Wall Height H (m)', min: 3, max: 8, step: 0.5, default: 5, unit: 'm' },
        { id: 'h', label: 'Footing Width B (m)', min: 2, max: 5, step: 0.25, default: 3.2, unit: 'm' },
        { id: 'd', label: 'Stem Thickness at Base', min: 250, max: 600, step: 25, default: 400, unit: 'mm' },
        { id: 'fc', label: 'Soil Friction Angle φ', min: 28, max: 38, step: 1, default: 30, unit: 'deg' }
      ]
    },
    theory: {
      law: 'Integrated Soil-Structure Retaining Wall Design Equations',
      equation: 'M_{base} = P_a \\cdot \\frac{H}{3} = \\left(\\frac{1}{2} K_a \\gamma H^2\\right) \\frac{H}{3} = \\frac{1}{6} K_a \\gamma H^3, \\quad A_{s,req} \\approx \\frac{M_{base}}{\\phi f_y (0.9 d)}',
      explanation: 'A cantilever retaining wall acts structurally as a vertical cantilever slab fixed at the footing base. The soil active earth pressure produces maximum bending moment at the stem base. Geotechnical safety against overturning and sliding must be satisfied before structural sizing of the vertical stem rebar reinforcement.',
      symbols: [
        { sym: 'M_{base}', name: 'Overturning Cantilever Bending Moment', unit: 'kN·m/m', desc: 'Maximum service bending moment at wall stem junction' },
        { sym: 'A_{s,req}', name: 'Required Flexural Rebar Area', unit: 'mm²/m', desc: 'Vertical reinforcing steel required per meter of wall' }
      ],
      deepDive: 'Weep holes through the retaining wall stem backed by gravel drain pockets are mandatory; if weep holes clog and full hydrostatic water head develops behind the wall, overturning moment triples, causing collapse.'
    },
    problem: {
      scenario: 'A reinforced concrete cantilever retaining wall retains H = 5.00 m of granular backfill (γ = 18.0 kN/m³, φ\' = 30.0°, Rankine K_a = 0.3333). The stem thickness at the base is h = 450 mm with effective depth d = 390 mm to vertical rebar. Rebar yield strength is f_y = 420.0 MPa (use φ = 0.90 and approximate internal lever arm 0.90 d = 351 mm).',
      prompt: 'Calculate the overturning bending moment M_base at the base of the stem in kilonewton-meters per meter length (kN·m/m).',
      answer: 125.0,
      tolerance: 1.0,
      unit: 'kN·m/m',
      derivation: [
        { step: '1. Calculate active lateral thrust force P_a', math: 'P_a = \\frac{1}{2} K_a \\gamma H^2 = \\frac{1}{2} \\cdot (0.3333) \\cdot (18.0\\ \\text{kN/m}^3) \\cdot (5.00\\ \\text{m})^2 = 3.0 \\cdot 25.0 = 75.0\\ \\text{kN/m}', desc: 'Lateral thrust.' },
        { step: '2. Determine overturning moment arm y = H / 3', math: 'y = \\frac{5.00\\ \\text{m}}{3} = 1.6667\\ \\text{m}', desc: 'Centroid of triangular earth pressure.' },
        { step: '3. Calculate base bending moment M_base = P_a · y', math: 'M_{base} = 75.0\\ \\text{kN/m} \\cdot 1.6667\\ \\text{m} = 125.0\\ \\text{kN}\\cdot\\text{m/m}', desc: 'Overturning moment at the base of the stem is 125.0 kNm per meter.' }
      ]
    }
  }
];
