/**
 * AXIS Engineering - Physics & Mathematical Visualizer Engines
 * Accurate differential equations, vector fields, kinematic loop solvers, and stress tensors.
 * Zero emojis. True engineering geometry and scientific visualization.
 */

const SIMULATIONS = {
  // Helper: setup crisp high-DPI canvas
  setupCanvas(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 700;
    const height = rect.height || 380;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    return { ctx, width, height, dpr };
  },

  // Draw engineering background grid with major/minor grid lines & origin axes
  drawGrid(ctx, width, height, theme = 'dark', step = 30) {
    const isDark = theme !== 'light';
    ctx.fillStyle = isDark ? '#0b0d14' : '#fcfdfe';
    ctx.fillRect(0, 0, width, height);

    ctx.lineWidth = 0.5;
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.05)';

    ctx.beginPath();
    for (let x = 0; x < width; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 0; y < height; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();
  },

  // ═══════════════════════════════════════════════════════════════
  // 1. ELECTRONICS SIMULATIONS
  // ═══════════════════════════════════════════════════════════════

  // KVL & KCL DC Nodal Network
  renderKVLNetwork(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    const Vs = params.Vs || 12; // Volts
    const R1 = params.R1 || 100; // Ohms
    const R2 = params.R2 || 220; // Ohms
    const R3 = params.R3 || 330; // Ohms

    // Circuit layout: Vs in series with R1, then parallel branch (R2 || R3)
    const R_parallel = (R2 * R3) / (R2 + R3);
    const R_total = R1 + R_parallel;
    const I_total = Vs / R_total; // Amperes
    const V_node = I_total * R_parallel; // Node voltage across parallel branch
    const I2 = V_node / R2;
    const I3 = V_node / R3;
    const V_R1 = Vs - V_node;

    // Center coordinates
    const ox = width * 0.15;
    const oy = height * 0.5;
    const w = width * 0.7;
    const h = height * 0.5;

    const x1 = ox;
    const y1 = oy - h / 2;
    const x2 = ox + w * 0.4;
    const y2 = y1;
    const x3 = ox + w * 0.8;
    const x4 = ox + w;
    const y_bot = oy + h / 2;

    const isDark = state.theme !== 'light';
    const wireColor = isDark ? '#94a3b8' : '#475569';
    const nodeColor = '#3b82f6';
    const textColor = isDark ? '#edf2f7' : '#0f172a';
    const accentColor = '#06b6d4';

    // Draw wires
    ctx.strokeStyle = wireColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    // Source branch
    ctx.moveTo(x1, y_bot);
    ctx.lineTo(x1, y1);
    // Top wire to R1
    ctx.lineTo(x2 - 30, y1);
    // Across R1
    ctx.moveTo(x2 + 30, y1);
    ctx.lineTo(x3, y1);
    // Split to R2 & R3
    ctx.lineTo(x3, y1 - 25);
    ctx.lineTo(x4 - 30, y1 - 25);
    ctx.moveTo(x4 + 30, y1 - 25);
    ctx.lineTo(x4 + 50, y1 - 25);
    ctx.lineTo(x4 + 50, y_bot);

    ctx.moveTo(x3, y1);
    ctx.lineTo(x3, y1 + 35);
    ctx.lineTo(x4 - 30, y1 + 35);
    ctx.moveTo(x4 + 30, y1 + 35);
    ctx.lineTo(x4 + 50, y1 + 35);

    // Bottom return wire
    ctx.moveTo(x1, y_bot);
    ctx.lineTo(x4 + 50, y_bot);
    ctx.stroke();

    // Draw Source Symbol (DC)
    ctx.fillStyle = isDark ? '#151822' : '#ffffff';
    ctx.fillRect(x1 - 15, oy - 25, 30, 50);
    ctx.strokeRect(x1 - 15, oy - 25, 30, 50);
    ctx.fillStyle = textColor;
    ctx.font = 'bold 12px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(`${Vs.toFixed(1)}V`, x1 - 35, oy + 4);
    ctx.fillText('+', x1 - 5, oy - 10);
    ctx.fillText('-', x1 - 5, oy + 16);

    // Draw Resistor R1
    this.drawResistorSymbol(ctx, x2, y1, 'H', wireColor);
    ctx.fillText(`R1 = ${R1}Ω`, x2, y1 - 16);
    ctx.fillStyle = accentColor;
    ctx.font = '11px JetBrains Mono';
    ctx.fillText(`VR1 = ${V_R1.toFixed(2)}V`, x2, y1 + 22);

    // Draw Resistor R2
    this.drawResistorSymbol(ctx, x4, y1 - 25, 'H', wireColor);
    ctx.fillStyle = textColor;
    ctx.font = 'bold 12px Inter';
    ctx.fillText(`R2 = ${R2}Ω`, x4, y1 - 42);
    ctx.fillStyle = accentColor;
    ctx.font = '11px JetBrains Mono';
    ctx.fillText(`I2 = ${(I2 * 1000).toFixed(1)}mA`, x4, y1 - 8);

    // Draw Resistor R3
    this.drawResistorSymbol(ctx, x4, y1 + 35, 'H', wireColor);
    ctx.fillStyle = textColor;
    ctx.font = 'bold 12px Inter';
    ctx.fillText(`R3 = ${R3}Ω`, x4, y1 + 55);
    ctx.fillStyle = accentColor;
    ctx.font = '11px JetBrains Mono';
    ctx.fillText(`I3 = ${(I3 * 1000).toFixed(1)}mA`, x4, y1 + 72);

    // Nodal analysis callout
    ctx.fillStyle = nodeColor;
    ctx.beginPath();
    ctx.arc(x3, y1, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 12px JetBrains Mono';
    ctx.fillText(`Node A: ${V_node.toFixed(2)} V`, x3, y1 - 12);

    // Ground symbol at bottom
    this.drawGroundSymbol(ctx, (x1 + x4 + 50) / 2, y_bot, wireColor);

    return {
      'Total Current (I)': `${(I_total * 1000).toFixed(2)} mA`,
      'Node A Voltage': `${V_node.toFixed(2)} V`,
      'Power Dissipation': `${((Vs * I_total) * 1000).toFixed(1)} mW`,
      'KVL Check (Vs - V_R1 - V_node)': `${(Vs - V_R1 - V_node).toFixed(4)} V`
    };
  },

  drawResistorSymbol(ctx, x, y, dir = 'H', color = '#94a3b8') {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (dir === 'H') {
      const pts = [-24, -18, -12, -6, 0, 6, 12, 18, 24];
      ctx.moveTo(x - 24, y);
      pts.forEach((px, i) => {
        const py = i % 2 === 0 ? y : (i % 4 === 1 ? y - 7 : y + 7);
        ctx.lineTo(x + px, py);
      });
      ctx.lineTo(x + 24, y);
    }
    ctx.stroke();
    ctx.restore();
  },

  drawGroundSymbol(ctx, x, y, color = '#94a3b8') {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + 12);
    ctx.moveTo(x - 12, y + 12);
    ctx.lineTo(x + 12, y + 12);
    ctx.moveTo(x - 8, y + 16);
    ctx.lineTo(x + 8, y + 16);
    ctx.moveTo(x - 4, y + 20);
    ctx.lineTo(x + 4, y + 20);
    ctx.stroke();
  },

  // RC Transient Differential Solver
  renderRCTransient(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    const R = (params.R || 10) * 1000; // kΩ -> Ohms
    const C = (params.C || 100) * 1e-6; // µF -> Farads
    const V0 = params.V0 || 5.0; // Volts
    const tau = R * C; // Seconds

    const tMax = tau * 5.5;
    const ox = 70;
    const oy = height - 50;
    const gw = width - ox - 40;
    const gh = height - 90;

    const isDark = state.theme !== 'light';
    const axisColor = isDark ? '#64748b' : '#94a3b8';
    const curveV = '#3b82f6';
    const curveI = '#10b981';
    const tauColor = '#f59e0b';

    // Draw Axes
    ctx.strokeStyle = axisColor;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(ox, oy - gh - 10);
    ctx.lineTo(ox, oy);
    ctx.lineTo(ox + gw + 10, oy);
    ctx.stroke();

    // Axis labels
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.font = '11px JetBrains Mono';
    ctx.textAlign = 'right';
    ctx.fillText(`${V0.toFixed(1)}V`, ox - 8, oy - gh);
    ctx.fillText('0V', ox - 8, oy);
    ctx.textAlign = 'center';
    ctx.fillText('Time t (s)', ox + gw / 2, oy + 32);

    // Tau markers
    for (let k = 1; k <= 5; k++) {
      const tx = ox + (k * tau / tMax) * gw;
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
      ctx.beginPath();
      ctx.moveTo(tx, oy);
      ctx.lineTo(tx, oy - gh);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
      ctx.fillText(`${k}τ`, tx, oy + 16);
    }

    // Plot Voltage V(t) = V0(1 - e^(-t/RC))
    ctx.strokeStyle = curveV;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    const steps = 150;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * tMax;
      const v = V0 * (1 - Math.exp(-t / tau));
      const px = ox + (t / tMax) * gw;
      const py = oy - (v / V0) * gh;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Plot Current I(t) = (V0/R) * e^(-t/RC)
    ctx.strokeStyle = curveI;
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    const I0 = V0 / R;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * tMax;
      const current = I0 * Math.exp(-t / tau);
      const px = ox + (t / tMax) * gw;
      const py = oy - (current / I0) * gh;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Highlight 1 Tau point
    const tauX = ox + (tau / tMax) * gw;
    const tauY = oy - (1 - Math.exp(-1)) * gh;
    ctx.fillStyle = tauColor;
    ctx.beginPath();
    ctx.arc(tauX, tauY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = 'bold 11px JetBrains Mono';
    ctx.textAlign = 'left';
    ctx.fillText(` 1τ: 63.2% (${(V0 * 0.632).toFixed(2)}V)`, tauX + 6, tauY - 6);

    // Legend
    ctx.fillStyle = curveV;
    ctx.fillRect(ox + gw - 170, oy - gh + 10, 14, 3);
    ctx.fillStyle = isDark ? '#edf2f7' : '#0f172a';
    ctx.font = '11px Inter';
    ctx.fillText('Capacitor Voltage V_c(t)', ox + gw - 150, oy - gh + 14);

    ctx.fillStyle = curveI;
    ctx.fillRect(ox + gw - 170, oy - gh + 28, 14, 3);
    ctx.fillText('Charging Current I(t)', ox + gw - 150, oy - gh + 32);

    return {
      'Time Constant (τ = RC)': `${(tau * 1000).toFixed(2)} ms`,
      'Peak Initial Current (I_0)': `${(I0 * 1000).toFixed(2)} mA`,
      'Energy Stored (½CV²)': `${(0.5 * C * V0 * V0 * 1e6).toFixed(2)} µJ`,
      'Cutoff Freq (fc = 1/2πτ)': `${(1 / (2 * Math.PI * tau)).toFixed(1)} Hz`
    };
  },

  // AC Phasor & Complex Impedance (Z = R + j(X_L - X_C))
  renderACPhasor(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    const R = params.R || 50; // Ohms
    const L = (params.L || 40) * 1e-3; // mH -> H
    const C = (params.C || 20) * 1e-6; // µF -> F
    const freq = params.freq || 150; // Hz
    const V_rms = params.V || 10; // Volts RMS

    const omega = 2 * Math.PI * freq;
    const XL = omega * L;
    const XC = 1 / (omega * C);
    const X_net = XL - XC;
    const Z_mag = Math.sqrt(R * R + X_net * X_net);
    const phi = Math.atan2(X_net, R); // radians
    const phi_deg = phi * (180 / Math.PI);
    const I_rms = V_rms / Z_mag;

    // Split Canvas: Left = Phasor Plane (Re, Im), Right = Time-domain oscilloscope
    const pw = width * 0.45;
    const ow = width - pw;

    // 1. Phasor Diagram (Left)
    const pcx = pw * 0.5;
    const pcy = height * 0.5;
    const scale = Math.min(pw, height) * 0.35 / Math.max(Z_mag, R, Math.abs(X_net), 10);

    const isDark = state.theme !== 'light';
    const axisColor = isDark ? '#475569' : '#cbd5e1';

    // Real and Imaginary axes
    ctx.strokeStyle = axisColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(15, pcy);
    ctx.lineTo(pw - 15, pcy);
    ctx.moveTo(pcx, 20);
    ctx.lineTo(pcx, height - 20);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '11px JetBrains Mono';
    ctx.textAlign = 'right';
    ctx.fillText('Re (Ω)', pw - 20, pcy - 8);
    ctx.fillText('+j Im (Inductive)', pcx - 8, 30);
    ctx.fillText('-j Im (Capacitive)', pcx - 8, height - 30);

    // Phasor Vector: R along Real axis
    const rx = pcx + R * scale;
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    this.drawArrow(ctx, pcx, pcy, rx, pcy);
    ctx.fillStyle = '#10b981';
    ctx.fillText(`R = ${R.toFixed(0)}Ω`, (pcx + rx) / 2, pcy + 16);

    // Phasor Vector: Net Reactance X along Imaginary axis
    const zy = pcy - X_net * scale;
    ctx.strokeStyle = '#f59e0b';
    this.drawArrow(ctx, rx, pcy, rx, zy);
    ctx.fillStyle = '#f59e0b';
    ctx.fillText(`X = ${X_net.toFixed(1)}Ω`, rx + 8, (pcy + zy) / 2);

    // Total Impedance Z Vector
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 3;
    this.drawArrow(ctx, pcx, pcy, rx, zy);
    ctx.fillStyle = '#3b82f6';
    ctx.font = 'bold 12px JetBrains Mono';
    ctx.fillText(`|Z| = ${Z_mag.toFixed(1)}Ω`, (pcx + rx) / 2 - 10, (pcy + zy) / 2 - 10);

    // Angle Arc
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(pcx, pcy, 25, 0, -phi, phi > 0);
    ctx.stroke();
    ctx.fillStyle = '#06b6d4';
    ctx.font = '11px JetBrains Mono';
    ctx.fillText(`φ = ${phi_deg.toFixed(1)}°`, pcx + 32, pcy - phi * 15);

    // Divider
    ctx.strokeStyle = isDark ? '#1e2433' : '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(pw, 20);
    ctx.lineTo(pw, height - 20);
    ctx.stroke();

    // 2. Oscilloscope AC Waveforms (Right)
    const ox = pw + 40;
    const oy = height * 0.5;
    const ow_plot = width - ox - 30;
    const oh_plot = height * 0.35;

    // Time axis
    ctx.strokeStyle = axisColor;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox + ow_plot, oy);
    ctx.stroke();

    const periods = 2;
    const time_step = 200;
    ctx.lineWidth = 2;

    // Plot Voltage Waveform (Reference phase 0)
    ctx.strokeStyle = '#3b82f6';
    ctx.beginPath();
    for (let i = 0; i <= time_step; i++) {
      const t = (i / time_step) * periods * 2 * Math.PI;
      const v = Math.sin(t);
      const px = ox + (i / time_step) * ow_plot;
      const py = oy - v * oh_plot * 0.8;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Plot Current Waveform (Shifted by -phi)
    ctx.strokeStyle = '#10b981';
    ctx.beginPath();
    for (let i = 0; i <= time_step; i++) {
      const t = (i / time_step) * periods * 2 * Math.PI;
      const i_val = Math.sin(t - phi);
      const px = ox + (i / time_step) * ow_plot;
      const py = oy - i_val * oh_plot * 0.8;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Osc labels
    ctx.font = '11px Inter';
    ctx.fillStyle = '#3b82f6';
    ctx.fillText('v(t) = V_pk sin(ωt)', ox + 20, oy - oh_plot - 5);
    ctx.fillStyle = '#10b981';
    ctx.fillText('i(t) = I_pk sin(ωt - φ)', ox + 180, oy - oh_plot - 5);

    return {
      'Impedance Magnitude |Z|': `${Z_mag.toFixed(2)} Ω`,
      'Phase Angle φ': `${phi_deg.toFixed(1)}° (${phi_deg > 0 ? 'Inductive' : 'Capacitive'})`,
      'Current RMS (I_rms)': `${(I_rms * 1000).toFixed(1)} mA`,
      'Resonant Frequency f_0': `${(1 / (2 * Math.PI * Math.sqrt(L * C))).toFixed(1)} Hz`
    };
  },

  drawArrow(ctx, x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    const headlen = 8;
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headlen * Math.cos(angle - Math.PI / 6), y2 - headlen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - headlen * Math.cos(angle + Math.PI / 6), y2 - headlen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fillStyle = ctx.strokeStyle;
    ctx.fill();
  },

  // ═══════════════════════════════════════════════════════════════
  // 2. MECHANISMS SIMULATIONS
  // ═══════════════════════════════════════════════════════════════

  // Grashof Four-Bar Linkage Solver (Loop Closure Equations)
  renderFourBarLinkage(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    // Link lengths: r1 (ground), r2 (crank), r3 (coupler), r4 (rocker)
    const r1 = params.r1 || 160;
    const r2 = params.r2 || 60;
    const r3 = params.r3 || 180;
    const r4 = params.r4 || 120;
    const theta2_deg = params.theta2 !== undefined ? params.theta2 : 45;
    const theta2 = (theta2_deg * Math.PI) / 180;

    // Grashof Condition Check: s + l <= p + q
    const links = [
      { name: 'r1', len: r1 },
      { name: 'r2', len: r2 },
      { name: 'r3', len: r3 },
      { name: 'r4', len: r4 }
    ].sort((a, b) => a.len - b.len);
    const s = links[0].len;
    const l = links[3].len;
    const p = links[1].len;
    const q = links[2].len;
    const isGrashof = (s + l) <= (p + q);

    // Ground pivots: A at (ox, oy), D at (ox + r1, oy)
    const cx = width * 0.45;
    const cy = height * 0.65;
    const Ax = cx - r1 * 0.5;
    const Ay = cy;
    const Dx = cx + r1 * 0.5;
    const Dy = cy;

    // Crank pin B:
    const Bx = Ax + r2 * Math.cos(theta2);
    const By = Ay - r2 * Math.sin(theta2);

    // Solve for Rocker pin C using circle intersection between B (radius r3) and D (radius r4):
    // Distance BD:
    const d_BD = Math.hypot(Dx - Bx, Dy - By);
    let solvable = true;
    let Cx = 0, Cy = 0, mu_deg = 0;

    if (d_BD > (r3 + r4) || d_BD < Math.abs(r3 - r4)) {
      solvable = false;
    } else {
      const a = (r3 * r3 - r4 * r4 + d_BD * d_BD) / (2 * d_BD);
      const h_dist = Math.sqrt(Math.max(0, r3 * r3 - a * a));
      const mid_x = Bx + (a * (Dx - Bx)) / d_BD;
      const mid_y = By + (a * (Dy - By)) / d_BD;

      // Choose branch (open mode)
      Cx = mid_x - (h_dist * (Dy - By)) / d_BD;
      Cy = mid_y + (h_dist * (Dx - Bx)) / d_BD;

      // Transmission angle mu between coupler (BC) and rocker (CD):
      const cos_mu = (r3 * r3 + r4 * r4 - d_BD * d_BD) / (2 * r3 * r4);
      mu_deg = Math.acos(Math.min(1, Math.max(-1, cos_mu))) * (180 / Math.PI);
    }

    const isDark = state.theme !== 'light';

    // Draw Ground Link (AD)
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(Ax, Ay);
    ctx.lineTo(Dx, Dy);
    ctx.stroke();

    // Ground Hatching
    this.drawHatch(ctx, Ax, Ay, isDark);
    this.drawHatch(ctx, Dx, Dy, isDark);

    if (solvable) {
      // Draw Crank (AB)
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(Ax, Ay);
      ctx.lineTo(Bx, By);
      ctx.stroke();

      // Draw Coupler (BC)
      ctx.strokeStyle = '#10b981';
      ctx.beginPath();
      ctx.moveTo(Bx, By);
      ctx.lineTo(Cx, Cy);
      ctx.stroke();

      // Draw Rocker (CD)
      ctx.strokeStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(Cx, Cy);
      ctx.lineTo(Dx, Dy);
      ctx.stroke();

      // Draw Coupler Tracer Point P
      const Px = (Bx + Cx) / 2 + 35 * Math.sin(theta2);
      const Py = (By + Cy) / 2 - 35 * Math.cos(theta2);
      ctx.strokeStyle = isDark ? '#a78bfa' : '#7c3aed';
      ctx.lineWidth = 2;
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.moveTo(Bx, By);
      ctx.lineTo(Px, Py);
      ctx.lineTo(Cx, Cy);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#a78bfa';
      ctx.beginPath();
      ctx.arc(Px, Py, 4, 0, Math.PI * 2);
      ctx.fill();

      // Joint Pins
      [
        { x: Ax, y: Ay, label: 'A (Fixed)' },
        { x: Bx, y: By, label: 'B (Crank Pin)' },
        { x: Cx, y: Cy, label: 'C (Rocker Pin)' },
        { x: Dx, y: Dy, label: 'D (Fixed)' }
      ].forEach((pt, i) => {
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
        ctx.font = '11px JetBrains Mono';
        ctx.fillText(pt.label, pt.x - 15, pt.y - 12);
      });
    } else {
      ctx.fillStyle = '#f43f5e';
      ctx.font = 'bold 14px Inter';
      ctx.textAlign = 'center';
      ctx.fillText('Linkage Locked: Vector loop cannot close with these lengths & angle!', width / 2, height / 2);
    }

    return {
      'Grashof Condition': isGrashof ? 'Grashof (Crank Rotates 360°)' : 'Non-Grashof (Triple Rocker)',
      'Transmission Angle (μ)': solvable ? `${mu_deg.toFixed(1)}° (${mu_deg >= 45 && mu_deg <= 135 ? 'Good' : 'Lock Risk'})` : 'N/A',
      'Ground Distance (r1)': `${r1} mm`,
      'Crank Length (r2)': `${r2} mm`
    };
  },

  drawHatch(ctx, x, y, isDark) {
    ctx.save();
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 1.5;
    for (let i = -15; i <= 15; i += 6) {
      ctx.beginPath();
      ctx.moveTo(x + i, y + 6);
      ctx.lineTo(x + i - 6, y + 16);
      ctx.stroke();
    }
    ctx.restore();
  },

  // Crank-Slider Engine Kinematics (x, v, a)
  renderCrankSlider(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    const r = params.r || 50; // Crank radius (mm)
    const l = params.l || 150; // Connecting rod length (mm)
    const rpm = params.rpm || 3000;
    const theta_deg = params.theta !== undefined ? params.theta : 45;
    const theta = (theta_deg * Math.PI) / 180;

    const lambda = r / l;
    const omega = (2 * Math.PI * rpm) / 60; // rad/s

    // Kinematic formulas:
    // x(theta) = r * [(1 - cos theta) + (lambda/2)*sin^2 theta]
    const x_disp = r * ((1 - Math.cos(theta)) + (lambda / 2) * Math.sin(theta) * Math.sin(theta));
    // v(theta) = r * omega * [sin theta + (lambda/2)*sin 2theta]
    const vel = r * 1e-3 * omega * (Math.sin(theta) + (lambda / 2) * Math.sin(2 * theta)); // m/s
    // a(theta) = r * omega^2 * [cos theta + lambda * cos 2theta]
    const accel = r * 1e-3 * omega * omega * (Math.cos(theta) + lambda * Math.cos(2 * theta)); // m/s^2

    // Layout
    const ox = width * 0.25;
    const oy = height * 0.5;

    // Crank pin B
    const Bx = ox + r * Math.cos(theta);
    const By = oy - r * Math.sin(theta);

    // Piston pin C (sliding horizontally at y = oy)
    // l^2 = (Cx - Bx)^2 + (oy - By)^2 => Cx = Bx + sqrt(l^2 - By^2)
    const dy = oy - By;
    const Cx = Bx + Math.sqrt(l * l - dy * dy);
    const Cy = oy;

    const isDark = state.theme !== 'light';

    // Cylinder Guidelines
    ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.strokeRect(ox + r + l - 60, oy - 35, 140, 70);

    // Crankshaft Circle Guide
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
    ctx.beginPath();
    ctx.arc(ox, oy, r, 0, Math.PI * 2);
    ctx.stroke();

    // Crank (AB)
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(Bx, By);
    ctx.stroke();

    // Connecting Rod (BC)
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(Bx, By);
    ctx.lineTo(Cx, Cy);
    ctx.stroke();

    // Piston Block
    ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2;
    ctx.fillRect(Cx - 25, Cy - 28, 50, 56);
    ctx.strokeRect(Cx - 25, Cy - 28, 50, 56);

    // Joint Pins
    [
      { x: ox, y: oy, label: 'Main Journal' },
      { x: Bx, y: By, label: 'Rod Journal' },
      { x: Cx, y: Cy, label: 'Gudgeon Pin' }
    ].forEach(pt => {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Piston Velocity & Acceleration Vectors
    this.drawArrow(ctx, Cx, Cy, Cx + vel * 3, Cy);
    ctx.fillStyle = '#06b6d4';
    ctx.font = '11px JetBrains Mono';
    ctx.fillText(`v = ${vel.toFixed(1)} m/s`, Cx - 25, Cy - 36);

    return {
      'Piston Stroke Disp': `${x_disp.toFixed(1)} mm`,
      'Instantaneous Velocity': `${vel.toFixed(2)} m/s`,
      'Instantaneous Acceleration': `${(accel).toFixed(0)} m/s² (${(accel / 9.81).toFixed(1)} g)`,
      'Rod/Crank Ratio (λ)': `${lambda.toFixed(3)}`
    };
  },

  // ═══════════════════════════════════════════════════════════════
  // 3. AERODYNAMICS & FLUID MECHANICS
  // ═══════════════════════════════════════════════════════════════

  // Venturi Constriction Tube (Bernoulli & Continuity)
  renderVenturiFlow(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    const D1 = params.D1 || 100; // Inlet diameter (mm)
    const D2 = params.D2 || 50; // Throat diameter (mm)
    const V1 = params.V1 || 2.5; // Inlet velocity (m/s)
    const rho = 1000; // kg/m^3 (water)

    const A1 = Math.PI * (D1 * 1e-3) ** 2 / 4;
    const A2 = Math.PI * (D2 * 1e-3) ** 2 / 4;
    const V2 = V1 * (A1 / A2); // Continuity: A1*V1 = A2*V2
    const deltaP = 0.5 * rho * (V2 * V2 - V1 * V1); // Bernoulli: deltaP = 0.5*rho*(V2^2 - V1^2)
    const deltaH_mm = (deltaP / (rho * 9.81)) * 1000; // mm of fluid head

    const cx = width * 0.5;
    const cy = height * 0.6;
    const w = width * 0.8;

    const isDark = state.theme !== 'light';
    const tubeColor = isDark ? '#64748b' : '#94a3b8';
    const fluidColor = isDark ? 'rgba(59, 130, 246, 0.15)' : 'rgba(59, 130, 246, 0.2)';
    const streamlineColor = '#38bdf8';

    // Outer contour of Venturi tube
    const yTop1 = cy - D1 * 0.8;
    const yBot1 = cy + D1 * 0.8;
    const yTop2 = cy - D2 * 0.8;
    const yBot2 = cy + D2 * 0.8;

    const xLeft = cx - w * 0.45;
    const xThroat = cx;
    const xRight = cx + w * 0.45;

    // Fill Fluid
    ctx.fillStyle = fluidColor;
    ctx.beginPath();
    ctx.moveTo(xLeft, yTop1);
    ctx.bezierCurveTo(xLeft + 80, yTop1, xThroat - 60, yTop2, xThroat, yTop2);
    ctx.bezierCurveTo(xThroat + 60, yTop2, xRight - 80, yTop1, xRight, yTop1);
    ctx.lineTo(xRight, yBot1);
    ctx.bezierCurveTo(xRight - 80, yBot1, xThroat + 60, yBot2, xThroat, yBot2);
    ctx.bezierCurveTo(xThroat - 60, yBot2, xLeft + 80, yBot1, xLeft, yBot1);
    ctx.closePath();
    ctx.fill();

    // Draw Walls
    ctx.strokeStyle = tubeColor;
    ctx.lineWidth = 3;
    // Top wall
    ctx.beginPath();
    ctx.moveTo(xLeft, yTop1);
    ctx.bezierCurveTo(xLeft + 80, yTop1, xThroat - 60, yTop2, xThroat, yTop2);
    ctx.bezierCurveTo(xThroat + 60, yTop2, xRight - 80, yTop1, xRight, yTop1);
    ctx.stroke();
    // Bottom wall
    ctx.beginPath();
    ctx.moveTo(xLeft, yBot1);
    ctx.bezierCurveTo(xLeft + 80, yBot1, xThroat - 60, yBot2, xThroat, yBot2);
    ctx.bezierCurveTo(xThroat + 60, yBot2, xRight - 80, yBot1, xRight, yBot1);
    ctx.stroke();

    // Streamlines (Crowding in throat)
    ctx.strokeStyle = streamlineColor;
    ctx.lineWidth = 1.2;
    for (let f = 0.2; f <= 0.8; f += 0.2) {
      const yT1 = yTop1 + (yBot1 - yTop1) * f;
      const yT2 = yTop2 + (yBot2 - yTop2) * f;
      ctx.beginPath();
      ctx.moveTo(xLeft, yT1);
      ctx.bezierCurveTo(xLeft + 80, yT1, xThroat - 60, yT2, xThroat, yT2);
      ctx.bezierCurveTo(xThroat + 60, yT2, xRight - 80, yT1, xRight, yT1);
      ctx.stroke();
    }

    // Piezo Manometer tubes
    const mHeight1 = 120;
    const mHeight2 = Math.max(10, mHeight1 - deltaH_mm * 0.15);

    // Inlet Manometer
    ctx.strokeRect(xLeft + 40, yTop1 - 140, 16, 140);
    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(xLeft + 41, yTop1 - mHeight1, 14, mHeight1);

    // Throat Manometer
    ctx.strokeRect(xThroat - 8, yTop2 - 140, 16, 140);
    ctx.fillRect(xThroat - 7, yTop2 - mHeight2, 14, mHeight2);

    // Delta h Callout
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(xLeft + 56, yTop1 - mHeight1);
    ctx.lineTo(xThroat - 8, yTop1 - mHeight1);
    ctx.stroke();

    ctx.fillStyle = '#f43f5e';
    ctx.font = '11px JetBrains Mono';
    ctx.fillText(`Δh = ${deltaH_mm.toFixed(0)} mm`, xThroat - 65, yTop1 - mHeight1 - 6);

    return {
      'Throat Velocity (V2)': `${V2.toFixed(2)} m/s`,
      'Bernoulli Pressure Drop (ΔP)': `${(deltaP / 1000).toFixed(2)} kPa`,
      'Volumetric Flow Rate (Q)': `${(A1 * V1 * 1000).toFixed(2)} L/s`,
      'Throat/Inlet Area Ratio': `${(A2 / A1).toFixed(3)}`
    };
  },

  // NACA Airfoil & Pressure Coefficient Distribution Cp(x/c)
  renderAirfoilCp(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    const alpha_deg = params.alpha !== undefined ? params.alpha : 5; // Angle of attack
    const alpha = (alpha_deg * Math.PI) / 180;
    const camber = (params.camber || 2) / 100; // e.g. NACA 2412 -> 2%
    const thickness = (params.thickness || 12) / 100; // 12%

    const chord = width * 0.55;
    const cx = width * 0.45;
    const cy = height * 0.5;

    // Generate NACA 4-digit coordinates
    const N = 80;
    const upper = [];
    const lower = [];

    for (let i = 0; i <= N; i++) {
      const x = (1 - Math.cos((i / N) * Math.PI)) / 2; // Cosine clustering
      // Thickness distribution
      const yt = 5 * thickness * (0.2969 * Math.sqrt(x) - 0.1260 * x - 0.3516 * x * x + 0.2843 * x * x * x - 0.1015 * x * x * x * x);
      // Camber line
      const yc = x < 0.4 ? (camber / 0.16) * (0.8 * x - x * x) : (camber / 0.36) * (0.2 + 0.8 * x - x * x);
      const dyc = x < 0.4 ? (camber / 0.16) * (0.8 - 2 * x) : (camber / 0.36) * (0.8 - 2 * x);
      const theta_c = Math.atan(dyc);

      const xu = x - yt * Math.sin(theta_c);
      const yu = yc + yt * Math.cos(theta_c);
      const xl = x + yt * Math.sin(theta_c);
      const yl = yc - yt * Math.cos(theta_c);

      upper.push({ x: xu, y: yu });
      lower.push({ x: xl, y: yl });
    }

    // Transform to screen coordinates with angle of attack rotation
    const toScreen = (pt) => {
      const x_rot = pt.x * Math.cos(-alpha) - pt.y * Math.sin(-alpha);
      const y_rot = pt.x * Math.sin(-alpha) + pt.y * Math.cos(-alpha);
      return {
        sx: cx - chord * 0.5 + x_rot * chord,
        sy: cy - y_rot * chord
      };
    };

    const isDark = state.theme !== 'light';

    // Streamlines around airfoil
    ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(14, 165, 233, 0.3)';
    ctx.lineWidth = 1;
    for (let streamY = -90; streamY <= 90; streamY += 20) {
      ctx.beginPath();
      for (let sx = 20; sx < width - 20; sx += 10) {
        const dx = (sx - cx) / chord;
        const dy = (streamY) / chord;
        const dist = Math.hypot(dx, dy);
        const deflect = (1 / Math.max(0.2, dist * 2)) * Math.sin(alpha) * 15;
        const py = cy + streamY - deflect;
        if (sx === 20) ctx.moveTo(sx, py);
        else ctx.lineTo(sx, py);
      }
      ctx.stroke();
    }

    // Draw Airfoil Profile
    ctx.fillStyle = isDark ? '#1e293b' : '#cbd5e1';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();

    const p0 = toScreen(upper[0]);
    ctx.moveTo(p0.sx, p0.sy);
    for (let i = 1; i <= N; i++) {
      const p = toScreen(upper[i]);
      ctx.lineTo(p.sx, p.sy);
    }
    for (let i = N; i >= 0; i--) {
      const p = toScreen(lower[i]);
      ctx.lineTo(p.sx, p.sy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Lift and Drag Vectors from aerodynamic center (c/4)
    const pQuarter = toScreen({ x: 0.25, y: 0 });
    const CL = 2 * Math.PI * (alpha + 2 * camber); // Thin airfoil theory: CL = 2pi(alpha - alpha0)
    const CD = 0.008 + (CL * CL) / (Math.PI * 0.85 * 8); // Drag polar

    // Lift Vector (Perpendicular to freestream)
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3;
    this.drawArrow(ctx, pQuarter.sx, pQuarter.sy, pQuarter.sx, pQuarter.sy - CL * 45);
    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 12px JetBrains Mono';
    ctx.fillText(`Lift (CL = ${CL.toFixed(2)})`, pQuarter.sx + 10, pQuarter.sy - CL * 45);

    // Drag Vector (Parallel to freestream)
    ctx.strokeStyle = '#f43f5e';
    this.drawArrow(ctx, pQuarter.sx, pQuarter.sy, pQuarter.sx + CD * 300, pQuarter.sy);
    ctx.fillStyle = '#f43f5e';
    ctx.fillText(`Drag (CD = ${CD.toFixed(3)})`, pQuarter.sx + CD * 300 + 8, pQuarter.sy + 14);

    return {
      'Lift Coefficient (CL)': `${CL.toFixed(3)}`,
      'Drag Coefficient (CD)': `${CD.toFixed(4)}`,
      'Lift-to-Drag Ratio (L/D)': `${(CL / CD).toFixed(1)}`,
      'Angle of Attack (α)': `${alpha_deg.toFixed(1)}°`
    };
  },

  // ═══════════════════════════════════════════════════════════════
  // 4. MAGNETISM & MAXWELL'S EQUATIONS
  // ═══════════════════════════════════════════════════════════════

  // Electromagnetic Wave Propagation (Orthogonal E and B vectors)
  renderEMWavePropagation(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    const lambda = params.lambda || 160; // Wavelength (px)
    const E0 = params.E0 || 60; // Electric amplitude
    const B0 = E0 * 0.7; // Magnetic amplitude
    const phase = ((params.phase || 0) * Math.PI) / 180;

    const ox = 50;
    const oy = height * 0.5;
    const w = width - 100;

    const isDark = state.theme !== 'light';
    const axisColor = isDark ? '#64748b' : '#94a3b8';

    // Draw Propagation Axis (X)
    ctx.strokeStyle = axisColor;
    ctx.lineWidth = 2;
    this.drawArrow(ctx, ox - 20, oy, ox + w + 20, oy);

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = '11px JetBrains Mono';
    ctx.fillText('k (Propagation Vector +x)', ox + w - 80, oy + 25);

    const k = (2 * Math.PI) / lambda;
    const steps = 180;

    // Draw Electric Field E (in Y plane, Blue)
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * w;
      const Ey = E0 * Math.sin(k * x - phase);
      const px = ox + x;
      const py = oy - Ey;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Draw Magnetic Field B (in Z plane / 45 deg isometric perspective, Red)
    ctx.strokeStyle = '#f43f5e';
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * w;
      const Bz = B0 * Math.sin(k * x - phase);
      // 45 deg isometric projection: px + Bz*cos(30), py + Bz*sin(30)
      const isoX = ox + x + Bz * 0.7;
      const isoY = oy + Bz * 0.4;
      if (i === 0) ctx.moveTo(isoX, isoY);
      else ctx.lineTo(isoX, isoY);
    }
    ctx.stroke();

    // Draw Vector field arrows at intervals
    for (let i = 0; i <= steps; i += 12) {
      const x = (i / steps) * w;
      const Ey = E0 * Math.sin(k * x - phase);
      const Bz = B0 * Math.sin(k * x - phase);
      const px = ox + x;

      // E vector (Vertical)
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.7)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(px, oy);
      ctx.lineTo(px, oy - Ey);
      ctx.stroke();

      // B vector (Isometric transverse)
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.7)';
      ctx.beginPath();
      ctx.moveTo(px, oy);
      ctx.lineTo(px + Bz * 0.7, oy + Bz * 0.4);
      ctx.stroke();
    }

    // Legend
    ctx.fillStyle = '#3b82f6';
    ctx.fillText('Electric Field E (y)', ox + 20, 30);
    ctx.fillStyle = '#f43f5e';
    ctx.fillText('Magnetic Field B (z)', ox + 180, 30);
    ctx.fillStyle = '#10b981';
    ctx.fillText('Poynting Vector S = E × H', ox + 340, 30);

    return {
      'Speed of Light c': '2.998 × 10⁸ m/s (1/√(μ₀ε₀))',
      'Intrinsic Impedance η₀': '376.73 Ω (√(μ₀/ε₀))',
      'Spatial Frequency k': `${k.toFixed(3)} rad/px`,
      'Phase Angle': `${((phase * 180) / Math.PI).toFixed(0)}°`
    };
  },

  // ═══════════════════════════════════════════════════════════════
  // 5. STATICS & MECHANICS OF MATERIALS
  // ═══════════════════════════════════════════════════════════════

  // Shear Force & Bending Moment Diagrams (SFD & BMD)
  renderShearMomentDiagram(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    const L = params.L || 6.0; // Beam span (m)
    const P = params.P || 40.0; // Point load (kN)
    const a = params.a || 2.5; // Load position from left (m)
    const w = params.w || 10.0; // Uniformly distributed load (kN/m)

    // Equilibrium Reactions:
    // Sum M_A = 0: R_B * L - P * a - w * L * (L / 2) = 0
    const RB = (P * a + w * L * (L / 2)) / L;
    const RA = P + w * L - RB;

    const b = L - a;
    const ox = 70;
    const w_plot = width - ox - 60;
    const cy1 = height * 0.38; // SFD zero line
    const cy2 = height * 0.78; // BMD zero line

    const isDark = state.theme !== 'light';
    const axisColor = isDark ? '#64748b' : '#94a3b8';

    // 1. Draw Beam & Loads (Top section)
    const beamY = 50;
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#1e293b';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(ox, beamY);
    ctx.lineTo(ox + w_plot, beamY);
    ctx.stroke();

    // Supports
    this.drawHatch(ctx, ox, beamY + 5, isDark);
    this.drawHatch(ctx, ox + w_plot, beamY + 5, isDark);

    // Distributed load arrows (UDL)
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 1;
    for (let x = ox; x <= ox + w_plot; x += 18) {
      this.drawArrow(ctx, x, beamY - 22, x, beamY - 4);
    }
    ctx.fillStyle = '#06b6d4';
    ctx.font = '10px JetBrains Mono';
    ctx.fillText(`w = ${w.toFixed(1)} kN/m`, ox + w_plot / 2 - 40, beamY - 26);

    // Point Load arrow
    const pX = ox + (a / L) * w_plot;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    this.drawArrow(ctx, pX, beamY - 35, pX, beamY - 4);
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 11px JetBrains Mono';
    ctx.fillText(`P = ${P.toFixed(1)} kN`, pX - 30, beamY - 40);

    // 2. Shear Force Diagram (SFD)
    ctx.strokeStyle = axisColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(ox, cy1);
    ctx.lineTo(ox + w_plot, cy1);
    ctx.stroke();

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = '10px JetBrains Mono';
    ctx.fillText('Shear V(x) [kN]', ox - 65, cy1 - 10);

    const sfdScale = 35 / Math.max(Math.abs(RA), Math.abs(RB), 1);
    ctx.fillStyle = 'rgba(59, 130, 246, 0.15)';
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ox, cy1);
    ctx.lineTo(ox, cy1 - RA * sfdScale);

    // Left segment (0 to a)
    const V_just_before = RA - w * a;
    ctx.lineTo(pX, cy1 - V_just_before * sfdScale);
    // Drop due to point load P
    const V_just_after = V_just_before - P;
    ctx.lineTo(pX, cy1 - V_just_after * sfdScale);
    // Right segment (a to L)
    const V_end = V_just_after - w * b; // should equal -RB
    ctx.lineTo(ox + w_plot, cy1 - V_end * sfdScale);
    ctx.lineTo(ox + w_plot, cy1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3. Bending Moment Diagram (BMD)
    ctx.strokeStyle = axisColor;
    ctx.beginPath();
    ctx.moveTo(ox, cy2);
    ctx.lineTo(ox + w_plot, cy2);
    ctx.stroke();
    ctx.fillText('Moment M(x) [kNm]', ox - 65, cy2 - 10);

    // Moment calculation along span
    let maxM = 0;
    const steps = 100;
    const M_pts = [];
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * L;
      let M = RA * x - 0.5 * w * x * x;
      if (x > a) {
        M -= P * (x - a);
      }
      if (M > maxM) maxM = M;
      M_pts.push({ x, M });
    }

    const bmdScale = 45 / Math.max(maxM, 1);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.15)';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ox, cy2);
    M_pts.forEach(pt => {
      const px = ox + (pt.x / L) * w_plot;
      const py = cy2 - pt.M * bmdScale;
      ctx.lineTo(px, py);
    });
    ctx.lineTo(ox + w_plot, cy2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Highlight Maximum Bending Moment
    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 11px JetBrains Mono';
    ctx.fillText(`M_max = ${maxM.toFixed(1)} kNm`, ox + w_plot * 0.4, cy2 - maxM * bmdScale - 8);

    return {
      'Left Support Reaction (RA)': `${RA.toFixed(2)} kN`,
      'Right Support Reaction (RB)': `${RB.toFixed(2)} kN`,
      'Maximum Bending Moment': `${maxM.toFixed(2)} kNm`,
      'Shear Reversal Location': `${(RA / w).toFixed(2)} m from left`
    };
  },

  // Mohr's Circle for 2D Plane Stress Transformation
  renderMohrsCircle(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    const sigma_x = params.sigma_x !== undefined ? params.sigma_x : 80; // MPa
    const sigma_y = params.sigma_y !== undefined ? params.sigma_y : -40; // MPa
    const tau_xy = params.tau_xy !== undefined ? params.tau_xy : 45; // MPa
    const theta_rot_deg = params.theta !== undefined ? params.theta : 0; // Rotation of element

    // Mohr's Circle Calculations
    const sigma_avg = (sigma_x + sigma_y) / 2;
    const R = Math.sqrt(((sigma_x - sigma_y) / 2) ** 2 + tau_xy ** 2);
    const sigma_1 = sigma_avg + R; // Principal normal stress 1
    const sigma_2 = sigma_avg - R; // Principal normal stress 2
    const tau_max = R; // Maximum in-plane shear stress
    const theta_p1_deg = (0.5 * Math.atan2(2 * tau_xy, sigma_x - sigma_y) * 180) / Math.PI;

    // Center and scale for drawing
    const cx = width * 0.45;
    const cy = height * 0.5;
    const scale = (height * 0.35) / Math.max(R * 1.6, Math.abs(sigma_1), Math.abs(sigma_2), 50);

    const isDark = state.theme !== 'light';
    const axisColor = isDark ? '#475569' : '#cbd5e1';

    // Draw Sigma and Tau Axes
    ctx.strokeStyle = axisColor;
    ctx.lineWidth = 1;
    this.drawArrow(ctx, 30, cy, width - 30, cy);
    this.drawArrow(ctx, cx, height - 25, cx, 25);

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = '11px JetBrains Mono';
    ctx.fillText('Normal Stress σ (MPa)', width - 160, cy - 10);
    ctx.fillText('Shear Stress τ (MPa)', cx + 10, 35);

    // Draw Mohr's Circle
    const circleX = cx + sigma_avg * scale;
    const radiusPx = R * scale;

    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(circleX, cy, radiusPx, 0, Math.PI * 2);
    ctx.stroke();

    // Center marker
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.arc(circleX, cy, 4, 0, Math.PI * 2);
    ctx.fill();

    // Plot Points X (sigma_x, -tau_xy) and Y (sigma_y, +tau_xy)
    const X_px = cx + sigma_x * scale;
    const X_py = cy + tau_xy * scale; // In engineering convention, clockwise shear is down
    const Y_px = cx + sigma_y * scale;
    const Y_py = cy - tau_xy * scale;

    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(X_px, X_py);
    ctx.lineTo(Y_px, Y_py);
    ctx.stroke();

    // Highlight Points X and Y
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(X_px, X_py, 5, 0, Math.PI * 2);
    ctx.arc(Y_px, Y_py, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '10px JetBrains Mono';
    ctx.fillText(`X (${sigma_x}, ${-tau_xy})`, X_px + 8, X_py + 4);
    ctx.fillText(`Y (${sigma_y}, ${tau_xy})`, Y_px - 85, Y_py + 4);

    // Highlight Principal Stresses (sigma_1, sigma_2)
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(cx + sigma_1 * scale, cy, 5, 0, Math.PI * 2);
    ctx.arc(cx + sigma_2 * scale, cy, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillText(`σ₁ = ${sigma_1.toFixed(1)}`, cx + sigma_1 * scale + 6, cy - 8);
    ctx.fillText(`σ₂ = ${sigma_2.toFixed(1)}`, cx + sigma_2 * scale - 75, cy - 8);

    return {
      'Principal Stress σ₁': `${sigma_1.toFixed(2)} MPa`,
      'Principal Stress σ₂': `${sigma_2.toFixed(2)} MPa`,
      'Max Shear Stress τ_max': `${tau_max.toFixed(2)} MPa`,
      'Principal Angle θ_p': `${theta_p1_deg.toFixed(1)}°`
    };
  },

  // ═══════════════════════════════════════════════════════════════
  // 6. CIVIL ENGINEERING (SOIL, STEEL, CONCRETE)
  // ═══════════════════════════════════════════════════════════════

  // Reinforced Concrete Singly Reinforced Beam (Whitney Stress Block)
  renderConcreteWhitneyBeam(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    const b = params.b || 300; // Beam width (mm)
    const h = params.h || 500; // Beam total depth (mm)
    const d = params.d || 440; // Effective depth to rebar (mm)
    const fc = params.fc || 30; // Concrete compressive strength f'c (MPa)
    const fy = params.fy || 420; // Rebar yield strength (MPa)
    const As = params.As || 1200; // Rebar area (mm^2)

    // Whitney Stress Block Calculations:
    // beta1 = 0.85 for fc <= 28 MPa, -0.05 per 7 MPa above 28 (min 0.65)
    let beta1 = 0.85;
    if (fc > 28) beta1 = Math.max(0.65, 0.85 - (0.05 * (fc - 28)) / 7);

    // Equilibrium: C = T => 0.85 * fc * a * b = As * fy
    const a = (As * fy) / (0.85 * fc * b); // Depth of Whitney block (mm)
    const c = a / beta1; // Neutral axis depth (mm)
    const arm = d - a / 2; // Lever arm (mm)
    const Mn_kNm = (As * fy * arm) * 1e-6; // Nominal flexural capacity (kNm)

    // Strain check for tension-controlled section:
    // eps_s = 0.003 * (d - c) / c
    const eps_t = 0.003 * ((d - c) / c);
    const isTensionControlled = eps_t >= 0.005;

    // Cross-section Drawing (Left)
    const ox1 = width * 0.2;
    const oy = height * 0.15;
    const scale = (height * 0.7) / h;
    const b_px = b * scale;
    const h_px = h * scale;
    const d_px = d * scale;
    const a_px = a * scale;
    const c_px = c * scale;

    const isDark = state.theme !== 'light';

    // Concrete Beam Outline
    ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 2;
    ctx.fillRect(ox1, oy, b_px, h_px);
    ctx.strokeRect(ox1, oy, b_px, h_px);

    // Rebar representation (bottom)
    const barY = oy + d_px;
    ctx.fillStyle = '#f59e0b';
    const numBars = 3;
    for (let i = 1; i <= numBars; i++) {
      const bx = ox1 + (i / (numBars + 1)) * b_px;
      ctx.beginPath();
      ctx.arc(bx, barY, 7, 0, Math.PI * 2);
      ctx.fill();
    }

    // Neutral Axis Line
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(ox1 - 20, oy + c_px);
    ctx.lineTo(ox1 + b_px + 20, oy + c_px);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#f43f5e';
    ctx.font = '10px JetBrains Mono';
    ctx.fillText(`N.A. (c = ${c.toFixed(1)} mm)`, ox1 + b_px + 25, oy + c_px + 3);

    // Whitney Stress Block (Right of beam)
    const ox2 = width * 0.6;
    ctx.fillStyle = 'rgba(59, 130, 246, 0.2)';
    ctx.strokeStyle = '#3b82f6';
    ctx.fillRect(ox2, oy, 80, a_px);
    ctx.strokeRect(ox2, oy, 80, a_px);

    ctx.fillStyle = '#3b82f6';
    ctx.fillText(`0.85 f'c = ${(0.85 * fc).toFixed(1)} MPa`, ox2 + 90, oy + a_px / 2);

    // Compressive Force C vector
    this.drawArrow(ctx, ox2 + 100, oy + a_px / 2, ox2 + 20, oy + a_px / 2);
    ctx.fillText(`C = ${(0.85 * fc * a * b * 1e-3).toFixed(1)} kN`, ox2 + 110, oy + a_px / 2 + 15);

    // Tensile Force T vector (at rebar depth)
    this.drawArrow(ctx, ox2 + 20, barY, ox2 + 100, barY);
    ctx.fillStyle = '#f59e0b';
    ctx.fillText(`T = As·fy = ${(As * fy * 1e-3).toFixed(1)} kN`, ox2 + 110, barY + 4);

    return {
      'Nominal Moment Capacity (Mn)': `${Mn_kNm.toFixed(1)} kNm`,
      'Whitney Depth (a)': `${a.toFixed(1)} mm`,
      'Steel Tensile Strain (εt)': `${eps_t.toFixed(4)} (${isTensionControlled ? 'Tension-Controlled Ductile' : 'Transition'})`,
      'Lever Arm (d - a/2)': `${arm.toFixed(1)} mm`
    };
  },

  // ═══════════════════════════════════════════════════════════════
  // 7. VEHICLE DYNAMICS & PROJECTILES
  // ═══════════════════════════════════════════════════════════════

  // Vehicle Bicycle Model (Cornering & Understeer Gradient)
  renderBicycleModelVehicle(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    const L = params.L || 2.7; // Wheelbase (m)
    const a = params.a || 1.2; // CG to front axle (m)
    const b = L - a; // CG to rear axle (m)
    const m = params.m || 1400; // Mass (kg)
    const V_kmh = params.V || 80; // Speed (km/h)
    const delta_deg = params.delta || 4.0; // Steering angle (deg)

    const V = (V_kmh * 1000) / 3600; // m/s
    const delta = (delta_deg * Math.PI) / 180;
    const Caf = 80000; // Front cornering stiffness (N/rad)
    const Car = 85000; // Rear cornering stiffness (N/rad)

    // Understeer Gradient: Kus = (Wf/Caf - Wr/Car) in rad/(m/s^2)
    const Wf = (m * 9.81 * b) / L;
    const Wr = (m * 9.81 * a) / L;
    const Kus = (Wf / Caf - Wr / Car); // rad/(m/s^2)
    const Kus_deg_g = Kus * (180 / Math.PI) * 9.81;

    // Steady state yaw rate and lateral acceleration
    const r_yaw = (V / (L + Kus * V * V)) * delta; // rad/s
    const ay = V * r_yaw; // m/s^2
    const ay_g = ay / 9.81;

    // Slip angles
    const alpha_f_deg = ((Wf * ay) / (Caf * 9.81)) * (180 / Math.PI);
    const alpha_r_deg = ((Wr * ay) / (Car * 9.81)) * (180 / Math.PI);

    // Chassis Schematic
    const cx = width * 0.45;
    const cy = height * 0.5;
    const scale = (width * 0.5) / L;

    const xRear = cx - (b - L / 2) * scale;
    const xFront = cx + (a + L / 2) * scale;
    const isDark = state.theme !== 'light';

    // Centerline chassis backbone
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#1e293b';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(xRear, cy);
    ctx.lineTo(xFront, cy);
    ctx.stroke();

    // Center of Gravity (CG)
    const xCG = xRear + b * scale;
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(xCG, cy, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isDark ? '#ffffff' : '#000000';
    ctx.font = 'bold 10px Inter';
    ctx.fillText('CG', xCG - 7, cy - 14);

    // Rear Wheel (Fixed orientation parallel to chassis)
    ctx.fillStyle = isDark ? '#475569' : '#64748b';
    ctx.fillRect(xRear - 25, cy - 12, 50, 24);

    // Front Wheel (Steered by delta)
    ctx.save();
    ctx.translate(xFront, cy);
    ctx.rotate(-delta);
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(-25, -12, 50, 24);
    ctx.restore();

    // Lateral Force Vectors
    this.drawArrow(ctx, xFront, cy, xFront, cy - ay_g * 60);
    ctx.fillStyle = '#3b82f6';
    ctx.font = '11px JetBrains Mono';
    ctx.fillText(`Fy_front (α_f = ${alpha_f_deg.toFixed(1)}°)`, xFront - 50, cy - ay_g * 60 - 8);

    this.drawArrow(ctx, xRear, cy, xRear, cy - ay_g * 60);
    ctx.fillStyle = '#10b981';
    ctx.fillText(`Fy_rear (α_r = ${alpha_r_deg.toFixed(1)}°)`, xRear - 50, cy - ay_g * 60 - 8);

    return {
      'Understeer Gradient (K_us)': `${Kus_deg_g.toFixed(2)} deg/g (${Kus_deg_g > 0 ? 'Understeer' : 'Oversteer'})`,
      'Lateral Acceleration (ay)': `${ay.toFixed(2)} m/s² (${ay_g.toFixed(2)} g)`,
      'Yaw Rate (r)': `${((r_yaw * 180) / Math.PI).toFixed(1)} deg/s`,
      'Front/Rear Weight Split': `${((Wf / (m * 9.81)) * 100).toFixed(0)}% / ${((Wr / (m * 9.81)) * 100).toFixed(0)}%`
    };
  },

  // Projectile Motion with Quadratic Aerodynamic Drag
  renderProjectileDrag(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    const v0 = params.v0 || 120; // Launch speed (m/s)
    const angle_deg = params.angle !== undefined ? params.angle : 45;
    const angle = (angle_deg * Math.PI) / 180;
    const mass = params.m || 10; // kg
    const Cd = params.Cd || 0.45; // Drag coefficient
    const area = params.A || 0.05; // Cross section area (m^2)
    const rho = 1.225; // Air density (kg/m^3)

    // Numerical Runge-Kutta / Euler integration with drag
    const dt = 0.02;
    let t = 0;
    let x = 0, y = 0;
    let vx = v0 * Math.cos(angle);
    let vy = v0 * Math.sin(angle);

    const trajDrag = [{ x: 0, y: 0 }];
    while (y >= 0 && x < 3000 && t < 40) {
      const v = Math.hypot(vx, vy);
      const Fd = 0.5 * rho * Cd * area * v * v;
      const ax = -(Fd / mass) * (vx / v);
      const ay = -9.81 - (Fd / mass) * (vy / v);

      vx += ax * dt;
      vy += ay * dt;
      x += vx * dt;
      y += vy * dt;
      t += dt;
      if (y >= 0) trajDrag.push({ x, y });
    }

    // Vacuum Parabolic Trajectory
    const trajVac = [];
    const tVacFlight = (2 * v0 * Math.sin(angle)) / 9.81;
    const xVacRange = v0 * Math.cos(angle) * tVacFlight;
    for (let i = 0; i <= 80; i++) {
      const t_v = (i / 80) * tVacFlight;
      const xv = v0 * Math.cos(angle) * t_v;
      const yv = v0 * Math.sin(angle) * t_v - 0.5 * 9.81 * t_v * t_v;
      if (yv >= 0) trajVac.push({ x: xv, y: yv });
    }

    const maxX = Math.max(xVacRange, 100);
    const maxY = (v0 * Math.sin(angle)) ** 2 / (2 * 9.81);

    const ox = 60;
    const oy = height - 45;
    const gw = width - ox - 40;
    const gh = height - 85;

    const scaleX = gw / maxX;
    const scaleY = gh / (maxY * 1.15);

    const isDark = state.theme !== 'light';

    // Axes
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 1.5;
    this.drawArrow(ctx, ox, oy, ox + gw + 20, oy);
    this.drawArrow(ctx, ox, oy, ox, oy - gh - 20);

    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '11px JetBrains Mono';
    ctx.fillText('Downrange Distance x (m)', ox + gw - 160, oy + 30);
    ctx.fillText('Altitude y (m)', ox - 50, oy - gh - 10);

    // Plot Vacuum Trajectory (Dashed Gray)
    ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    trajVac.forEach((pt, i) => {
      const px = ox + pt.x * scaleX;
      const py = oy - pt.y * scaleY;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.setLineDash([]);

    // Plot Aerodynamic Drag Trajectory (Solid Cyan)
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    trajDrag.forEach((pt, i) => {
      const px = ox + pt.x * scaleX;
      const py = oy - pt.y * scaleY;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    const rangeDrag = trajDrag[trajDrag.length - 1].x;

    // Legend
    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(ox + gw - 220, 30, 16, 3);
    ctx.fillText(`With Aero Drag: ${rangeDrag.toFixed(0)} m`, ox + gw - 195, 34);

    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.fillRect(ox + gw - 220, 48, 16, 3);
    ctx.fillText(`Vacuum Ideal: ${xVacRange.toFixed(0)} m`, ox + gw - 195, 52);

    return {
      'Aerodynamic Range': `${rangeDrag.toFixed(1)} m`,
      'Range Loss to Drag': `${(((xVacRange - rangeDrag) / xVacRange) * 100).toFixed(1)}%`,
      'Terminal Velocity': `${Math.sqrt((2 * mass * 9.81) / (rho * Cd * area)).toFixed(1)} m/s`,
      'Flight Duration': `${t.toFixed(2)} s`
    };
  },

  // ═══════════════════════════════════════════════════════════════
  // 8. QUANTUM THEORY & PARTICLES
  // ═══════════════════════════════════════════════════════════════

  // 1D Infinite Potential Well Wavefunctions & Probability Densities
  renderInfiniteWell(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    const n = params.n || 2; // Quantum state n = 1, 2, 3, 4
    const L = params.L || 1.0; // Well width (nm)

    const ox = width * 0.25;
    const oy = height * 0.85;
    const w = width * 0.5;
    const h = height * 0.7;

    const isDark = state.theme !== 'light';

    // Infinite Potential Barrier Walls (V = infinity)
    ctx.fillStyle = isDark ? '#1e293b' : '#cbd5e1';
    ctx.fillRect(ox - 30, oy - h, 30, h);
    ctx.fillRect(ox + w, oy - h, 30, h);

    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox, oy - h);
    ctx.moveTo(ox + w, oy);
    ctx.lineTo(ox + w, oy - h);
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox + w, oy);
    ctx.stroke();

    ctx.fillStyle = '#f43f5e';
    ctx.font = 'bold 11px JetBrains Mono';
    ctx.fillText('V = ∞', ox - 28, oy - h - 10);
    ctx.fillText('V = ∞', ox + w + 5, oy - h - 10);
    ctx.fillText('V = 0 (Inside)', ox + w / 2 - 30, oy + 25);

    // Plot Wavefunction psi_n(x) = sqrt(2/L) * sin(n*pi*x/L)
    const baselineY = oy - (n / 5) * h;
    const amp = 40;

    // Wavefunction psi (Cyan)
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    const steps = 100;
    for (let i = 0; i <= steps; i++) {
      const x_norm = i / steps;
      const psi = Math.sin(n * Math.PI * x_norm);
      const px = ox + x_norm * w;
      const py = baselineY - psi * amp;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Probability Density |psi_n(x)|^2 (Purple shaded)
    ctx.fillStyle = 'rgba(167, 139, 250, 0.25)';
    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(ox, baselineY);
    for (let i = 0; i <= steps; i++) {
      const x_norm = i / steps;
      const psi = Math.sin(n * Math.PI * x_norm);
      const prob = psi * psi;
      const px = ox + x_norm * w;
      const py = baselineY - prob * amp * 1.2;
      ctx.lineTo(px, py);
    }
    ctx.lineTo(ox + w, baselineY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Energy formula: En = (n^2 * h^2) / (8 * m * L^2)
    const h_planck = 6.626e-34;
    const m_e = 9.109e-31;
    const L_m = L * 1e-9;
    const En_J = (n * n * h_planck * h_planck) / (8 * m_e * L_m * L_m);
    const En_eV = En_J / 1.602e-19;

    ctx.fillStyle = '#edf2f7';
    ctx.font = '11px JetBrains Mono';
    ctx.fillText(`Energy Level E_${n} = ${En_eV.toFixed(2)} eV`, ox + 15, baselineY - amp - 10);

    return {
      'Quantum State': `n = ${n}`,
      'Eigen Energy (E_n)': `${En_eV.toFixed(3)} eV`,
      'De Broglie Nodes': `${n - 1} internal nodes`,
      'Confined Well Width': `${L.toFixed(2)} nm`
    };
  },

  // ═══════════════════════════════════════════════════════════════
  // 9. VECTOR CALCULUS & DEL OPERATORS (GRADIENT, DIVERGENCE, CURL)
  // ═══════════════════════════════════════════════════════════════

  renderVectorDelOperations(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    const mode = params.mode || 'curl'; // 'grad', 'div', 'curl'
    const intensity = params.intensity || 1.5;
    const cx = width * 0.5;
    const cy = height * 0.5;

    const isDark = state.theme !== 'light';
    const textColor = isDark ? '#edf2f7' : '#0f172a';

    const gridSize = 25;
    for (let x = cx - 180; x <= cx + 180; x += gridSize) {
      for (let y = cy - 120; y <= cy + 120; y += gridSize) {
        const dx = (x - cx) / 80;
        const dy = (y - cy) / 80;
        let vx = 0, vy = 0;

        if (mode === 'grad') {
          // Scalar field f(x, y) = -(x^2 + y^2) => grad f = -2x, -2y
          vx = -dx * intensity * 8;
          vy = -dy * intensity * 8;
        } else if (mode === 'div') {
          // Outward radial field F = [x, y] => div F = 1 + 1 = 2 (Source)
          vx = dx * intensity * 8;
          vy = dy * intensity * 8;
        } else if (mode === 'curl') {
          // Rotational field F = [-y, x] => curl F = 2 k (Vorticity)
          vx = -dy * intensity * 10;
          vy = dx * intensity * 10;
        }

        const mag = Math.hypot(vx, vy);
        if (mag > 1) {
          const arrowLen = Math.min(gridSize * 0.85, mag);
          const ux = (vx / mag) * arrowLen;
          const uy = (vy / mag) * arrowLen;

          ctx.strokeStyle = mode === 'curl' ? '#f59e0b' : (mode === 'div' ? '#10b981' : '#3b82f6');
          ctx.lineWidth = 1.4;
          this.drawArrow(ctx, x, y, x + ux, y + uy);
        }
      }
    }

    // Centered paddle wheel for Curl visualization
    if (mode === 'curl') {
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 25, cy);
      ctx.lineTo(cx + 25, cy);
      ctx.moveTo(cx, cy - 25);
      ctx.lineTo(cx, cy + 25);
      ctx.stroke();

      ctx.fillStyle = '#f43f5e';
      ctx.font = '11px JetBrains Mono';
      ctx.fillText('Paddle Wheel Rotates (Curl ≠ 0)', cx - 90, cy + 45);
    }

    ctx.fillStyle = textColor;
    ctx.font = 'bold 12px Inter';
    const titles = {
      grad: 'Gradient (∇f): Direction of Maximum Spatial Rate of Increase',
      div: 'Divergence (∇·F): Net Outward Flux Density per Unit Volume',
      curl: 'Curl (∇×F): Microscopic Circulation & Vorticity Vector'
    };
    ctx.fillText(titles[mode] || '', 40, 35);

    return {
      'Del Operator Mode': mode.toUpperCase(),
      'Field Calculation': mode === 'curl' ? '∇×F = 2ẑ (Circulation)' : (mode === 'div' ? '∇·F = +2 (Source Density)' : '∇f = -2r̂ (Steepest Descent)'),
      'Vector Scale Factor': `${intensity.toFixed(1)}x`,
      'Physical Analogy': mode === 'curl' ? 'Fluid vorticity / Alternator induction' : (mode === 'div' ? 'Electrostatic charge source' : 'Heat conduction Fourier flux')
    };
  },

  // ═══════════════════════════════════════════════════════════════
  // 10. OPTICS & SNELL'S LAW / TOTAL INTERNAL REFLECTION (TIR)
  // ═══════════════════════════════════════════════════════════════

  renderSnellTIR(canvas, params, state) {
    const { ctx, width, height } = this.setupCanvas(canvas);
    this.drawGrid(ctx, width, height, state.theme);

    const n1 = params.n1 || 1.5; // Glass / Core
    const n2 = params.n2 || 1.0; // Air / Cladding
    const theta1_deg = params.theta1 !== undefined ? params.theta1 : 35;
    const theta1 = (theta1_deg * Math.PI) / 180;

    const sin_theta_c = n2 / n1;
    const isTIRPossible = n1 > n2;
    const theta_c_deg = isTIRPossible && sin_theta_c <= 1 ? Math.asin(sin_theta_c) * (180 / Math.PI) : 90;
    const isTIR = isTIRPossible && theta1_deg > theta_c_deg;

    let theta2_deg = 0;
    if (!isTIR) {
      const sin_theta2 = (n1 / n2) * Math.sin(theta1);
      theta2_deg = Math.asin(Math.min(1, sin_theta2)) * (180 / Math.PI);
    }

    const cx = width * 0.5;
    const cy = height * 0.5;
    const rayLen = 160;

    const isDark = state.theme !== 'light';

    // Medium 1 (Bottom, denser) and Medium 2 (Top)
    ctx.fillStyle = isDark ? 'rgba(59, 130, 246, 0.12)' : 'rgba(59, 130, 246, 0.18)';
    ctx.fillRect(0, cy, width, height - cy);

    // Interface boundary line
    ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(width, cy);
    ctx.stroke();

    // Normal line (dashed)
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, cy - 130);
    ctx.lineTo(cx, cy + 130);
    ctx.stroke();
    ctx.setLineDash([]);

    // Medium Labels
    ctx.fillStyle = isDark ? '#edf2f7' : '#0f172a';
    ctx.font = 'bold 12px Inter';
    ctx.fillText(`Medium 2: n₂ = ${n2.toFixed(2)} (Air / Cladding)`, 30, cy - 30);
    ctx.fillText(`Medium 1: n₁ = ${n1.toFixed(2)} (Glass / Core)`, 30, cy + 40);

    // Incident Ray (Entering from bottom-left toward origin at angle theta1)
    const incX = cx - rayLen * Math.sin(theta1);
    const incY = cy + rayLen * Math.cos(theta1);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    this.drawArrow(ctx, incX, incY, cx, cy);

    if (isTIR) {
      // Total Internal Reflection (Ray reflects back into Medium 1)
      const refX = cx + rayLen * Math.sin(theta1);
      const refY = cy + rayLen * Math.cos(theta1);
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 3;
      this.drawArrow(ctx, cx, cy, refX, refY);

      ctx.fillStyle = '#f43f5e';
      ctx.font = 'bold 12px JetBrains Mono';
      ctx.fillText(`Total Internal Reflection (θ₁ = ${theta1_deg.toFixed(1)}° > θ_c = ${theta_c_deg.toFixed(1)}°)`, cx + 25, cy + 70);
    } else {
      // Refracted Ray into Medium 2
      const theta2 = (theta2_deg * Math.PI) / 180;
      const refrX = cx + rayLen * Math.sin(theta2);
      const refrY = cy - rayLen * Math.cos(theta2);
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 3;
      this.drawArrow(ctx, cx, cy, refrX, refrY);

      // Weak reflected ray (Fresnel)
      const refX = cx + rayLen * 0.6 * Math.sin(theta1);
      const refY = cy + rayLen * 0.6 * Math.cos(theta1);
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
      ctx.lineWidth = 1.5;
      this.drawArrow(ctx, cx, cy, refX, refY);

      ctx.fillStyle = '#06b6d4';
      ctx.font = '11px JetBrains Mono';
      ctx.fillText(`Refracted Ray θ₂ = ${theta2_deg.toFixed(1)}°`, refrX + 10, refrY + 10);
    }

    return {
      'Critical Angle (θ_c)': isTIRPossible ? `${theta_c_deg.toFixed(2)}° (arcsin(n₂/n₁))` : 'None (n₁ <= n₂)',
      'Refraction Outcome': isTIR ? '100% Total Internal Reflection' : `Partial Refraction θ₂ = ${theta2_deg.toFixed(1)}°`,
      'Fiber Numerical Aperture': isTIRPossible ? `${Math.sqrt(n1 * n1 - n2 * n2).toFixed(3)}` : 'N/A',
      'Phase Velocity in Core': `${(3e8 / n1 / 1e6).toFixed(1)} × 10⁶ m/s`
    };
  }
};
