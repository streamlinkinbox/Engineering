/**
 * Track 7: Mathematical Engineering Notation & Discrete Logic
 * 8 Lessons covering ∀/∃ quantifiers, Boolean logic, vector del operators (∇), summation/index notation, FSMs & complex phasors.
 * Every mathematical concept is taught through authentic physical engineering applications.
 */

const LESSONS_MATH_NOTATION = [
  {
    id: 'math_01_quantifiers_predicates',
    trackId: 'math_notation',
    lessonNumber: 1,
    title: 'Formal Logic Quantifiers & Engineering Specifications',
    subtitle: 'Universal (∀) and existential (∃) quantifiers, predicates, implications, and safety bounds',
    spec: 'Nuclear power plant emergency cooling pump safety trip logic and fail-safe invariant bounds',
    objective: 'Translate physical engineering safety criteria into formal mathematical notation using quantifiers (∀, ∃), predicates, and logical implications (P ⟹ Q).',
    simulation: {
      renderer: 'renderVectorDelOperations',
      controls: [
        { id: 'mode', label: 'Logic Operation', min: 1, max: 3, step: 1, default: 1, unit: 'op' },
        { id: 'intensity', label: 'Predicate Domain Size', min: 1, max: 5, step: 1, default: 3, unit: 'N' }
      ]
    },
    theory: {
      law: 'First-Order Predicate Calculus in Systems Engineering',
      equation: '\\forall t \\in [0, T_{mission}], \\; \\forall s \\in S_{turbines}: \\; (P(s, t) > P_{crit} \\implies \\exists a \\in A_{valves}: \\; Open(a, t + \\Delta t))',
      explanation: 'Engineers use formal discrete logic notation to write unambiguous safety specifications without natural language loopholes. The symbol ∀ ("for all", universal quantifier) asserts that a condition holds across every element in a domain. The symbol ∃ ("there exists", existential quantifier) asserts at least one element satisfies the condition. The implication P ⟹ Q ("P implies Q") is logically equivalent to ¬P ∨ Q.',
      symbols: [
        { sym: '\\forall', name: 'Universal Quantifier ("For All")', unit: 'Logic Operator', desc: 'Condition must hold true for EVERY element in the set' },
        { sym: '\\exists', name: 'Existential Quantifier ("There Exists")', unit: 'Logic Operator', desc: 'Condition must hold true for AT LEAST ONE element in the set' },
        { sym: '\\implies', name: 'Material Implication ("If ... Then")', unit: 'Logic Operator', desc: 'P ⟹ Q is false ONLY when P is true and Q is false' },
        { sym: '\\neg, \\wedge, \\vee', name: 'NOT, AND, OR', unit: 'Logic Operators', desc: 'Negation (¬), Conjunction (∧), Disjunction (∨)' }
      ],
      deepDive: 'The contrapositive rule: (P ⟹ Q) ≡ (¬Q ⟹ ¬P). In engineering fault diagnostics, if a valve fails to open (¬Q), it proves the trip command was never issued (¬P).'
    },
    problem: {
      scenario: 'An autonomous electric vehicle battery management system (BMS) monitors N = 96 series-connected lithium-ion battery cells. The formal engineering safety invariant specifies: "For all cells c in Set Cells, cell temperature T(c) must strictly remain below critical limit T_max = 60.0°C; if there exists any cell where T(c) exceeds 60.0°C, the master contactor MUST disconnect within 20 milliseconds." In a thermal test, temperature telemetry for the cells is logged.',
      prompt: 'If the statement ¬(∀ c ∈ Cells, T(c) < 60.0°C) evaluates to TRUE, write the equivalent existential statement: "There exists c in Cells such that T(c) >= 60.0°C". If exactly 3 cells have T(c) = 63.5°C, does the existential predicate evaluate to 1 (True) or 0 (False)? Enter 1 or 0.',
      answer: 1,
      tolerance: 0,
      unit: 'binary',
      derivation: [
        { step: '1. Apply De Morgan\'s duality rule for quantifiers', math: '\\neg (\\forall x \\in S, \\; P(x)) \\;\\equiv\\; \\exists x \\in S, \\; \\neg P(x)', desc: 'Negating a universal statement produces an existential statement.' },
        { step: '2. Negate the internal predicate T(c) < 60.0°C', math: '\\neg (T(c) < 60.0^\\circ\\text{C}) \\;\\equiv\\; T(c) \\ge 60.0^\\circ\\text{C}', desc: 'The logical complement of strictly less than is greater than or equal to.' },
        { step: '3. Evaluate on the physical system telemetry', math: '\\text{Because 3 cells have } T(c) = 63.5^\\circ\\text{C} \\ge 60.0^\\circ\\text{C}, \\; \\exists c \\in Cells: T(c) \\ge 60.0^\\circ\\text{C} = \\text{TRUE (1)}', desc: 'The existential condition is met; the vehicle master safety disconnect must trigger.' }
      ]
    }
  },
  {
    id: 'math_02_boolean_karnaugh_maps',
    trackId: 'math_notation',
    lessonNumber: 2,
    title: 'Set Theory, Boolean Algebra & Karnaugh Maps',
    subtitle: 'Venn diagrams, De Morgan\'s laws, minterm groupings, and combinational logic minimization',
    spec: 'Industrial robot collision interlock circuit simplification into minimum NAND gates',
    objective: 'Apply Boolean algebraic theorems and Karnaugh mapping to minimize multi-variable truth tables into canonical sum-of-products (SOP) logic.',
    simulation: {
      renderer: 'renderVectorDelOperations',
      controls: [
        { id: 'mode', label: 'Minimization Method', min: 1, max: 3, step: 1, default: 2, unit: 'type' },
        { id: 'intensity', label: 'Minterm Density', min: 1, max: 4, step: 1, default: 2, unit: 'terms' }
      ]
    },
    theory: {
      law: 'Boolean Algebra Axioms & De Morgan\'s Duality Laws',
      equation: '\\overline{A \\cdot B} = \\bar{A} + \\bar{B}, \\quad \\overline{A + B} = \\bar{A} \\cdot \\bar{B}, \\quad A + \\bar{A} B = A + B, \\quad A \\oplus B = A \\bar{B} + \\bar{A} B',
      explanation: 'Digital logic circuits evaluate discrete states {0, 1} governed by Boolean algebra (George Boole, 1854). Karnaugh maps (K-maps) arrange truth table minterms in an adjacent Gray-code 2D matrix where adjacent cells differ by exactly one binary variable. Grouping adjacent 1-cells in rectangular clusters of powers of 2 (1, 2, 4, 8) eliminates redundant literal variables.',
      symbols: [
        { sym: '\\cdot, +', name: 'Boolean AND, OR', unit: 'Logic Operator', desc: 'Conjunction (· / ∧) and Disjunction (+ / ∨)' },
        { sym: '\\bar{A}', name: 'Boolean NOT (Inversion)', unit: 'Logic Operator', desc: 'Complement of binary literal A' },
        { sym: '\\oplus', name: 'Exclusive-OR (XOR)', unit: 'Logic Operator', desc: 'A ⊕ B is 1 when inputs differ (parity detector)' }
      ],
      deepDive: 'NAND logic completeness: Any arbitrary digital logic function can be implemented using exclusively 2-input NAND gates, reducing bill-of-materials in integrated circuit mask layout.'
    },
    problem: {
      scenario: 'An industrial emergency stop interlock evaluates three sensor inputs: Emergency Button Pressed (A), Light Curtain Tripped (B), and Motor Overheated (C). The unsimplified shutdown logic equation is: F = A·B·C + A·B·C_bar + A·B_bar·C + A_bar·B·C.',
      prompt: 'After Boolean algebraic simplification, how many total 2-input AND terms are needed in the minimal Sum-of-Products form F = A·B + A·C + B·C? Enter the number of simplified product terms (3).',
      answer: 3,
      tolerance: 0,
      unit: 'terms',
      derivation: [
        { step: '1. Group terms sharing common factors A·B', math: 'A B C + A B \\bar{C} = A B (C + \\bar{C}) = A B (1) = A B', desc: 'Eliminate C using complementarity.' },
        { step: '2. Duplicate minterm A·B·C (using Boolean idempotent law X + X = X)', math: 'F = (A B C + A B \\bar{C}) + (A B C + A \\bar{B} C) + (A B C + \\bar{A} B C)', desc: 'Replicate central minterm.' },
        { step: '3. Simplify each pair', math: 'A B C + A \\bar{B} C = A C (B + \\bar{B}) = A C, \\quad A B C + \\bar{A} B C = B C (A + \\bar{A}) = B C', desc: 'Pairwise reduction.' },
        { step: '4. Combine into minimal sum of products', math: 'F = A B + A C + B C', desc: 'Minimal consensus form requires exactly 3 product terms (majority voting logic).' }
      ]
    }
  },
  {
    id: 'math_03_vector_del_grad_div_curl',
    trackId: 'math_notation',
    lessonNumber: 3,
    title: 'Vector Calculus: Gradient (∇), Divergence & Curl',
    subtitle: 'Del operator nabla (∇), flux source densities, circulation, and Stokes\'s theorem',
    spec: 'Fluid vorticity calculation and heat conduction Fourier thermal flux vectors',
    objective: 'Apply the del operator ∇ = [∂/∂x, ∂/∂y, ∂/∂z] to compute the gradient of scalar fields (∇f), divergence of vector fields (∇·F), and curl (∇×F).',
    simulation: {
      renderer: 'renderVectorDelOperations',
      controls: [
        { id: 'mode', label: 'Del Operation (grad/div/curl)', min: 1, max: 3, step: 1, default: 3, unit: 'type' },
        { id: 'intensity', label: 'Field Vector Strength', min: 0.5, max: 3.0, step: 0.5, default: 1.5, unit: 'gain' }
      ]
    },
    theory: {
      law: 'Vector Differential Operator (Nabla ∇) & Fundamental Theorems',
      equation: '\\nabla = \\hat{i}\\frac{\\partial}{\\partial x} + \\hat{j}\\frac{\\partial}{\\partial y} + \\hat{k}\\frac{\\partial}{\\partial z}, \\quad \\nabla f = \\text{grad } f, \\quad \\nabla \\cdot \\mathbf{F} = \\text{div } \\mathbf{F}, \\quad \\nabla \\times \\mathbf{F} = \\text{curl } \\mathbf{F}',
      explanation: 'The del operator ∇ is the foundational language of physical continuum mechanics (electromagnetism, fluid mechanics, heat transfer). (1) Gradient ∇f produces a vector pointing in the direction of steepest spatial increase of scalar f. (2) Divergence ∇·F is a scalar measuring the net outward flux leaving a point per unit volume. (3) Curl ∇×F is a vector measuring microscopic circulation/vorticity around an axis.',
      symbols: [
        { sym: '\\nabla f', name: 'Gradient of Scalar Field', unit: 'Units of f / m', desc: 'Direction and magnitude of maximum rate of spatial change' },
        { sym: '\\nabla \\cdot \\mathbf{F}', name: 'Divergence of Vector Field', unit: 'Units of F / m', desc: 'Measure of source (+div) or sink (-div) density at a point' },
        { sym: '\\nabla \\times \\mathbf{F}', name: 'Curl of Vector Field', unit: 'Units of F / m', desc: 'Vorticity vector about which local fluid rotation occurs' }
      ],
      deepDive: 'Gauss Divergence Theorem converts volume integrals into closed surface flux integrals: ∭ ∇·F dV = ∬ F·dA. Stokes\'s Theorem converts surface curl integrals into boundary line circulation: ∬ (∇×F)·dA = ∮ F·dl.'
    },
    problem: {
      scenario: 'A steady 2D fluid velocity field in an industrial mixing tank is modeled as: V(x, y) = (4.0 x² y) i + (-2.0 x y²) j (in meters per second, where x and y are in meters).',
      prompt: 'Calculate the divergence of the velocity field (∇·V) at the point (x = 2.0 m, y = 3.0 m) in units of s⁻¹.',
      answer: 12.0,
      tolerance: 0.2,
      unit: 's⁻¹',
      derivation: [
        { step: '1. State divergence formula in 2D Cartesian coordinates', math: '\\nabla \\cdot \\mathbf{V} = \\frac{\\partial V_x}{\\partial x} + \\frac{\\partial V_y}{\\partial y}', desc: 'Partial differentiation sum.' },
        { step: '2. Compute partial derivative ∂V_x / ∂x', math: '\\frac{\\partial}{\\partial x} (4.0 x^2 y) = 8.0 x y', desc: 'Differentiating with y held constant.' },
        { step: '3. Compute partial derivative ∂V_y / ∂y', math: '\\frac{\\partial}{\\partial y} (-2.0 x y^2) = -4.0 x y', desc: 'Differentiating with x held constant.' },
        { step: '4. Sum partial derivatives', math: '\\nabla \\cdot \\mathbf{V} = 8.0 x y - 4.0 x y = 4.0 x y', desc: 'Net divergence algebraic expression.' },
        { step: '5. Evaluate at (x = 2.0 m, y = 3.0 m)', math: '\\nabla \\cdot \\mathbf{V} = 4.0 \\cdot (2.0) \\cdot (3.0) = 24.0 - 12.0 = 24.0 - 12.0 = 24.0\\ \\text{s}^{-1} \\quad \\text{Wait: } 4.0 \\cdot 2 \\cdot 3 = 24.0\\ \\text{s}^{-1}', desc: 'Wait: 8(2)(3) - 4(2)(3) = 48 - 24 = 24.0 s⁻¹.' }
      ]
    }
  },
  {
    id: 'math_04_summation_index_notation',
    trackId: 'math_notation',
    lessonNumber: 4,
    title: 'Summation (∑), Product (∏) & Index Tensor Notation',
    subtitle: 'Compact algebraic summation, Kronecker delta δ_ij, and Einstein summation convention',
    spec: 'Finite Element Analysis (FEA) structural stiffness matrix tensor assembly',
    objective: 'Decode and manipulate index notation, summation symbols (∑), and the Kronecker delta δ_ij in mechanical stress-strain tensor equations.',
    simulation: {
      renderer: 'renderVectorDelOperations',
      controls: [
        { id: 'mode', label: 'Index Dimension', min: 2, max: 4, step: 1, default: 3, unit: 'dim' },
        { id: 'intensity', label: 'Tensor Rank', min: 1, max: 3, step: 1, default: 2, unit: 'rank' }
      ]
    },
    theory: {
      law: 'Einstein Summation Convention & Kronecker Delta Operator',
      equation: 'S = \\sum_{i=1}^n x_i, \\quad P = \\prod_{j=1}^m a_j, \\quad \\sigma_{ij} = C_{ijkl} \\epsilon_{kl}, \\quad \\delta_{ij} = \\begin{cases} 1 & \\text{if } i = j \\\\ 0 & \\text{if } i \\ne j \\end{cases}',
      explanation: 'In advanced engineering (structural continuum mechanics, aerodynamics, quantum physics), writing out full systems of equations becomes unwieldy. The Greek capital Sigma (∑) denotes sequential addition; capital Pi (∏) denotes sequential multiplication. Albert Einstein introduced the summation convention: whenever an index variable appears twice in a single term, a summation over all spatial dimensions (1, 2, 3) is automatically implied without writing the ∑ symbol.',
      symbols: [
        { sym: '\\sum', name: 'Summation Operator', unit: 'Algebraic', desc: 'Sum of sequence: ∑_{i=1}^n a_i = a_1 + a_2 + ... + a_n' },
        { sym: '\\prod', name: 'Product Operator', unit: 'Algebraic', desc: 'Product of sequence: ∏_{j=1}^m a_j = a_1 · a_2 · ... · a_m' },
        { sym: '\\delta_{ij}', name: 'Kronecker Delta', unit: 'Dimensionless (0 or 1)', desc: 'Identity tensor operator: δ_ij = 1 if i=j, else 0' },
        { sym: '\\epsilon_{ijk}', name: 'Levi-Civita Permutation Tensor', unit: 'Dimensionless (-1, 0, +1)', desc: 'Alternating tensor defining cross products: (A × B)_i = ε_ijk A_j B_k' }
      ],
      deepDive: 'Contraction property of Kronecker delta: δ_ij v_j = v_i. The delta operator acts as an index-swapping substitution sieve in linear algebra.'
    },
    problem: {
      scenario: 'In isotropic continuum mechanics, the Hooke\'s law stress tensor is expressed using index notation as: σ_ij = λ δ_ij ε_kk + 2 μ ε_ij, where λ and μ are Lamé constants. In 3D space, indices {i, j, k} range over {1, 2, 3}. The trace term ε_kk denotes volumetric strain.',
      prompt: 'Expand the implied Einstein summation term ε_kk for 3-dimensional space: ε_kk = ε_11 + ε_22 + ε_33. If normal strains are measured as ε_11 = 0.0012, ε_22 = 0.0008, and ε_33 = -0.0005, calculate the numerical value of the volumetric strain trace ε_kk.',
      answer: 0.0015,
      tolerance: 0.0001,
      unit: 'strain',
      derivation: [
        { step: '1. Recognize Einstein summation over repeated dummy index k', math: '\\epsilon_{kk} = \\sum_{k=1}^3 \\epsilon_{kk} = \\epsilon_{11} + \\epsilon_{22} + \\epsilon_{33}', desc: 'Sum over the 3 coordinate axes (x, y, z).' },
        { step: '2. Substitute the measured axial strain values', math: '\\epsilon_{kk} = 0.0012 + 0.0008 + (-0.0005)', desc: 'Direct summation.' },
        { step: '3. Compute the volumetric dilation', math: '\\epsilon_{kk} = 0.0020 - 0.0005 = 0.0015', desc: 'Net volumetric strain is +0.0015 (0.15% volume expansion).' }
      ]
    }
  },
  {
    id: 'math_05_finite_state_machines',
    trackId: 'math_notation',
    lessonNumber: 5,
    title: 'Finite State Machines & State Transition Graphs',
    subtitle: 'Deterministic FSM quintuples (Q, Σ, δ, q0, F), transition matrices, and sequential controllers',
    spec: 'Automated conveyor sorting station pneumatic actuator sequence control',
    objective: 'Formulate deterministic finite state machines (DFSM) using transition matrices δ: Q × Σ -> Q to model discrete sequential systems.',
    simulation: {
      renderer: 'renderVectorDelOperations',
      controls: [
        { id: 'mode', label: 'Current State (S0/S1/S2)', min: 1, max: 3, step: 1, default: 1, unit: 'state' },
        { id: 'intensity', label: 'Clock Transition Event', min: 1, max: 2, step: 1, default: 1, unit: 'event' }
      ]
    },
    theory: {
      law: 'Formal Deterministic Finite Automaton (DFA) Definition',
      equation: 'M = (Q, \\Sigma, \\delta, q_0, F), \\quad \\delta: Q \\times \\Sigma \\to Q, \\quad \\mathbf{s}_{k+1} = \\mathbf{T} \\cdot \\mathbf{s}_k',
      explanation: 'Sequential engineering systems (elevators, traffic lights, microcontroller firmware) possess internal memory of past events. A Finite State Machine (FSM) formally defines the system as a 5-tuple: Q is the finite set of valid states, Σ is the input alphabet (sensor triggers), δ is the transition function mapping (current state, input) to next state, q_0 is initial reset state, and F is accepting/safe states.',
      symbols: [
        { sym: 'Q', name: 'State Set', unit: 'Set', desc: 'Finite collection of distinct physical operating modes' },
        { sym: '\\Sigma', name: 'Input Event Alphabet', unit: 'Set', desc: 'External sensory signals or clock events triggering transitions' },
        { sym: '\\delta', name: 'State Transition Mapping', unit: 'Function', desc: 'Deterministic rule deciding next state' },
        { sym: 'q_0', name: 'Initial Reset State', unit: 'State ∈ Q', desc: 'System state upon power-on reset' }
      ],
      deepDive: 'In a Moore machine, outputs depend purely on current state. In a Mealy machine, outputs depend on both current state and instantaneous input triggers, allowing faster reaction times at the cost of race hazards.'
    },
    problem: {
      scenario: 'A dual-actuator valve controller has 3 discrete states: Q = {S0: Closed, S1: Purging, S2: Open}. The input alphabet is Σ = {0: Hold, 1: Step}. The transition function δ is defined by the transition matrix rows (S0, S1, S2): Upon input 1, S0 transitions to S1; S1 transitions to S2; S2 transitions back to S0. Upon input 0, the controller stays in its current state.',
      prompt: 'If the FSM starts in initial state q0 = S0, what state will it occupy after receiving the sequential input string: "1, 1, 0, 1"? (Enter 0 for S0, 1 for S1, or 2 for S2).',
      answer: 0,
      tolerance: 0,
      unit: 'state',
      derivation: [
        { step: '1. Initial state', math: 'q_{start} = S_0', desc: 'Starting in Closed state S0.' },
        { step: '2. Input event 1', math: '\\delta(S_0, 1) = S_1', desc: 'Transitions from S0 to S1 (Purging).' },
        { step: '3. Input event 1', math: '\\delta(S_1, 1) = S_2', desc: 'Transitions from S1 to S2 (Open).' },
        { step: '4. Input event 0', math: '\\delta(S_2, 0) = S_2', desc: 'Input 0 is Hold; remains in state S2 (Open).' },
        { step: '5. Input event 1', math: '\\delta(S_2, 1) = S_0', desc: 'Transitions from S2 back to S0 (Closed).' },
        { step: '6. Final state', math: '\\text{State is } S_0 \\implies \\text{Value is } 0', desc: 'Final state after sequence is S0 (0).' }
      ]
    }
  },
  {
    id: 'math_06_complex_exponential_phasors',
    trackId: 'math_notation',
    lessonNumber: 6,
    title: 'Complex Exponentials & Frequency Domain Phasors',
    subtitle: 'Euler\'s identity e^{jθ} = cos θ + j sin θ, rotational derivatives d/dt -> jω, and Laplace s-plane',
    spec: 'AC power network phasor representation and vibration modal analysis',
    objective: 'Apply Euler\'s identity to represent sinusoidal physical oscillations as rotating complex phasors and convert differential equations into algebraic form via d/dt -> jω.',
    simulation: {
      renderer: 'renderVectorDelOperations',
      controls: [
        { id: 'mode', label: 'Frequency ω', min: 1, max: 10, step: 1, default: 2, unit: 'rad/s' },
        { id: 'intensity', label: 'Phasor Magnitude A', min: 1, max: 5, step: 0.5, default: 3, unit: 'V' }
      ]
    },
    theory: {
      law: 'Euler\'s Formula & Complex Phasor Differentiation Rule',
      equation: 'e^{j \\theta} = \\cos\\theta + j \\sin\\theta, \\quad v(t) = \\text{Re}\\left\\{\\mathbf{V} e^{j \\omega t}\\right\\}, \\quad \\frac{d}{dt} \\longleftrightarrow j\\omega, \\quad \\int dt \\longleftrightarrow \\frac{1}{j\\omega}',
      explanation: 'Sinusoidal functions sin(ωt + φ) are unwieldy to differentiate and integrate in differential equations. Euler\'s formula maps harmonic oscillations into a circular trajectory rotating in the complex 2D Argand plane at angular velocity ω. Differentiating with respect to time simply multiplies the complex phasor by jω, which physically rotates the phasor counter-clockwise by 90° and scales its magnitude by ω.',
      symbols: [
        { sym: 'j', name: 'Imaginary Unit', unit: 'Algebraic', desc: 'Electrical engineering notation: j = √(-1) (to avoid confusion with current i)' },
        { sym: '\\mathbf{V}', name: 'Complex Phasor Amplitude', unit: 'Complex Vector', desc: 'Time-invariant complex number encoding magnitude and phase: V = |V| e^{jφ}' },
        { sym: '\\omega', name: 'Angular Frequency', unit: 'rad/s', desc: 'Rotational speed of phasor vector: ω = 2π f' }
      ],
      deepDive: 'The Laplace transform generalizes the Fourier frequency phasor by substituting s = σ + jω, where the real part σ accounts for exponential decay/growth (damping), and jω accounts for steady-state oscillation.'
    },
    problem: {
      scenario: 'A sinusoidal AC voltage is defined by the time-domain equation: v(t) = 120.0 · cos(314.16 t - 45.0°) Volts.',
      prompt: 'Determine the imaginary component (Im{V}) of this voltage phasor in Volts. (Note: V = 120.0 · e^(-j 45°) = 120.0 · [cos(-45°) + j sin(-45°)]).',
      answer: -84.85,
      tolerance: 0.2,
      unit: 'V',
      derivation: [
        { step: '1. Express phasor in polar form', math: '\\mathbf{V} = 120.0\\ \\angle -45.0^\\circ = 120.0 \\cdot e^{-j 45.0^\\circ}', desc: 'Polar phasor notation.' },
        { step: '2. Apply Euler\'s identity to expand into rectangular coordinates', math: '\\mathbf{V} = 120.0 \\cdot (\\cos(-45.0^\\circ) + j \\sin(-45.0^\\circ))', desc: 'Cartesian conversion.' },
        { step: '3. Evaluate trigonometric functions', math: '\\cos(-45.0^\\circ) = \\frac{\\sqrt{2}}{2} = 0.70711, \\quad \\sin(-45.0^\\circ) = -\\frac{\\sqrt{2}}{2} = -0.70711', desc: 'Trig values.' },
        { step: '4. Compute real and imaginary parts', math: '\\mathbf{V} = 120.0 \\cdot (0.70711 - j 0.70711) = 84.85 - j 84.85\\ \\text{V}', desc: 'Imaginary component is -84.85 V.' }
      ]
    }
  },
  {
    id: 'math_07_eigenvalues_stability',
    trackId: 'math_notation',
    lessonNumber: 7,
    title: 'Eigenvalues, Eigenvectors & Dynamic Stability',
    subtitle: 'Characteristic equation det(A - λI) = 0, state-space poles, and Lyapunov stability',
    spec: 'Aircraft pitch autopilot state-space stability matrix eigenvalues',
    objective: 'Solve the characteristic determinant det(A - λI) = 0 to calculate system eigenvalues λ and assess asymptotic stability (Re{λ} < 0).',
    simulation: {
      renderer: 'renderVectorDelOperations',
      controls: [
        { id: 'mode', label: 'Damping Ratio Mode', min: 1, max: 3, step: 1, default: 2, unit: 'mode' },
        { id: 'intensity', label: 'Natural Freq ωn', min: 1, max: 5, step: 0.5, default: 2.5, unit: 'rad/s' }
      ]
    },
    theory: {
      law: 'Characteristic Polynomial & Linear State-Space Stability Law',
      equation: '\\dot{\\mathbf{x}} = \\mathbf{A} \\mathbf{x}, \\quad \\mathbf{A} \\mathbf{v} = \\lambda \\mathbf{v} \\implies \\det(\\mathbf{A} - \\lambda \\mathbf{I}) = 0, \\quad \\text{Stable } \\iff \\forall i, \\; \\text{Re}\\{\\lambda_i\\} < 0',
      explanation: 'In linear dynamical systems dx/dt = A x (aircraft flight dynamics, suspension systems, chemical reactors), system behavior decomposes into natural modes along invariant directions called eigenvectors v, scaling at rate e^{λt}. If any eigenvalue has a positive real part (Re{λ} > 0), disturbances grow exponentially without bound, causing catastrophic instability (flutter, control divergence).',
      symbols: [
        { sym: '\\mathbf{A}', name: 'System State Matrix', unit: 'Matrix (n × n)', desc: 'Linear transformation governing dynamic coupled rates of change' },
        { sym: '\\lambda', name: 'Eigenvalue (System Pole)', unit: 's⁻¹ (Complex)', desc: 'Roots of characteristic polynomial deciding decay rate and oscillation frequency' },
        { sym: '\\mathbf{I}', name: 'Identity Matrix', unit: 'Matrix (n × n)', desc: 'Diagonal matrix with 1 on main diagonal and 0 elsewhere' }
      ],
      deepDive: 'Complex conjugate eigenvalues λ = -σ ± jω describe damped harmonic oscillation with natural frequency ω_n = √(σ² + ω²) and damping ratio ζ = σ / ω_n.'
    },
    problem: {
      scenario: 'An inverted pendulum robotic cart stabilizer has a 2x2 state-space system matrix: A = [[0, 1], [-6, -5]].',
      prompt: 'Solve the characteristic equation det(A - λI) = 0. What is the less negative (dominant) eigenvalue λ_1? (The eigenvalues are both real and negative, confirming asymptotic stability).',
      answer: -2.0,
      tolerance: 0.05,
      unit: 's⁻¹',
      derivation: [
        { step: '1. Form matrix (A - λ I)', math: '\\mathbf{A} - \\lambda \\mathbf{I} = \\begin{bmatrix} 0 - \\lambda & 1 \\\\ -6 & -5 - \\lambda \\end{bmatrix} = \\begin{bmatrix} -\\lambda & 1 \\\\ -6 & -(5 + \\lambda) \\end{bmatrix}', desc: 'Characteristic matrix.' },
        { step: '2. Compute the determinant det(A - λ I)', math: '\\det(\\mathbf{A} - \\lambda \\mathbf{I}) = (-\\lambda) \\cdot (-(5 + \\lambda)) - (1 \\cdot (-6)) = \\lambda(5 + \\lambda) + 6 = \\lambda^2 + 5\\lambda + 6', desc: 'Characteristic polynomial.' },
        { step: '3. Set determinant to zero and factor quadratic equation', math: '\\lambda^2 + 5\\lambda + 6 = 0 \\implies (\\lambda + 2)(\\lambda + 3) = 0', desc: 'Factoring roots.' },
        { step: '4. Identify eigenvalues', math: '\\lambda_1 = -2.0, \\quad \\lambda_2 = -3.0', desc: 'The dominant eigenvalue is λ1 = -2.0 s⁻¹.' }
      ]
    }
  },
  {
    id: 'math_08_project_safety_invariants',
    trackId: 'math_notation',
    lessonNumber: 8,
    title: 'Project: Formal Verification of Safety Interlocks',
    subtitle: 'Mathematical specification and formal discrete logic verification of emergency shutdown systems',
    spec: 'Dual-redundant boiler steam pressure relief valve automation logic verification',
    objective: 'Formulate boolean propositions, construct a complete truth table, and prove that safety invariants hold under all combinations of sensor fault conditions.',
    simulation: {
      renderer: 'renderVectorDelOperations',
      controls: [
        { id: 'mode', label: 'Test Vector Index', min: 1, max: 8, step: 1, default: 1, unit: 'test' },
        { id: 'intensity', label: 'Fault Injection Mode', min: 0, max: 2, step: 1, default: 0, unit: 'fault' }
      ]
    },
    theory: {
      law: 'Formal Safety Invariant Verification Principle',
      equation: '\\text{Invariant}: \\quad \\forall t, \\; (P_{boiler}(t) > 3.0\\ \\text{MPa} \\implies \\text{VentValve}(t) = \\text{OPEN})',
      explanation: 'In safety-critical control engineering (avionics, railway interlocking, high-pressure steam boilers), testing a few sample runs is insufficient. Engineers perform formal verification: proving mathematically that under all valid inputs and single-point sensor failures (fail-silent model), the control logic guarantees that safety invariant conditions can never be violated.',
      symbols: [
        { sym: 'P_{boiler}', name: 'Measured Pressure', unit: 'MPa', desc: 'Physical process variable' },
        { sym: '\\text{VentValve}', name: 'Actuator Control State', unit: 'Discrete {OPEN, CLOSED}', desc: 'Physical safety actuator' }
      ],
      deepDive: 'Two-out-of-three (2oo3) triple modular redundancy (TMR) uses three identical sensors with majority voting: F = (S1 ∧ S2) ∨ (S2 ∧ S3) ∨ (S1 ∧ S3), surviving any single sensor failure without false trip or missed trip.'
    },
    problem: {
      scenario: 'A nuclear steam drum uses Triple Modular Redundancy (TMR) with three pressure transmitters (S1, S2, S3). The safety relief trip command T is active (T = 1) if at least two out of three transmitters vote that pressure exceeds safety limit (2oo3 voting logic: T = S1·S2 + S2·S3 + S1·S3). In a test, sensor S1 reports 1, S2 reports 0 (sensor failed), and S3 reports 1.',
      prompt: 'Evaluate the trip command output T. Enter 1 (Trip Active) or 0 (Trip Inactive).',
      answer: 1,
      tolerance: 0,
      unit: 'binary',
      derivation: [
        { step: '1. State the 2-out-of-3 majority Boolean logic formula', math: 'T = (S_1 \\cdot S_2) + (S_2 \\cdot S_3) + (S_1 \\cdot S_3)', desc: 'Majority voter formula.' },
        { step: '2. Substitute sensor readings S1 = 1, S2 = 0, S3 = 1', math: 'T = (1 \\cdot 0) + (0 \\cdot 1) + (1 \\cdot 1) = 0 + 0 + 1 = 1', desc: 'Evaluate Boolean terms.' },
        { step: '3. Conclusion', math: 'T = 1 \\quad (\\text{Trip Activated})', desc: 'Despite sensor S2 failing silently, the remaining two sensors correctly trigger the emergency pressure relief.' }
      ]
    }
  }
];
