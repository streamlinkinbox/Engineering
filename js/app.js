/**
 * AXIS Engineering - Core Application Controller
 * High-performance, zero-dependency engineering workbench.
 */

(function () {
  'use strict';

  // Consolidate all lessons
  const LESSONS_BY_TRACK = {
    electronics: typeof LESSONS_ELECTRONICS !== 'undefined' ? LESSONS_ELECTRONICS : [],
    mechanisms: typeof LESSONS_MECHANISMS !== 'undefined' ? LESSONS_MECHANISMS : [],
    aerodynamics: typeof LESSONS_AERODYNAMICS !== 'undefined' ? LESSONS_AERODYNAMICS : [],
    electromagnetism: typeof LESSONS_ELECTROMAGNETISM !== 'undefined' ? LESSONS_ELECTROMAGNETISM : [],
    waves_optics: typeof LESSONS_WAVES_OPTICS !== 'undefined' ? LESSONS_WAVES_OPTICS : [],
    quantum: typeof LESSONS_QUANTUM !== 'undefined' ? LESSONS_QUANTUM : [],
    math_notation: typeof LESSONS_MATH_NOTATION !== 'undefined' ? LESSONS_MATH_NOTATION : [],
    statics_materials: typeof LESSONS_STATICS_MATERIALS !== 'undefined' ? LESSONS_STATICS_MATERIALS : [],
    civil_engineering: typeof LESSONS_CIVIL_ENGINEERING !== 'undefined' ? LESSONS_CIVIL_ENGINEERING : [],
    dynamics_vehicles: typeof LESSONS_DYNAMICS_VEHICLES !== 'undefined' ? LESSONS_DYNAMICS_VEHICLES : []
  };

  const ALL_LESSONS = [];
  Object.values(LESSONS_BY_TRACK).forEach(list => {
    list.forEach(l => ALL_LESSONS.push(l));
  });

  // Application State
  const state = {
    currentTrackId: 'electronics',
    currentLessonId: ALL_LESSONS[0] ? ALL_LESSONS[0].id : null,
    theme: localStorage.getItem('axis_theme') || 'dark',
    completedLessons: new Set(JSON.parse(localStorage.getItem('axis_completed') || '[]')),
    simParams: {},
    isSimPlaying: false,
    animFrameId: null
  };

  // DOM Elements
  let dom = {};

  function init() {
    document.body.setAttribute('data-theme', state.theme);

    dom = {
      tracksNav: document.getElementById('tracks-nav-inner'),
      sidebarLessons: document.getElementById('sidebar-lessons'),
      sidebarTrackTitle: document.getElementById('sidebar-track-title'),
      lessonWorkspace: document.getElementById('lesson-workspace'),
      searchInput: document.getElementById('search-input'),
      searchResults: document.getElementById('search-results'),
      themeToggle: document.getElementById('btn-theme-toggle'),
      formulaModalBtn: document.getElementById('btn-formula-modal'),
      formulaModal: document.getElementById('formula-modal'),
      formulaModalClose: document.getElementById('modal-close-btn'),
      progressLabel: document.getElementById('progress-label')
    };

    renderTracksNav();
    bindGlobalEvents();

    // Check URL Hash for direct lesson navigation
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const match = ALL_LESSONS.find(l => l.id === hash);
      if (match) {
        state.currentTrackId = match.trackId;
        state.currentLessonId = match.id;
      }
    }

    selectTrack(state.currentTrackId, state.currentLessonId);
    updateProgressDisplay();
  }

  function bindGlobalEvents() {
    // Theme toggle
    if (dom.themeToggle) {
      dom.themeToggle.addEventListener('click', () => {
        const themes = ['dark', 'light', 'blueprint'];
        const nextIdx = (themes.indexOf(state.theme) + 1) % themes.length;
        state.theme = themes[nextIdx];
        document.body.setAttribute('data-theme', state.theme);
        localStorage.setItem('axis_theme', state.theme);
        triggerSimRender();
      });
    }

    // Formula sheet modal
    if (dom.formulaModalBtn && dom.formulaModal) {
      dom.formulaModalBtn.addEventListener('click', () => {
        renderFormulaModal();
        dom.formulaModal.classList.add('open');
      });
    }
    if (dom.formulaModalClose && dom.formulaModal) {
      dom.formulaModalClose.addEventListener('click', () => {
        dom.formulaModal.classList.remove('open');
      });
    }
    if (dom.formulaModal) {
      dom.formulaModal.addEventListener('click', (e) => {
        if (e.target === dom.formulaModal) dom.formulaModal.classList.remove('open');
      });
    }

    // Search bar
    if (dom.searchInput) {
      dom.searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();
        handleSearch(query);
      });
    }

    // Window resize triggers simulation redraw
    window.addEventListener('resize', () => {
      triggerSimRender();
    });
  }

  function renderTracksNav() {
    if (!dom.tracksNav) return;
    dom.tracksNav.innerHTML = '';

    TRACKS.forEach(track => {
      const btn = document.createElement('button');
      btn.className = `track-btn ${track.id === state.currentTrackId ? 'active' : ''}`;
      btn.dataset.trackId = track.id;
      btn.innerHTML = `
        <span class="track-icon">${getIcon(track.icon)}</span>
        <span>${track.name}</span>
        <span class="track-count">${LESSONS_BY_TRACK[track.id]?.length || 0}</span>
      `;
      btn.addEventListener('click', () => {
        selectTrack(track.id);
      });
      dom.tracksNav.appendChild(btn);
    });
  }

  function selectTrack(trackId, targetLessonId = null) {
    state.currentTrackId = trackId;
    const track = TRACKS.find(t => t.id === trackId);
    const lessons = LESSONS_BY_TRACK[trackId] || [];

    if (dom.sidebarTrackTitle && track) {
      dom.sidebarTrackTitle.textContent = track.name;
    }

    // Highlight active track button
    document.querySelectorAll('.track-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.trackId === trackId);
    });

    renderSidebarLessons(lessons);

    const initialLesson = targetLessonId
      ? lessons.find(l => l.id === targetLessonId) || lessons[0]
      : lessons[0];

    if (initialLesson) {
      selectLesson(initialLesson.id);
    }
  }

  function renderSidebarLessons(lessons) {
    if (!dom.sidebarLessons) return;
    dom.sidebarLessons.innerHTML = '';

    lessons.forEach(l => {
      const item = document.createElement('button');
      const isCompleted = state.completedLessons.has(l.id);
      item.className = `lesson-nav-item ${l.id === state.currentLessonId ? 'active' : ''} ${isCompleted ? 'completed' : ''}`;
      item.dataset.lessonId = l.id;
      item.innerHTML = `
        <span class="lesson-idx">${String(l.lessonNumber).padStart(2, '0')}</span>
        <div class="lesson-nav-info">
          <div class="lesson-nav-title">${l.title}</div>
          <div class="lesson-nav-desc">${l.spec}</div>
        </div>
        <span class="status-dot"></span>
      `;
      item.addEventListener('click', () => {
        selectLesson(l.id);
      });
      dom.sidebarLessons.appendChild(item);
    });
  }

  function selectLesson(lessonId) {
    const lesson = ALL_LESSONS.find(l => l.id === lessonId);
    if (!lesson) return;

    state.currentLessonId = lessonId;
    window.location.hash = lessonId;

    // Highlight active lesson in sidebar
    document.querySelectorAll('.lesson-nav-item').forEach(el => {
      el.classList.toggle('active', el.dataset.lessonId === lessonId);
    });

    // Reset default parameters for this simulation
    state.simParams = {};
    if (lesson.simulation && lesson.simulation.controls) {
      lesson.simulation.controls.forEach(c => {
        state.simParams[c.id] = c.default;
      });
    }

    renderLessonWorkspace(lesson);
  }

  function renderLessonWorkspace(lesson) {
    if (!dom.lessonWorkspace) return;

    const track = TRACKS.find(t => t.id === lesson.trackId);
    const trackLessons = LESSONS_BY_TRACK[lesson.trackId] || [];
    const currentIdx = trackLessons.findIndex(l => l.id === lesson.id);
    const prevLesson = currentIdx > 0 ? trackLessons[currentIdx - 1] : null;
    const nextLesson = currentIdx < trackLessons.length - 1 ? trackLessons[currentIdx + 1] : null;

    let controlsHtml = '';
    if (lesson.simulation && lesson.simulation.controls) {
      controlsHtml = lesson.simulation.controls.map(c => `
        <div class="control-item">
          <div class="control-label-row">
            <span class="control-name">${c.label}</span>
            <span class="control-val" id="val-${c.id}">${state.simParams[c.id]} ${c.unit || ''}</span>
          </div>
          <input type="range" class="control-slider" id="input-${c.id}"
            min="${c.min}" max="${c.max}" step="${c.step}" value="${state.simParams[c.id]}" />
        </div>
      `).join('');
    }

    let symbolsHtml = '';
    if (lesson.theory && lesson.theory.symbols) {
      symbolsHtml = lesson.theory.symbols.map(s => `
        <tr>
          <td class="symbol-col">${s.sym}</td>
          <td><strong>${s.name}</strong></td>
          <td class="unit-col">${s.unit}</td>
          <td>${s.desc}</td>
        </tr>
      `).join('');
    }

    let derivationHtml = '';
    if (lesson.problem && lesson.problem.derivation) {
      derivationHtml = lesson.problem.derivation.map(d => `
        <div class="derivation-step">
          <span class="step-label">${d.step}</span>
          <div class="step-math">${d.math}</div>
          <p class="step-desc">${d.desc}</p>
        </div>
      `).join('');
    }

    dom.lessonWorkspace.innerHTML = `
      <!-- LESSON HEADER METADATA -->
      <section class="lesson-meta-card">
        <div class="lesson-badge-row">
          <div class="track-badge">
            ${getIcon(track?.icon || 'formula')}
            <span>${track?.name || 'Engineering'} · Module ${lesson.lessonNumber}</span>
          </div>
          <div class="lesson-controls-top">
            <span class="badge-text" id="status-pill">${state.completedLessons.has(lesson.id) ? 'Completed' : 'In Progress'}</span>
          </div>
        </div>
        <h1 class="lesson-title">${lesson.title}</h1>
        <p class="lesson-subtitle">${lesson.subtitle}</p>
        <div class="lesson-spec-box">
          <div><span class="spec-label">Specification:</span> ${lesson.spec}</div>
          <div class="objective-text">${lesson.objective}</div>
        </div>
      </section>

      <!-- INTERACTIVE PHYSICS SIMULATION VIEWPORT -->
      <section class="sim-card">
        <div class="sim-header">
          <div class="sim-title-group">
            <span class="sim-title">Interactive Physical Simulation &amp; Dynamic Model</span>
            <span class="sim-badge">Mathematical Physics Engine</span>
          </div>
          <div class="sim-actions">
            <button class="sim-action-btn" id="btn-sim-reset">
              ${getIcon('reset')} <span>Reset</span>
            </button>
          </div>
        </div>
        <div class="sim-viewport">
          <canvas id="sim-canvas" class="sim-canvas"></canvas>
        </div>
        <div class="sim-controls-panel">
          ${controlsHtml}
        </div>
        <div class="telemetry-row" id="telemetry-row">
          <!-- Telemetry cells inserted dynamically -->
        </div>
      </section>

      <!-- GOVERNING LAWS & MATHEMATICAL FORMULATION -->
      <section class="theory-card">
        <div class="section-head">
          ${getIcon('formula')}
          <span>Governing Physical Laws &amp; Mathematical Formulation</span>
        </div>
        <div class="equation-block">
          ${lesson.theory.equation}
        </div>
        <div class="math-explanation">
          <p><strong>Physical Law:</strong> ${lesson.theory.law}</p>
          <p>${lesson.theory.explanation}</p>
          <p>${lesson.theory.deepDive || ''}</p>
        </div>
        <div class="symbol-table-wrapper">
          <table class="symbol-table">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Variable / Tensor</th>
                <th>SI Unit</th>
                <th>Physical Interpretation</th>
              </tr>
            </thead>
            <tbody>
              ${symbolsHtml}
            </tbody>
          </table>
        </div>
      </section>

      <!-- REAL-WORLD ENGINEERING PROBLEM SOLVING -->
      <section class="problem-card">
        <div class="section-head">
          ${getIcon('check_circle')}
          <span>Real-World Engineering Problem Solving</span>
        </div>
        <div class="problem-scenario">
          <p><strong>Engineering Context:</strong> ${lesson.problem.scenario}</p>
          <p class="problem-prompt">${lesson.problem.prompt}</p>
        </div>
        <div class="problem-interactive-row">
          <div class="answer-input-group">
            <input type="number" step="any" class="answer-input" id="answer-input" placeholder="Calculated value..." />
            <span class="answer-unit">${lesson.problem.unit}</span>
          </div>
          <button class="verify-btn" id="btn-verify-answer">Verify Solution</button>
          <button class="solution-toggle-btn" id="btn-toggle-solution">Show Detailed Engineering Derivation</button>
        </div>
        <div class="feedback-msg" id="problem-feedback"></div>
        <div class="derivation-box" id="derivation-drawer">
          ${derivationHtml}
        </div>
      </section>

      <!-- LESSON PAGING FOOTER -->
      <footer class="lesson-footer-nav">
        <button class="nav-paging-btn" id="btn-prev-lesson" ${!prevLesson ? 'disabled' : ''}>
          ${getIcon('chevron_left')}
          <span>${prevLesson ? `Previous: ${prevLesson.title}` : 'Beginning of Track'}</span>
        </button>
        <button class="nav-paging-btn" id="btn-next-lesson" ${!nextLesson ? 'disabled' : ''}>
          <span>${nextLesson ? `Next: ${nextLesson.title}` : 'Track Complete'}</span>
          ${getIcon('chevron_right')}
        </button>
      </footer>
    `;

    bindLessonEvents(lesson, prevLesson, nextLesson);
    triggerSimRender();
  }

  function bindLessonEvents(lesson, prevLesson, nextLesson) {
    // Attach slider events
    if (lesson.simulation && lesson.simulation.controls) {
      lesson.simulation.controls.forEach(c => {
        const slider = document.getElementById(`input-${c.id}`);
        const label = document.getElementById(`val-${c.id}`);
        if (slider) {
          slider.addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            state.simParams[c.id] = val;
            if (label) label.textContent = `${val} ${c.unit || ''}`;
            triggerSimRender();
          });
        }
      });
    }

    // Reset button
    const btnReset = document.getElementById('btn-sim-reset');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        if (lesson.simulation && lesson.simulation.controls) {
          lesson.simulation.controls.forEach(c => {
            state.simParams[c.id] = c.default;
            const slider = document.getElementById(`input-${c.id}`);
            const label = document.getElementById(`val-${c.id}`);
            if (slider) slider.value = c.default;
            if (label) label.textContent = `${c.default} ${c.unit || ''}`;
          });
          triggerSimRender();
        }
      });
    }

    // Problem verification
    const btnVerify = document.getElementById('btn-verify-answer');
    const answerInput = document.getElementById('answer-input');
    const feedback = document.getElementById('problem-feedback');

    if (btnVerify && answerInput && feedback) {
      btnVerify.addEventListener('click', () => {
        const userVal = parseFloat(answerInput.value);
        if (isNaN(userVal)) {
          feedback.className = 'feedback-msg incorrect';
          feedback.textContent = 'Please enter a valid numerical value.';
          return;
        }

        const target = lesson.problem.answer;
        const tol = lesson.problem.tolerance !== undefined ? lesson.problem.tolerance : 0.05 * Math.abs(target);
        const isCorrect = Math.abs(userVal - target) <= tol;

        if (isCorrect) {
          feedback.className = 'feedback-msg correct';
          feedback.innerHTML = `${getIcon('check_circle')} Verified Correct: ${userVal} ${lesson.problem.unit}. Engineering solution validated!`;
          state.completedLessons.add(lesson.id);
          localStorage.setItem('axis_completed', JSON.stringify([...state.completedLessons]));
          updateProgressDisplay();
          renderSidebarLessons(LESSONS_BY_TRACK[lesson.trackId] || []);
        } else {
          feedback.className = 'feedback-msg incorrect';
          feedback.innerHTML = `${getIcon('close')} Discrepancy: ${userVal} ${lesson.problem.unit} does not match target. Check formula derivations.`;
        }
      });
    }

    // Derivation drawer toggle
    const btnToggle = document.getElementById('btn-toggle-solution');
    const drawer = document.getElementById('derivation-drawer');
    if (btnToggle && drawer) {
      btnToggle.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('open');
        btnToggle.textContent = isOpen
          ? 'Hide Engineering Derivation'
          : 'Show Detailed Engineering Derivation';
      });
    }

    // Prev / Next lesson
    const btnPrev = document.getElementById('btn-prev-lesson');
    if (btnPrev && prevLesson) {
      btnPrev.addEventListener('click', () => selectLesson(prevLesson.id));
    }
    const btnNext = document.getElementById('btn-next-lesson');
    if (btnNext && nextLesson) {
      btnNext.addEventListener('click', () => selectLesson(nextLesson.id));
    }
  }

  function triggerSimRender() {
    const canvas = document.getElementById('sim-canvas');
    if (!canvas) return;

    const lesson = ALL_LESSONS.find(l => l.id === state.currentLessonId);
    if (!lesson || !lesson.simulation) return;

    const rendererName = lesson.simulation.renderer;
    const renderer = SIMULATIONS[rendererName];

    if (typeof renderer === 'function') {
      const telemetry = renderer.call(SIMULATIONS, canvas, state.simParams, state);
      updateTelemetry(telemetry);
    } else {
      // Fallback default grid render
      const { ctx, width, height } = SIMULATIONS.setupCanvas(canvas);
      SIMULATIONS.drawGrid(ctx, width, height, state.theme);
      ctx.fillStyle = state.theme === 'light' ? '#0f172a' : '#edf2f7';
      ctx.font = '12px JetBrains Mono';
      ctx.textAlign = 'center';
      ctx.fillText(`${lesson.title} — Active Simulation`, width / 2, height / 2);
    }
  }

  function updateTelemetry(telemetry) {
    const row = document.getElementById('telemetry-row');
    if (!row || !telemetry) return;

    row.innerHTML = Object.entries(telemetry).map(([label, val]) => `
      <div class="telemetry-cell">
        <span class="telemetry-label">${label}</span>
        <span class="telemetry-val highlight">${val}</span>
      </div>
    `).join('');
  }

  function updateProgressDisplay() {
    if (!dom.progressLabel) return;
    const total = ALL_LESSONS.length;
    const done = state.completedLessons.size;
    dom.progressLabel.textContent = `${done} / ${total} Solved`;
  }

  function handleSearch(query) {
    if (!dom.searchResults) return;

    if (!query) {
      dom.searchResults.style.display = 'none';
      dom.searchResults.innerHTML = '';
      return;
    }

    const matches = ALL_LESSONS.filter(l =>
      l.title.toLowerCase().includes(query) ||
      l.subtitle.toLowerCase().includes(query) ||
      l.spec.toLowerCase().includes(query) ||
      l.theory.law.toLowerCase().includes(query)
    ).slice(0, 8);

    if (matches.length === 0) {
      dom.searchResults.innerHTML = '<div class="search-item empty">No matching engineering lessons found.</div>';
      dom.searchResults.style.display = 'block';
      return;
    }

    dom.searchResults.innerHTML = matches.map(m => `
      <div class="search-item" data-lesson-id="${m.id}" data-track-id="${m.trackId}">
        <span class="search-item-track">${m.trackId.toUpperCase()}</span>
        <span class="search-item-title">${m.title}</span>
        <span class="search-item-sub">${m.subtitle}</span>
      </div>
    `).join('');

    dom.searchResults.style.display = 'block';

    dom.searchResults.querySelectorAll('.search-item').forEach(item => {
      item.addEventListener('click', () => {
        const lid = item.dataset.lessonId;
        const tid = item.dataset.trackId;
        dom.searchResults.style.display = 'none';
        dom.searchInput.value = '';
        selectTrack(tid, lid);
      });
    });
  }

  function renderFormulaModal() {
    const body = document.getElementById('formula-modal-body');
    if (!body) return;

    body.innerHTML = TRACKS.map(t => {
      const lessons = LESSONS_BY_TRACK[t.id] || [];
      const eqRows = lessons.map(l => `
        <div class="formula-sheet-row">
          <div class="formula-topic">${l.title}</div>
          <div class="formula-math">${l.theory.equation}</div>
        </div>
      `).join('');

      return `
        <div class="formula-track-block">
          <h3 class="formula-track-heading">${t.name}</h3>
          ${eqRows}
        </div>
      `;
    }).join('');
  }

  // Register Service Worker for offline PWA
  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Initialize on DOM Ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
