// simulations.js - High-Performance Canvas & Vector Visualizers
// Smooth 60fps physics animations, interactive telemetry, and real-time parameter controls.

class SimulationEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.animId = null;
    this.simType = null;
    this.params = {};
    this.time = 0;
    this.lastTimestamp = performance.now();
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.width = rect.width || 800;
    this.height = rect.height || 400;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.resetTransform?.();
    this.ctx.scale(dpr, dpr);
  }

  setSim(simType, params) {
    this.stop();
    this.simType = simType;
    this.params = { ...params };
    this.time = 0;
    this.resize();
    this.start();
  }

  updateParam(key, val) {
    this.params[key] = parseFloat(val);
  }

  start() {
    this.lastTimestamp = performance.now();
    const loop = (ts) => {
      const dt = Math.min((ts - this.lastTimestamp) / 1000, 0.1);
      this.lastTimestamp = ts;
      this.time += dt;
      this.render(dt);
      this.animId = requestAnimationFrame(loop);
    };
    this.animId = requestAnimationFrame(loop);
  }

  stop() {
    if (this.animId) {
      cancelAnimationFrame(this.animId);
      this.animId = null;
    }
  }

  render(dt) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);

    // Draw tech grid background
    this.drawGrid(w, h);

    switch (this.simType) {
      case 'rc_circuit':
        this.renderRCCircuit(w, h);
        break;
      case 'rlc_resonance':
        this.renderRLCResonance(w, h);
        break;
      case 'wheatstone_bridge':
        this.renderWheatstone(w, h);
        break;
      case 'mosfet_opamp':
        this.renderMosfetOpamp(w, h);
        break;
      case 'airfoil_tunnel':
        this.renderAirfoilTunnel(w, h);
        break;
      case 'pipe_hydraulics':
        this.renderPipeHydraulics(w, h);
        break;
      case 'faraday_induction':
        this.renderFaraday(w, h);
        break;
      case 'maxwell_wave':
        this.renderMaxwellWave(w, h);
        break;
      case 'sound_optics':
        this.renderSoundOptics(w, h);
        break;
      case 'quantum_barrier':
        this.renderQuantumBarrier(w, h);
        break;
      case 'fourbar_linkage':
        this.renderFourBar(w, h);
        break;
      case 'planetary_slider':
        this.renderPlanetarySlider(w, h);
        break;
      case 'vehicle_dynamics':
        this.renderVehicleDynamics(w, h);
        break;
      case 'materials_tensile':
        this.renderMaterialsTensile(w, h);
        break;
      case 'statics_beam':
        this.renderStaticsBeam(w, h);
        break;
      case 'civil_concrete_buckling':
        this.renderCivilBuckling(w, h);
        break;
      case 'soil_mechanics':
        this.renderSoilMechanics(w, h);
        break;
      case 'projectile_rocket':
        this.renderProjectileRocket(w, h);
        break;
      case 'particle_cyclotron':
        this.renderParticleCyclotron(w, h);
        break;
      default:
        this.drawPlaceholder(w, h);
    }
  }

  drawGrid(w, h) {
    const ctx = this.ctx;
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    const step = 30;
    for (let x = 0; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawPlaceholder(w, h) {
    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = '#64748b';
    ctx.font = '14px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Select an engineering lesson to load simulation', w / 2, h / 2);
    ctx.restore();
  }

  // 1. RC CIRCUIT
  renderRCCircuit(w, h) {
    const ctx = this.ctx;
    const r = this.params.rc_resistance || 10000;
    const c = (this.params.rc_capacitance || 10) * 1e-6;
    const v0 = this.params.rc_vsupply || 5.0;
    const freq = this.params.rc_freq || 5;
    const tau = r * c;
    const period = 1 / freq;

    // Split canvas: Left Schematic (40%), Right Waveforms (60%)
    const splitX = Math.min(320, w * 0.4);

    // Schematic Box
    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.fillStyle = '#e0f2fe';
    ctx.lineWidth = 2;

    // Resistor R
    ctx.font = '12px ui-monospace, monospace';
    ctx.fillText(`R = ${(r/1000).toFixed(1)} kΩ`, splitX * 0.45, 60);
    ctx.beginPath();
    ctx.moveTo(40, 80);
    ctx.lineTo(80, 80);
    // Zigzag
    for (let i = 0; i < 6; i++) {
      ctx.lineTo(85 + i * 10, i % 2 === 0 ? 70 : 90);
    }
    ctx.lineTo(150, 80);
    ctx.lineTo(200, 80);
    ctx.stroke();

    // Capacitor C
    ctx.fillText(`C = ${(c*1e6).toFixed(1)} µF`, 220, 140);
    ctx.beginPath();
    ctx.moveTo(200, 80);
    ctx.lineTo(200, 115);
    ctx.stroke();

    // Cap plates
    ctx.beginPath();
    ctx.moveTo(180, 115);
    ctx.lineTo(220, 115);
    ctx.moveTo(180, 125);
    ctx.lineTo(220, 125);
    ctx.stroke();

    // Ground line
    ctx.beginPath();
    ctx.moveTo(200, 125);
    ctx.lineTo(200, 160);
    ctx.moveTo(185, 160);
    ctx.lineTo(215, 160);
    ctx.moveTo(190, 165);
    ctx.lineTo(210, 165);
    ctx.moveTo(195, 170);
    ctx.lineTo(205, 170);
    ctx.stroke();

    // Moving electron dots
    const electronSpeed = (this.time * 80) % 20;
    ctx.fillStyle = '#38bdf8';
    for (let x = 40 + electronSpeed; x < 200; x += 30) {
      ctx.beginPath();
      ctx.arc(x, 80, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Telemetry badge
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fillRect(20, 200, splitX - 40, 140);
    ctx.strokeStyle = '#1e293b';
    ctx.strokeRect(20, 200, splitX - 40, 140);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px sans-serif';
    ctx.fillText('RC TELEMETRY', 35, 222);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '13px ui-monospace, monospace';
    ctx.fillText(`τ = RC = ${(tau * 1000).toFixed(2)} ms`, 35, 246);
    ctx.fillText(`f_c (-3dB) = ${(1 / (2 * Math.PI * tau)).toFixed(1)} Hz`, 35, 270);
    ctx.fillText(`Time to 99%: ${(5 * tau * 1000).toFixed(1)} ms`, 35, 294);
    ctx.fillText(`Supply V_0: ${v0.toFixed(1)} V`, 35, 318);
    ctx.restore();

    // Right Oscilloscope Waveforms
    ctx.save();
    const plotX = splitX + 20;
    const plotY = 30;
    const plotW = w - plotX - 30;
    const plotH = h - 60;

    // Scope background
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(plotX, plotY, plotW, plotH);
    ctx.strokeStyle = '#334155';
    ctx.strokeRect(plotX, plotY, plotW, plotH);

    // Grid lines in scope
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.4)';
    for (let gy = 0; gy <= 4; gy++) {
      const ypos = plotY + (plotH / 4) * gy;
      ctx.beginPath();
      ctx.moveTo(plotX, ypos);
      ctx.lineTo(plotX + plotW, ypos);
      ctx.stroke();
    }

    // Draw Input Square Wave (Gold)
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    const timeOffset = this.time;
    for (let px = 0; px < plotW; px += 2) {
      const t = timeOffset + (px / plotW) * (period * 2.5);
      const phase = (t % period) / period;
      const vin = phase < 0.5 ? v0 : 0;
      const py = plotY + plotH - (vin / (v0 * 1.25)) * plotH;
      if (px === 0) ctx.moveTo(plotX + px, py);
      else ctx.lineTo(plotX + px, py);
    }
    ctx.stroke();

    // Draw Output Capacitor Voltage (Neon Cyan Exponential)
    ctx.strokeStyle = '#00f2fe';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let px = 0; px < plotW; px += 2) {
      const t = timeOffset + (px / plotW) * (period * 2.5);
      const phaseTime = t % period;
      const isCharging = phaseTime < period * 0.5;
      const dt_phase = isCharging ? phaseTime : (phaseTime - period * 0.5);
      let vcap = 0;
      if (isCharging) {
        vcap = v0 * (1 - Math.exp(-dt_phase / tau));
      } else {
        vcap = v0 * Math.exp(-dt_phase / tau);
      }
      const py = plotY + plotH - (vcap / (v0 * 1.25)) * plotH;
      if (px === 0) ctx.moveTo(plotX + px, py);
      else ctx.lineTo(plotX + px, py);
    }
    ctx.stroke();

    // Legend
    ctx.font = '12px ui-monospace, monospace';
    ctx.fillStyle = '#f59e0b';
    ctx.fillText('■ V_in (Square Pulse)', plotX + 15, plotY + 25);
    ctx.fillStyle = '#00f2fe';
    ctx.fillText('■ V_out (Capacitor Filtered)', plotX + 180, plotY + 25);
    ctx.restore();
  }

  // 2. RLC RESONANCE & BODE PLOT
  renderRLCResonance(w, h) {
    const ctx = this.ctx;
    const r = this.params.rlc_res || 20;
    const l = (this.params.rlc_ind || 50) * 1e-3;
    const c = (this.params.rlc_cap || 10) * 1e-6;
    const currentF = this.params.rlc_freq || 225;

    const f0 = 1 / (2 * Math.PI * Math.sqrt(l * c));
    const omega0 = 2 * Math.PI * f0;
    const qFactor = (1 / r) * Math.sqrt(l / c);

    const marginL = 60;
    const marginB = 50;
    const plotW = w - marginL - 40;
    const plotH = h - marginB - 40;

    // Resonance curve (current vs frequency)
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(marginL, 40, plotW, plotH);
    ctx.strokeStyle = '#334155';
    ctx.strokeRect(marginL, 40, plotW, plotH);

    // Title
    ctx.fillStyle = '#38bdf8';
    ctx.font = '14px ui-monospace, monospace';
    ctx.fillText(`Series RLC Resonance: f_0 = ${f0.toFixed(1)} Hz | Q = ${qFactor.toFixed(2)}`, marginL + 15, 25);

    // Plot Frequency Curve
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();

    const fMin = Math.max(10, f0 * 0.2);
    const fMax = f0 * 2.5;

    let maxI = 1 / r; // at resonance Z = R
    for (let px = 0; px < plotW; px += 2) {
      const f = fMin + (px / plotW) * (fMax - fMin);
      const omega = 2 * Math.PI * f;
      const xl = omega * l;
      const xc = 1 / (omega * c);
      const z = Math.sqrt(r * r + (xl - xc) * (xl - xc));
      const iMag = 1 / z;
      const py = 40 + plotH - (iMag / maxI) * (plotH * 0.85);
      if (px === 0) ctx.moveTo(marginL + px, py);
      else ctx.lineTo(marginL + px, py);
    }
    ctx.stroke();

    // Active Frequency Indicator (Red/Cyan Line)
    const curX = marginL + ((currentF - fMin) / (fMax - fMin)) * plotW;
    if (curX >= marginL && curX <= marginL + plotW) {
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(curX, 40);
      ctx.lineTo(curX, 40 + plotH);
      ctx.stroke();
      ctx.setLineDash([]);

      const omegaCur = 2 * Math.PI * currentF;
      const xl = omegaCur * l;
      const xc = 1 / (omegaCur * c);
      const zCur = Math.sqrt(r * r + (xl - xc) * (xl - xc));

      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      const ptY = 40 + plotH - ((1 / zCur) / maxI) * (plotH * 0.85);
      ctx.arc(curX, ptY, 5, 0, Math.PI * 2);
      ctx.fill();

      // Tooltip tag
      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.fillRect(curX + 8, ptY - 25, 120, 45);
      ctx.strokeStyle = '#f43f5e';
      ctx.strokeRect(curX + 8, ptY - 25, 120, 45);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '11px ui-monospace, monospace';
      ctx.fillText(`f = ${currentF} Hz`, curX + 15, ptY - 10);
      ctx.fillText(`|Z| = ${zCur.toFixed(1)} Ω`, curX + 15, ptY + 5);
    }

    // Axis labels
    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px ui-monospace, monospace';
    ctx.fillText(`${fMin.toFixed(0)} Hz`, marginL, 40 + plotH + 20);
    ctx.fillText(`f_0: ${f0.toFixed(0)} Hz`, marginL + ((f0 - fMin) / (fMax - fMin)) * plotW - 25, 40 + plotH + 20);
    ctx.fillText(`${fMax.toFixed(0)} Hz`, marginL + plotW - 40, 40 + plotH + 20);
    ctx.restore();
  }

  // 3. WHEATSTONE BRIDGE
  renderWheatstone(w, h) {
    const ctx = this.ctx;
    const vs = this.params.wb_vs || 5.0;
    const r1 = this.params.wb_r1 || 350;
    const r2 = this.params.wb_r2 || 350;
    const r3 = this.params.wb_r3 || 350;
    const dr = this.params.wb_strain || 0.7;
    const r4 = 350 + dr;

    const vb = vs * (r2 / (r1 + r2));
    const vd = vs * (r4 / (r3 + r4));
    const vout_mv = (vd - vb) * 1000;

    const cx = w * 0.35;
    const cy = h * 0.5;
    const size = Math.min(100, h * 0.32);

    ctx.save();
    // Diamond Bridge
    const top = { x: cx, y: cy - size };
    const right = { x: cx + size, y: cy };
    const bottom = { x: cx, y: cy + size };
    const left = { x: cx - size, y: cy };

    // Wires
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(top.x, top.y);
    ctx.lineTo(right.x, right.y);
    ctx.lineTo(bottom.x, bottom.y);
    ctx.lineTo(left.x, left.y);
    ctx.closePath();
    ctx.stroke();

    // Node dots
    ctx.fillStyle = '#00f2fe';
    [top, right, bottom, left].forEach(pt => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Labels
    ctx.fillStyle = '#f8fafc';
    ctx.font = '12px ui-monospace, monospace';
    ctx.fillText(`+Vs (${vs.toFixed(1)}V)`, top.x - 30, top.y - 15);
    ctx.fillText('GND (0V)', bottom.x - 25, bottom.y + 20);
    ctx.fillText(`Node B: ${vb.toFixed(3)}V`, left.x - 100, left.y - 5);
    ctx.fillText(`Node D: ${vd.toFixed(3)}V`, right.x + 10, right.y - 5);

    // Resistor labels
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`R1 = ${r1}Ω`, (top.x + left.x)/2 - 40, (top.y + left.y)/2);
    ctx.fillText(`R2 = ${r2}Ω`, (bottom.x + left.x)/2 - 40, (bottom.y + left.y)/2 + 15);
    ctx.fillText(`R3 = ${r3}Ω`, (top.x + right.x)/2 + 10, (top.y + right.y)/2);
    ctx.fillStyle = '#f43f5e';
    ctx.fillText(`R4 = ${r4.toFixed(2)}Ω (Strain)`, (bottom.x + right.x)/2 + 10, (bottom.y + right.y)/2 + 15);

    // Voltmeter between Left and Right
    ctx.strokeStyle = '#f59e0b';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(left.x, left.y);
    ctx.lineTo(right.x, right.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Meter Badge Right
    const meterX = w * 0.7;
    const meterY = cy - 80;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
    ctx.fillRect(meterX - 80, meterY, 200, 160);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(meterX - 80, meterY, 200, 160);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px sans-serif';
    ctx.fillText('DIGITAL INSTRUMENTATION READOUT', meterX - 65, meterY + 25);
    ctx.fillStyle = '#00f2fe';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText(`${vout_mv > 0 ? '+' : ''}${vout_mv.toFixed(2)} mV`, meterX - 65, meterY + 65);
    ctx.font = '13px ui-monospace, monospace';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(`Gauge ΔR: ${dr > 0 ? '+' : ''}${dr.toFixed(2)} Ω`, meterX - 65, meterY + 100);
    ctx.fillStyle = '#f59e0b';
    ctx.fillText(`Unbalance: ${(Math.abs(vout_mv) / vs).toFixed(2)} mV/V`, meterX - 65, meterY + 125);
    ctx.restore();
  }

  // 4. MOSFET & OP-AMP
  renderMosfetOpamp(w, h) {
    const ctx = this.ctx;
    const vgs = this.params.mos_vgs || 5.0;
    const loadI = this.params.mos_load_i || 12;
    const rds_mohm = this.params.mos_rds || 15;
    const rf = this.params.op_rf || 47;
    const r1 = this.params.op_r1 || 4.7;

    const rds = rds_mohm * 1e-3;
    const isConducting = vgs >= 3.0;
    const actualI = isConducting ? loadI : 0;
    const ploss = actualI * actualI * rds;
    const tempRise = ploss * 62; // bare TO-220
    const opGain = 1 + (rf / r1);

    ctx.save();
    // MOSFET Visualizer on Left (45%)
    const mX = w * 0.25;
    const mY = h * 0.45;

    // Transistor symbol / heatsink
    ctx.fillStyle = tempRise > 60 ? '#f43f5e' : (tempRise > 25 ? '#f59e0b' : '#38bdf8');
    ctx.fillRect(mX - 40, mY - 60, 80, 120);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.strokeRect(mX - 40, mY - 60, 80, 120);

    // Heat waves if hot
    if (tempRise > 20) {
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.6)';
      ctx.lineWidth = 2;
      for (let i = -30; i <= 30; i += 20) {
        ctx.beginPath();
        const wave = Math.sin(this.time * 6 + i) * 6;
        ctx.moveTo(mX + i, mY - 65);
        ctx.quadraticCurveTo(mX + i + wave, mY - 85, mX + i, mY - 105);
        ctx.stroke();
      }
    }

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 13px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('TO-220', mX, mY - 35);
    ctx.fillText('MOSFET', mX, mY - 20);
    ctx.font = '11px ui-monospace, monospace';
    ctx.fillText(`${rds_mohm} mΩ`, mX, mY + 25);

    // Telemetry Left
    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px sans-serif';
    ctx.fillText('MOSFET THERMAL STATUS', 25, h - 90);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '13px ui-monospace, monospace';
    ctx.fillText(`V_GS: ${vgs.toFixed(1)} V (${isConducting ? 'ON' : 'OFF'})`, 25, h - 70);
    ctx.fillText(`Power Loss: ${ploss.toFixed(2)} W`, 25, h - 50);
    ctx.fillStyle = tempRise > 75 ? '#f43f5e' : '#38bdf8';
    ctx.fillText(`Temp Rise: +${tempRise.toFixed(1)} °C`, 25, h - 30);

    // Op-Amp Visualizer on Right (55%)
    const opX = w * 0.65;
    const opY = h * 0.45;
    const triSize = 60;

    // Op-Amp Triangle
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(opX - triSize, opY - triSize);
    ctx.lineTo(opX + triSize, opY);
    ctx.lineTo(opX - triSize, opY + triSize);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inputs + and -
    ctx.fillStyle = '#f8fafc';
    ctx.font = '16px ui-monospace, monospace';
    ctx.fillText('-', opX - triSize + 15, opY - 20);
    ctx.fillText('+', opX - triSize + 15, opY + 28);

    // Gain Badge
    ctx.fillStyle = '#00f2fe';
    ctx.font = 'bold 15px ui-monospace, monospace';
    ctx.fillText(`Gain A_v = ${opGain.toFixed(2)}×`, opX - 45, opY + triSize + 30);
    ctx.font = '12px ui-monospace, monospace';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`V_out = V_in · (1 + ${rf}k/${r1}k)`, opX - 65, opY + triSize + 50);
    ctx.restore();
  }

  // 5. AIRFOIL IN WIND TUNNEL & STALL
  renderAirfoilTunnel(w, h) {
    const ctx = this.ctx;
    const aoa_deg = this.params.aero_aoa || 5.0;
    const speed = this.params.aero_speed || 40;
    const area = this.params.aero_area || 2.5;
    const aoa_rad = (aoa_deg * Math.PI) / 180;

    const isStalled = aoa_deg > 16.0;
    const cl = isStalled ? Math.max(0.2, 1.4 - (aoa_deg - 16) * 0.15) : 0.2 + aoa_deg * 0.085;
    const cd = 0.025 + Math.pow(aoa_deg / 10, 2) * 0.06 + (isStalled ? 0.25 : 0);

    const rho = 1.225;
    const lift_n = 0.5 * rho * speed * speed * area * cl;
    const drag_n = 0.5 * rho * speed * speed * area * cd;

    const cx = w * 0.45;
    const cy = h * 0.5;
    const chord = Math.min(180, w * 0.3);

    ctx.save();
    // Animated Air Streamlines
    ctx.lineWidth = 1.2;
    const numLines = 14;
    for (let i = 0; i < numLines; i++) {
      const baseY = 40 + (h - 80) * (i / (numLines - 1));
      ctx.strokeStyle = isStalled && i < 6 ? 'rgba(244, 63, 94, 0.4)' : 'rgba(56, 189, 248, 0.35)';
      ctx.beginPath();
      for (let x = 30; x < w - 240; x += 15) {
        let dy = 0;
        const dx = x - cx;
        if (Math.abs(dx) < chord * 1.2) {
          const factor = Math.exp(-Math.pow(dx / (chord * 0.8), 2));
          // Airfoil deflection
          if (isStalled && dx > 0 && baseY < cy) {
            // Turbulent vortex swirls
            dy = Math.sin(this.time * 12 + x * 0.08) * 15 * factor;
          } else {
            dy = -Math.sin(aoa_rad) * 40 * factor;
          }
        }
        if (x === 30) ctx.moveTo(x, baseY + dy);
        else ctx.lineTo(x, baseY + dy);
      }
      ctx.stroke();
    }

    // Draw Airfoil Shape
    ctx.translate(cx, cy);
    ctx.rotate(-aoa_rad);

    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = isStalled ? '#f43f5e' : '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(chord * 0.5, 0);
    // Upper camber
    ctx.bezierCurveTo(chord * 0.2, -chord * 0.16, -chord * 0.3, -chord * 0.14, -chord * 0.5, 0);
    // Lower surface
    ctx.bezierCurveTo(-chord * 0.3, chord * 0.06, chord * 0.2, chord * 0.04, chord * 0.5, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Lift and Drag Vectors at Aerodynamic Center
    ctx.rotate(aoa_rad); // back to world coords
    ctx.lineWidth = 3;

    // Lift Vector (Cyan Up)
    const liftScale = Math.min(100, (lift_n / 2000) * 80);
    ctx.strokeStyle = '#00f2fe';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -liftScale);
    ctx.stroke();
    // Arrowhead
    ctx.fillStyle = '#00f2fe';
    ctx.beginPath();
    ctx.moveTo(0, -liftScale - 8);
    ctx.lineTo(-6, -liftScale + 4);
    ctx.lineTo(6, -liftScale + 4);
    ctx.fill();

    // Drag Vector (Orange Right)
    const dragScale = Math.min(80, (drag_n / 1000) * 80);
    ctx.strokeStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(dragScale, 0);
    ctx.stroke();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(dragScale + 8, 0);
    ctx.lineTo(dragScale - 4, -6);
    ctx.lineTo(dragScale - 4, 6);
    ctx.fill();
    ctx.restore();

    // Telemetry HUD Right
    ctx.save();
    const hudX = w - 220;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(hudX, 30, 200, 220);
    ctx.strokeStyle = isStalled ? '#f43f5e' : '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(hudX, 30, 200, 220);

    ctx.fillStyle = isStalled ? '#f43f5e' : '#38bdf8';
    ctx.font = 'bold 13px ui-monospace, monospace';
    ctx.fillText(isStalled ? '⚠️ AERODYNAMIC STALL' : '✓ ATTACHED FLOW', hudX + 15, 55);

    ctx.font = '12px ui-monospace, monospace';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(`AoA (α): ${aoa_deg.toFixed(1)}°`, hudX + 15, 85);
    ctx.fillText(`Airspeed: ${speed} m/s`, hudX + 15, 105);
    ctx.fillText(`Lift Coeff C_L: ${cl.toFixed(3)}`, hudX + 15, 130);
    ctx.fillText(`Drag Coeff C_D: ${cd.toFixed(3)}`, hudX + 15, 150);
    ctx.fillText(`Lift / Drag: ${(cl/cd).toFixed(1)}`, hudX + 15, 175);
    ctx.fillStyle = '#00f2fe';
    ctx.fillText(`Total Lift: ${lift_n.toFixed(0)} N`, hudX + 15, 205);
    ctx.fillStyle = '#f59e0b';
    ctx.fillText(`Total Drag: ${drag_n.toFixed(0)} N`, hudX + 15, 228);
    ctx.restore();
  }

  // 6. FLUID MECHANICS: PIPE FLOW & HEAD LOSS
  renderPipeHydraulics(w, h) {
    const ctx = this.ctx;
    const d = this.params.fluid_diameter || 0.15;
    const l = this.params.fluid_length || 150;
    const q_lps = this.params.fluid_flow || 60;
    const dz = this.params.fluid_elevation || 20;

    const q = q_lps * 1e-3;
    const area = Math.PI * Math.pow(d / 2, 2);
    const v = q / area;
    const f = 0.022;
    const hf = f * (l / d) * (v * v / (2 * 9.81));
    const tdh = dz + hf;

    ctx.save();
    // Draw Sloping Pipe
    const pX1 = 80;
    const pY1 = h - 90;
    const pX2 = w - 100;
    const pY2 = h - 90 - (dz / 50) * (h * 0.45);
    const pipeThick = Math.min(50, d * 220);

    // Pipe walls
    ctx.fillStyle = 'rgba(56, 189, 248, 0.15)';
    ctx.beginPath();
    ctx.moveTo(pX1, pY1 - pipeThick/2);
    ctx.lineTo(pX2, pY2 - pipeThick/2);
    ctx.lineTo(pX2, pY2 + pipeThick/2);
    ctx.lineTo(pX1, pY1 + pipeThick/2);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(pX1, pY1 - pipeThick/2);
    ctx.lineTo(pX2, pY2 - pipeThick/2);
    ctx.moveTo(pX1, pY1 + pipeThick/2);
    ctx.lineTo(pX2, pY2 + pipeThick/2);
    ctx.stroke();

    // Moving fluid particles inside
    ctx.fillStyle = '#00f2fe';
    const numP = 16;
    for (let i = 0; i < numP; i++) {
      const frac = ((this.time * v * 0.2 + (i / numP)) % 1);
      const px = pX1 + frac * (pX2 - pX1);
      const py = pY1 + frac * (pY2 - pY1);
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Energy Grade Line (EGL) & Friction Loss Slope
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(pX1, pY1 - pipeThick/2 - 60);
    ctx.lineTo(pX2, pY2 - pipeThick/2 - 60 + hf * 2.5);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#f43f5e';
    ctx.font = '12px ui-monospace, monospace';
    ctx.fillText(`Energy Grade Line (Friction Loss Slope h_f = ${hf.toFixed(1)}m)`, pX1 + 20, pY1 - pipeThick/2 - 70);

    // Pump Symbol at Inlet
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(pX1 - 25, pY1, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 12px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('PUMP', pX1 - 25, pY1 + 4);

    // Telemetry Box
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(w - 240, 30, 210, 150);
    ctx.strokeStyle = '#38bdf8';
    ctx.strokeRect(w - 240, 30, 210, 150);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px sans-serif';
    ctx.fillText('HYDRAULIC TELEMETRY', w - 225, 50);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '13px ui-monospace, monospace';
    ctx.fillText(`Velocity: ${v.toFixed(2)} m/s`, w - 225, 75);
    ctx.fillText(`Static Lift: ${dz} m`, w - 225, 95);
    ctx.fillText(`Friction Loss: ${hf.toFixed(1)} m`, w - 225, 115);
    ctx.fillStyle = '#00f2fe';
    ctx.fillText(`Total Head: ${tdh.toFixed(1)} m`, w - 225, 140);
    ctx.restore();
  }

  // 7. FARADAY'S INDUCTION
  renderFaraday(w, h) {
    const ctx = this.ctx;
    const n = this.params.mag_turns || 120;
    const b = this.params.mag_bfield || 0.8;
    const speed = this.params.mag_speed || 1.5;

    // Moving magnet position along X
    const magnetX = w * 0.45 + Math.sin(this.time * speed * 2) * 120;
    const magnetY = h * 0.45;
    const coilX = w * 0.45;
    const coilY = h * 0.45;

    const dx = magnetX - coilX;
    const inducedEMF = - (b * n * speed * 0.5) * Math.cos(this.time * speed * 2) * Math.exp(-Math.pow(dx / 100, 2));

    ctx.save();
    // Coil Loops
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    const loopW = 70;
    const loopH = 110;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.ellipse(coilX + i * 14, coilY, 10, loopH / 2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Bar Magnet (North Red, South Blue)
    const magW = 100;
    const magH = 36;
    // North
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(magnetX - magW/2, magnetY - magH/2, magW/2, magH);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('N', magnetX - magW/4, magnetY + 5);
    // South
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(magnetX, magnetY - magH/2, magW/2, magH);
    ctx.fillStyle = '#f8fafc';
    ctx.fillText('S', magnetX + magW/4, magnetY + 5);

    // Magnetic field lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
    ctx.lineWidth = 1;
    for (let r = 25; r <= 65; r += 20) {
      ctx.beginPath();
      ctx.ellipse(magnetX, magnetY, magW * 0.7, r, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Galvanometer Meter Bottom Right
    const mX = w * 0.8;
    const mY = h * 0.75;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(mX - 70, mY - 60, 140, 100);
    ctx.strokeStyle = '#38bdf8';
    ctx.strokeRect(mX - 70, mY - 60, 140, 100);

    // Needle dial arc
    ctx.beginPath();
    ctx.arc(mX, mY + 15, 45, Math.PI, 0);
    ctx.stroke();

    // Needle Angle
    const needleAngle = Math.max(-0.8, Math.min(0.8, (inducedEMF / 50) * 0.8));
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(mX, mY + 15);
    ctx.lineTo(mX + Math.sin(needleAngle) * 40, mY + 15 - Math.cos(needleAngle) * 40);
    ctx.stroke();

    ctx.fillStyle = '#00f2fe';
    ctx.font = 'bold 14px ui-monospace, monospace';
    ctx.fillText(`${inducedEMF > 0 ? '+' : ''}${inducedEMF.toFixed(1)} V`, mX, mY + 32);
    ctx.restore();
  }

  // 8. MAXWELL'S EM WAVE
  renderMaxwellWave(w, h) {
    const ctx = this.ctx;
    const freq = this.params.em_freq || 1.5;
    const e0 = this.params.em_amp || 50;

    const startX = 60;
    const endX = w - 60;
    const midY = h * 0.5;
    const wavelength = 180 / freq;

    ctx.save();
    // Center axis
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(startX, midY);
    ctx.lineTo(endX, midY);
    ctx.stroke();

    // Wave E-field (Vertical Red) and B-field (Angled Blue)
    const step = 8;
    for (let x = startX; x < endX; x += step) {
      const phase = (x - startX) / wavelength * (Math.PI * 2) - this.time * 6 * freq;
      const eVal = Math.sin(phase) * (e0 * 1.2);
      const bVal = eVal * 0.6; // scaled for isometric visual

      // E-field vertical arrow (Red)
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, midY);
      ctx.lineTo(x, midY - eVal);
      ctx.stroke();

      // B-field isometric angled arrow (Blue)
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
      ctx.beginPath();
      ctx.moveTo(x, midY);
      ctx.lineTo(x + bVal * 0.7, midY + bVal * 0.4);
      ctx.stroke();
    }

    // Legend / Readout
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(40, 30, 280, 80);
    ctx.strokeStyle = '#38bdf8';
    ctx.strokeRect(40, 30, 280, 80);
    ctx.fillStyle = '#f43f5e';
    ctx.font = 'bold 12px ui-monospace, monospace';
    ctx.fillText('■ Electric Field E (Transverse Vertical)', 55, 52);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('■ Magnetic Field B (Transverse Horizontal)', 55, 72);
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(`Propagating at c = 3.0 × 10⁸ m/s`, 55, 92);
    ctx.restore();
  }

  // 9. SOUND & SNELL'S OPTICS
  renderSoundOptics(w, h) {
    const ctx = this.ctx;
    const n1 = this.params.opt_n1 || 1.52;
    const n2 = this.params.opt_n2 || 1.38;
    const angle_deg = this.params.opt_angle || 70;
    const th1 = (angle_deg * Math.PI) / 180;

    const crit_rad = Math.asin(n2 / n1);
    const crit_deg = (crit_rad * 180) / Math.PI;
    const isTIR = angle_deg >= crit_deg;

    const cx = w * 0.5;
    const cy = h * 0.5;
    const rayLen = Math.min(220, w * 0.35);

    ctx.save();
    // Interface Boundary
    ctx.fillStyle = 'rgba(30, 41, 59, 0.6)';
    ctx.fillRect(0, cy, w, h - cy);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.6)';
    ctx.fillRect(0, 0, w, cy);

    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(w, cy);
    ctx.stroke();

    // Normal line
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, 30);
    ctx.lineTo(cx, h - 30);
    ctx.stroke();
    ctx.setLineDash([]);

    // Incident Ray (Entering from denser bottom n1)
    const inX = cx - Math.sin(th1) * rayLen;
    const inY = cy + Math.cos(th1) * rayLen;
    ctx.strokeStyle = '#00f2fe';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(inX, inY);
    ctx.lineTo(cx, cy);
    ctx.stroke();

    if (isTIR) {
      // 100% Total Internal Reflection
      const refX = cx + Math.sin(th1) * rayLen;
      const refY = cy + Math.cos(th1) * rayLen;
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(refX, refY);
      ctx.stroke();

      ctx.fillStyle = '#f43f5e';
      ctx.font = 'bold 14px ui-monospace, monospace';
      ctx.fillText('100% TOTAL INTERNAL REFLECTION (Fiber Optic Mode)', cx - 180, cy + 80);
    } else {
      // Refracted Ray into rarer top n2
      const sin_th2 = (n1 / n2) * Math.sin(th1);
      const th2 = Math.asin(sin_th2);
      const outX = cx + Math.sin(th2) * rayLen;
      const outY = cy - Math.cos(th2) * rayLen;
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(outX, outY);
      ctx.stroke();
    }

    // Legend
    ctx.fillStyle = '#f8fafc';
    ctx.font = '12px ui-monospace, monospace';
    ctx.fillText(`Medium 2 (n_2 = ${n2})`, 40, cy - 30);
    ctx.fillText(`Medium 1 (n_1 = ${n1})`, 40, cy + 40);
    ctx.fillText(`Critical Angle θ_c = ${crit_deg.toFixed(1)}°`, 40, cy + 65);
    ctx.restore();
  }

  // 10. QUANTUM BARRIER TUNNELING
  renderQuantumBarrier(w, h) {
    const ctx = this.ctx;
    const a = this.params.q_barrier_width || 1.8;
    const v0 = this.params.q_barrier_height || 5.0;
    const e = this.params.q_particle_energy || 3.5;

    const cx = w * 0.5;
    const cy = h * 0.65;
    const bW = a * 40;
    const bH = (v0 / 10) * (h * 0.55);

    ctx.save();
    // Potential Energy Barrier Wall
    ctx.fillStyle = 'rgba(244, 63, 94, 0.25)';
    ctx.fillRect(cx - bW/2, cy - bH, bW, bH);
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 2;
    ctx.strokeRect(cx - bW/2, cy - bH, bW, bH);

    ctx.fillStyle = '#f43f5e';
    ctx.font = '12px ui-monospace, monospace';
    ctx.fillText(`Barrier V_0 = ${v0.toFixed(1)} eV`, cx - bW/2 + 5, cy - bH - 10);
    ctx.fillText(`Width a = ${a.toFixed(1)} nm`, cx - bW/2 + 5, cy - 10);

    // Particle Energy Level line
    const eY = cy - (e / 10) * (h * 0.55);
    ctx.strokeStyle = '#38bdf8';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(40, eY);
    ctx.lineTo(w - 40, eY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`Electron Energy E = ${e.toFixed(1)} eV`, 50, eY - 8);

    // Quantum Wavepacket Animation
    ctx.strokeStyle = '#00f2fe';
    ctx.lineWidth = 2.5;
    ctx.beginPath();

    const t = this.time * 6;
    for (let x = 40; x < w - 40; x += 3) {
      let amp = 25;
      let waveY = 0;
      if (x < cx - bW/2) {
        // Incident + Reflected
        waveY = Math.sin((x * 0.15) - t) * amp;
      } else if (x <= cx + bW/2) {
        // Exponential Decay inside barrier
        const decayFrac = (x - (cx - bW/2)) / bW;
        amp = 25 * Math.exp(-decayFrac * 3);
        waveY = Math.sin(t * 0.5) * amp;
      } else {
        // Tunnelled Transmitted wave
        const transAmp = 25 * Math.exp(-3);
        waveY = Math.sin((x * 0.15) - t) * transAmp;
      }
      if (x === 40) ctx.moveTo(x, eY + waveY);
      else ctx.lineTo(x, eY + waveY);
    }
    ctx.stroke();

    // Tunneling probability readout
    const prob = Math.exp(-2 * Math.sqrt(v0 - e) * a);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(w - 240, 30, 200, 75);
    ctx.strokeStyle = '#00f2fe';
    ctx.strokeRect(w - 240, 30, 200, 75);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px sans-serif';
    ctx.fillText('TUNNELING TRANSMISSION', w - 225, 48);
    ctx.fillStyle = '#00f2fe';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText(`T ≈ ${(prob * 100).toFixed(2)} %`, w - 225, 75);
    ctx.restore();
  }

  // 11. FOUR-BAR LINKAGE KINEMATICS
  renderFourBar(w, h) {
    const ctx = this.ctx;
    const a = this.params.fb_crank_a || 40;
    const b = this.params.fb_coupler_b || 120;
    const c = this.params.fb_rocker_c || 90;
    const d = this.params.fb_ground_d || 140;

    const scale = Math.min(1.5, (w * 0.45) / d);
    const o2 = { x: w * 0.35, y: h * 0.65 };
    const o4 = { x: o2.x + d * scale, y: o2.y };

    // Crank Angle
    const theta2 = this.time * 2.5;
    const aPt = {
      x: o2.x + a * scale * Math.cos(theta2),
      y: o2.y - a * scale * Math.sin(theta2)
    };

    // Rocker joint B via circle intersection between A (radius b) and O4 (radius c)
    const dx = o4.x - aPt.x;
    const dy = o4.y - aPt.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    let bPt = { x: o4.x, y: o4.y - c * scale };
    const rB = b * scale;
    const rC = c * scale;

    if (dist <= rB + rC && dist >= Math.abs(rB - rC)) {
      const aDist = (rB * rB - rC * rC + dist * dist) / (2 * dist);
      const hDist = Math.sqrt(Math.max(0, rB * rB - aDist * aDist));
      const midX = aPt.x + (aDist * dx) / dist;
      const midY = aPt.y + (aDist * dy) / dist;
      bPt = {
        x: midX - (hDist * dy) / dist,
        y: midY + (hDist * dx) / dist
      };
    }

    ctx.save();
    // Ground base
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(o2.x, o2.y);
    ctx.lineTo(o4.x, o4.y);
    ctx.stroke();

    // Crank A (Cyan)
    ctx.strokeStyle = '#00f2fe';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(o2.x, o2.y);
    ctx.lineTo(aPt.x, aPt.y);
    ctx.stroke();

    // Coupler B (Orange)
    ctx.strokeStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(aPt.x, aPt.y);
    ctx.lineTo(bPt.x, bPt.y);
    ctx.stroke();

    // Rocker C (Pink)
    ctx.strokeStyle = '#ec4899';
    ctx.beginPath();
    ctx.moveTo(o4.x, o4.y);
    ctx.lineTo(bPt.x, bPt.y);
    ctx.stroke();

    // Pin Joints
    ctx.fillStyle = '#f8fafc';
    [o2, o4, aPt, bPt].forEach(pt => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
      ctx.fill();
    });

    // Grashof test badge
    const sum_sl = Math.min(a, b, c, d) + Math.max(a, b, c, d);
    const sum_pq = (a + b + c + d) - sum_sl;
    const isGrashof = sum_sl <= sum_pq;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(30, 30, 240, 110);
    ctx.strokeStyle = isGrashof ? '#10b981' : '#f43f5e';
    ctx.strokeRect(30, 30, 240, 110);

    ctx.fillStyle = isGrashof ? '#10b981' : '#f43f5e';
    ctx.font = 'bold 12px ui-monospace, monospace';
    ctx.fillText(isGrashof ? '✓ GRASHOF (CRANK-ROCKER)' : '⚠️ NON-GRASHOF (TRIPLE-ROCKER)', 45, 52);
    ctx.font = '11px ui-monospace, monospace';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(`s + l = ${sum_sl.toFixed(1)} mm`, 45, 75);
    ctx.fillText(`p + q = ${sum_pq.toFixed(1)} mm`, 45, 95);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`Condition: s + l ≤ p + q`, 45, 115);
    ctx.restore();
  }

  // 12. PLANETARY GEARBOX & SLIDER-CRANK
  renderPlanetarySlider(w, h) {
    const ctx = this.ctx;
    const ns = this.params.pl_sun_teeth || 24;
    const nr = this.params.pl_ring_teeth || 72;
    const np = (nr - ns) / 2;

    const cx = w * 0.3;
    const cy = h * 0.5;
    const rRing = Math.min(130, h * 0.4);
    const rSun = rRing * (ns / nr);
    const rPlanet = (rRing - rSun) / 2;
    const rCarrier = (rSun + rRing) / 2;

    const sunAngle = this.time * 3;
    const carrierAngle = sunAngle / (1 + (nr / ns));

    ctx.save();
    // Outer Ring Gear (Stationary, Red Accent)
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, rRing, 0, Math.PI * 2);
    ctx.stroke();

    // Central Sun Gear (Cyan, Fast)
    ctx.fillStyle = 'rgba(0, 242, 254, 0.2)';
    ctx.strokeStyle = '#00f2fe';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, rSun, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 3 Orbiting Planets
    ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
    ctx.strokeStyle = '#f59e0b';
    for (let i = 0; i < 3; i++) {
      const pTheta = carrierAngle + (i * Math.PI * 2) / 3;
      const px = cx + rCarrier * Math.cos(pTheta);
      const py = cy + rCarrier * Math.sin(pTheta);
      ctx.beginPath();
      ctx.arc(px, py, rPlanet, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Slider-Crank on Right (45%)
    const sCX = w * 0.72;
    const sCY = h * 0.5;
    const crankR = 40;
    const rodL = 120;
    const cAngle = this.time * 4;

    const pinX = sCX + crankR * Math.cos(cAngle);
    const pinY = sCY + crankR * Math.sin(cAngle);
    const pistonX = sCX + crankR * Math.cos(cAngle) + Math.sqrt(rodL * rodL - Math.pow(crankR * Math.sin(cAngle), 2));

    // Crank
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sCX, sCY);
    ctx.lineTo(pinX, pinY);
    ctx.stroke();

    // Rod
    ctx.strokeStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(pinX, pinY);
    ctx.lineTo(pistonX, sCY);
    ctx.stroke();

    // Piston
    ctx.fillStyle = '#475569';
    ctx.fillRect(pistonX - 25, sCY - 20, 50, 40);
    ctx.strokeStyle = '#f8fafc';
    ctx.strokeRect(pistonX - 25, sCY - 20, 50, 40);
    ctx.restore();
  }

  // 13. VEHICLE DYNAMICS
  renderVehicleDynamics(w, h) {
    const ctx = this.ctx;
    const ax_g = this.params.veh_accel || -0.6;
    const mass = 1500;
    const wheelbase = this.params.veh_wheelbase || 2.70;
    const cg_h = this.params.veh_cg_h || 0.50;

    const deltaW = (mass * (ax_g * 9.81) * cg_h) / wheelbase;
    const wStatic = (mass * 9.81) / 2;
    const fLoad = wStatic - deltaW; // braking puts load on front
    const rLoad = wStatic + deltaW;

    const cx = w * 0.45;
    const cy = h * 0.55;
    const carL = 260;

    ctx.save();
    // Ground
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(30, cy + 40);
    ctx.lineTo(w - 30, cy + 40);
    ctx.stroke();

    // Body Pitch rotation
    const pitch = -ax_g * 0.08;
    ctx.translate(cx, cy);
    ctx.rotate(pitch);

    // Car Body
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(-carL/2, -45, carL, 55, 12);
    ctx.fill();
    ctx.stroke();

    // Wheels
    ctx.rotate(-pitch); // keep wheels upright
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#94a3b8';
    // Front wheel
    ctx.beginPath();
    ctx.arc(carL * 0.35, 30, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Rear wheel
    ctx.beginPath();
    ctx.arc(-carL * 0.35, 30, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Dynamic Normal Load Arrows
    const fArrow = Math.min(70, (fLoad / 15000) * 70);
    const rArrow = Math.min(70, (rLoad / 15000) * 70);

    ctx.strokeStyle = '#00f2fe';
    ctx.lineWidth = 3;
    // Front arrow
    ctx.beginPath();
    ctx.moveTo(carL * 0.35, 75);
    ctx.lineTo(carL * 0.35, 75 - fArrow);
    ctx.stroke();

    // Rear arrow
    ctx.strokeStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(-carL * 0.35, 75);
    ctx.lineTo(-carL * 0.35, 75 - rArrow);
    ctx.stroke();

    ctx.restore();

    // Telemetry Box
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(w - 240, 30, 210, 130);
    ctx.strokeStyle = '#38bdf8';
    ctx.strokeRect(w - 240, 30, 210, 130);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px sans-serif';
    ctx.fillText('DYNAMIC WEIGHT TRANSFER', w - 225, 50);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '13px ui-monospace, monospace';
    ctx.fillText(`Accel a_x: ${ax_g.toFixed(2)} g`, w - 225, 75);
    ctx.fillStyle = '#00f2fe';
    ctx.fillText(`Front Load: ${fLoad.toFixed(0)} N`, w - 225, 100);
    ctx.fillStyle = '#f59e0b';
    ctx.fillText(`Rear Load: ${rLoad.toFixed(0)} N`, w - 225, 125);
    ctx.restore();
  }

  // 14. MATERIALS TENSILE TEST & STRESS-STRAIN
  renderMaterialsTensile(w, h) {
    const ctx = this.ctx;
    const force = this.params.mat_force || 65;
    const diam = this.params.mat_diam || 16;
    const area = Math.PI * Math.pow(diam / 2, 2);
    const stress = (force * 1000) / area; // MPa

    const marginL = w * 0.45;
    const plotW = w - marginL - 40;
    const plotH = h - 80;

    ctx.save();
    // Dogbone Test Specimen on Left
    const spX = w * 0.2;
    const spY = h * 0.5;
    const necking = stress > 400 ? (stress - 400) * 0.04 : 0;

    ctx.fillStyle = '#64748b';
    ctx.fillRect(spX - 25, 40, 50, 40); // top grip
    ctx.fillRect(spX - 25, h - 80, 50, 40); // bottom grip

    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(spX - diam/2, 80);
    ctx.lineTo(spX - (diam/2 - necking), spY);
    ctx.lineTo(spX - diam/2, h - 80);
    ctx.lineTo(spX + diam/2, h - 80);
    ctx.lineTo(spX + (diam/2 - necking), spY);
    ctx.lineTo(spX + diam/2, 80);
    ctx.closePath();
    ctx.fill();

    // Pulling arrows
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(spX, 35);
    ctx.lineTo(spX, 15);
    ctx.moveTo(spX, h - 35);
    ctx.lineTo(spX, h - 15);
    ctx.stroke();

    // Stress-Strain Curve Right
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(marginL, 40, plotW, plotH);
    ctx.strokeStyle = '#334155';
    ctx.strokeRect(marginL, 40, plotW, plotH);

    // Curve
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(marginL, 40 + plotH);
    // Elastic region
    const elX = marginL + plotW * 0.25;
    const elY = 40 + plotH - plotH * 0.55;
    ctx.lineTo(elX, elY);
    // Yield plateau & hardening
    const utsX = marginL + plotW * 0.7;
    const utsY = 40 + plotH - plotH * 0.85;
    ctx.quadraticCurveTo(elX + 40, elY - 50, utsX, utsY);
    // Necking & fracture
    const fracX = marginL + plotW * 0.9;
    const fracY = 40 + plotH - plotH * 0.7;
    ctx.quadraticCurveTo(utsX + 40, utsY + 20, fracX, fracY);
    ctx.stroke();

    // Current operating point dot
    const fracStress = Math.min(1.0, stress / 600);
    const curPtX = marginL + fracStress * (plotW * 0.7);
    const curPtY = 40 + plotH - fracStress * (plotH * 0.85);

    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(curPtX, curPtY, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '12px ui-monospace, monospace';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(`σ = ${stress.toFixed(1)} MPa`, curPtX + 10, curPtY - 5);
    ctx.restore();
  }

  // 15. STATICS: BEAM SHEAR & MOMENT (SFD & BMD)
  renderStaticsBeam(w, h) {
    const ctx = this.ctx;
    const span = this.params.bm_length || 6.0;
    const pLoad = this.params.bm_load_p || 30;
    const aPos = this.params.bm_load_pos || 3.0;

    const bPos = span - aPos;
    const rB = (pLoad * aPos) / span;
    const rA = pLoad - rB;
    const mMax = rA * aPos;

    const bX = 60;
    const bW = w - 120;
    const topY = 70;

    ctx.save();
    // Beam Graphic
    ctx.fillStyle = '#334155';
    ctx.fillRect(bX, topY, bW, 14);
    ctx.strokeStyle = '#94a3b8';
    ctx.strokeRect(bX, topY, bW, 14);

    // Load Arrow
    const loadX = bX + (aPos / span) * bW;
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(loadX, topY - 45);
    ctx.lineTo(loadX, topY);
    ctx.stroke();
    ctx.fillStyle = '#f43f5e';
    ctx.font = 'bold 12px ui-monospace, monospace';
    ctx.fillText(`P = ${pLoad} kN`, loadX - 25, topY - 50);

    // Support Reactions
    ctx.strokeStyle = '#00f2fe';
    // R_A
    ctx.beginPath();
    ctx.moveTo(bX, topY + 45);
    ctx.lineTo(bX, topY + 14);
    ctx.stroke();
    ctx.fillText(`R_A = ${rA.toFixed(1)} kN`, bX - 10, topY + 60);

    // R_B
    ctx.beginPath();
    ctx.moveTo(bX + bW, topY + 45);
    ctx.lineTo(bX + bW, topY + 14);
    ctx.stroke();
    ctx.fillText(`R_B = ${rB.toFixed(1)} kN`, bX + bW - 60, topY + 60);

    // Shear Force Diagram (SFD) Middle
    const sfdY = h * 0.52;
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bX, sfdY);
    ctx.lineTo(bX + bW, sfdY);
    ctx.stroke();

    ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bX, sfdY);
    ctx.lineTo(bX, sfdY - (rA / 50) * 35);
    ctx.lineTo(loadX, sfdY - (rA / 50) * 35);
    ctx.lineTo(loadX, sfdY + (rB / 50) * 35);
    ctx.lineTo(bX + bW, sfdY + (rB / 50) * 35);
    ctx.lineTo(bX + bW, sfdY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.font = '11px ui-monospace, monospace';
    ctx.fillText('Shear Force V(x)', bX + 5, sfdY - 25);

    // Bending Moment Diagram (BMD) Bottom
    const bmdY = h * 0.82;
    ctx.strokeStyle = '#475569';
    ctx.beginPath();
    ctx.moveTo(bX, bmdY);
    ctx.lineTo(bX + bW, bmdY);
    ctx.stroke();

    ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bX, bmdY);
    ctx.lineTo(loadX, bmdY - (mMax / 100) * 45);
    ctx.lineTo(bX + bW, bmdY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f59e0b';
    ctx.fillText(`Max Moment M_max = ${mMax.toFixed(1)} kN·m`, bX + 5, bmdY - 35);
    ctx.restore();
  }

  // 16. CIVIL CONCRETE & COLUMN BUCKLING
  renderCivilBuckling(w, h) {
    const ctx = this.ctx;
    const colL = this.params.civ_col_len || 4.5;
    const kEnd = this.params.civ_col_end || 1.0;
    const loadP = this.params.civ_col_load || 450;

    const pcr = 671; // approximate for demo wide flange
    const isBuckled = loadP >= pcr;
    const bowAmp = isBuckled ? Math.min(45, (loadP - pcr) * 0.15 + 15) : 0;

    ctx.save();
    // Split View: Left Column Buckling (50%), Right RC Beam Section (50%)
    const colX = w * 0.25;
    const topY = 50;
    const botY = h - 60;

    // Column Line
    ctx.strokeStyle = isBuckled ? '#f43f5e' : '#38bdf8';
    ctx.lineWidth = 8;
    ctx.beginPath();
    for (let y = topY; y <= botY; y += 4) {
      const frac = (y - topY) / (botY - topY);
      const bow = Math.sin(frac * Math.PI) * bowAmp;
      if (y === topY) ctx.moveTo(colX + bow, y);
      else ctx.lineTo(colX + bow, y);
    }
    ctx.stroke();

    // Axial Load Arrow Down
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(colX, topY - 35);
    ctx.lineTo(colX, topY - 5);
    ctx.stroke();
    ctx.fillStyle = '#f43f5e';
    ctx.font = 'bold 12px ui-monospace, monospace';
    ctx.fillText(`P = ${loadP} kN`, colX - 35, topY - 40);

    // Concrete Beam Section Right
    const rcX = w * 0.7;
    const rcY = h * 0.45;
    const rcW = 100;
    const rcH = 150;

    ctx.fillStyle = '#334155';
    ctx.fillRect(rcX - rcW/2, rcY - rcH/2, rcW, rcH);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.strokeRect(rcX - rcW/2, rcY - rcH/2, rcW, rcH);

    // Compression block top (Red hatched)
    ctx.fillStyle = 'rgba(244, 63, 94, 0.4)';
    ctx.fillRect(rcX - rcW/2, rcY - rcH/2, rcW, 40);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '11px ui-monospace, monospace';
    ctx.fillText('Concrete C', rcX - 30, rcY - rcH/2 + 25);

    // Tension Rebar bottom (Cyan dots)
    ctx.fillStyle = '#00f2fe';
    [-25, 0, 25].forEach(dx => {
      ctx.beginPath();
      ctx.arc(rcX + dx, rcY + rcH/2 - 25, 7, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillText('Steel Rebar T', rcX - 38, rcY + rcH/2 - 5);
    ctx.restore();
  }

  // 17. SOIL MECHANICS & RETAINING WALL
  renderSoilMechanics(w, h) {
    const ctx = this.ctx;
    const wallH = this.params.soil_height || 5.0;
    const phi = this.params.soil_phi || 32;
    const ka = (1 - Math.sin((phi * Math.PI) / 180)) / (1 + Math.sin((phi * Math.PI) / 180));

    const wX = w * 0.45;
    const botY = h - 60;
    const topY = botY - Math.min(180, wallH * 32);

    ctx.save();
    // Soil Backfill
    ctx.fillStyle = '#33291e';
    ctx.fillRect(wX, topY, w - wX, botY - topY);

    // Concrete Retaining Wall
    ctx.fillStyle = '#64748b';
    ctx.fillRect(wX - 25, topY, 25, botY - topY);
    ctx.fillRect(wX - 60, botY, 120, 25); // footing base

    // Rankine Earth Pressure Triangle (Orange)
    ctx.fillStyle = 'rgba(245, 158, 11, 0.35)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(wX, topY);
    ctx.lineTo(wX + 110, botY);
    ctx.lineTo(wX, botY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '12px ui-monospace, monospace';
    ctx.fillText(`K_a = ${ka.toFixed(3)} (Rankine Active)`, wX + 25, topY + 40);
    ctx.fillText(`Overturning Thrust P_a`, wX + 35, botY - 20);
    ctx.restore();
  }

  // 18. PROJECTILE & ROCKET BALLISTICS
  renderProjectileRocket(w, h) {
    const ctx = this.ctx;
    const v0 = this.params.proj_v0 || 80;
    const th_deg = this.params.proj_angle || 35;
    const cd = this.params.proj_drag_cd !== undefined ? this.params.proj_drag_cd : 0.35;
    const th = (th_deg * Math.PI) / 180;

    const startX = 60;
    const groundY = h - 50;

    ctx.save();
    // Ground line
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, groundY);
    ctx.lineTo(w - 20, groundY);
    ctx.stroke();

    // Vacuum Parabola (Dotted Gold)
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    const g = 9.81;
    const totalT_vac = (2 * v0 * Math.sin(th)) / g;
    const maxR_vac = (v0 * v0 * Math.sin(2 * th)) / g;
    const scale = (w - 160) / maxR_vac;

    for (let t = 0; t <= totalT_vac; t += totalT_vac / 60) {
      const px = startX + (v0 * Math.cos(th) * t) * scale;
      const py = groundY - (v0 * Math.sin(th) * t - 0.5 * g * t * t) * scale;
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Realistic Trajectory with Quadratic Drag (Solid Cyan)
    ctx.strokeStyle = '#00f2fe';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    let simX = 0;
    let simY = 0;
    let vx = v0 * Math.cos(th);
    let vy = v0 * Math.sin(th);
    const dt = 0.05;
    const dragConst = cd * 0.008;

    for (let step = 0; step < 600; step++) {
      const vMag = Math.sqrt(vx * vx + vy * vy);
      const fd = dragConst * vMag * vMag;
      const ax = -fd * (vx / vMag);
      const ay = -g - fd * (vy / vMag);

      vx += ax * dt;
      vy += ay * dt;
      simX += vx * dt;
      simY += vy * dt;

      const px = startX + simX * scale;
      const py = groundY - simY * scale;

      if (step === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);

      if (simY < 0) break;
    }
    ctx.stroke();

    // Legend
    ctx.font = '12px ui-monospace, monospace';
    ctx.fillStyle = '#f59e0b';
    ctx.fillText('--- Vacuum (No Drag, Ideal Parabola)', 70, 40);
    ctx.fillStyle = '#00f2fe';
    ctx.fillText('━━━ Real Ballistics (Quadratic Air Drag)', 70, 60);
    ctx.restore();
  }

  // 19. PARTICLE PHYSICS: CYCLOTRON & DECAY
  renderParticleCyclotron(w, h) {
    const ctx = this.ctx;
    const b = this.params.pt_bfield || 1.8;
    const energy = this.params.pt_energy || 18;

    const cx = w * 0.35;
    const cy = h * 0.5;
    const rChamber = Math.min(130, h * 0.42);

    ctx.save();
    // Cyclotron Chamber Vacuum Ring
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, rChamber, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Two D-shaped Electrodes ("Dees")
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
    ctx.lineWidth = 2;
    // Left Dee
    ctx.beginPath();
    ctx.arc(cx - 5, cy, rChamber - 10, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();
    // Right Dee
    ctx.beginPath();
    ctx.arc(cx + 5, cy, rChamber - 10, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();

    // Spiraling Proton Path
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    const maxRadius = (energy / 50) * (rChamber - 15);
    const turns = 10;
    for (let theta = 0; theta < turns * Math.PI * 2; theta += 0.2) {
      const r = (theta / (turns * Math.PI * 2)) * maxRadius;
      const px = cx + r * Math.cos(theta + this.time * 4);
      const py = cy + r * Math.sin(theta + this.time * 4);
      if (theta === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Radioactive Decay Curve on Right
    const dX = w * 0.65;
    const dY = 50;
    const dW = w - dX - 40;
    const dH = h - 100;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(dX, dY, dW, dH);
    ctx.strokeStyle = '#334155';
    ctx.strokeRect(dX, dY, dW, dH);

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let px = 0; px < dW; px += 2) {
      const tNorm = px / dW * 3; // 3 half lives
      const nRemain = Math.pow(0.5, tNorm);
      const py = dY + dH - nRemain * (dH * 0.85);
      if (px === 0) ctx.moveTo(dX + px, py);
      else ctx.lineTo(dX + px, py);
    }
    ctx.stroke();

    ctx.fillStyle = '#10b981';
    ctx.font = '12px ui-monospace, monospace';
    ctx.fillText('Radioactive Decay N(t) = N_0 · (1/2)^{t / t_½}', dX + 15, dY + 25);
    ctx.restore();
  }
}

window.SimulationEngine = SimulationEngine;
