// app.js - Main Application Controller for Ingenia Engineering Academy

(function() {
  'use strict';

  // Application State
  const state = {
    currentScreen: 'catalog', // 'catalog' | 'lesson' | 'notation'
    activeLessonId: null,
    activeCategory: 'all',
    searchQuery: '',
    completedLessons: JSON.parse(localStorage.getItem('ingenia_completed') || '{}'),
    simEngine: null,
    currentTheme: localStorage.getItem('ingenia_theme') || 'dark',
    notationFilter: 'all',
    notationQuery: ''
  };

  // DOM Elements
  let els = {};

  function init() {
    cacheDom();
    applyTheme(state.currentTheme);
    initSimulationEngine();
    bindEvents();
    renderCatalog();
    renderNotationTable();
    updateProgressBadges();

    // Check hash URL routing
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
  }

  function cacheDom() {
    els = {
      app: document.getElementById('app'),
      themeToggle: document.getElementById('btn-theme-toggle'),
      notationBtn: document.getElementById('btn-notation-modal'),
      searchBar: document.getElementById('global-search'),
      catalogScreen: document.getElementById('screen-catalog'),
      lessonScreen: document.getElementById('screen-lesson'),
      notationModal: document.getElementById('modal-notation'),
      categoryTabs: document.getElementById('category-tabs'),
      lessonsGrid: document.getElementById('lessons-grid'),
      lessonHeader: document.getElementById('lesson-header'),
      lessonTitle: document.getElementById('lesson-title'),
      lessonBadge: document.getElementById('lesson-badge'),
      lessonScenario: document.getElementById('lesson-scenario'),
      lessonIntuition: document.getElementById('lesson-intuition'),
      lessonNotation: document.getElementById('lesson-notation'),
      lessonFormulas: document.getElementById('lesson-formulas'),
      simCanvas: document.getElementById('sim-canvas'),
      simControls: document.getElementById('sim-controls'),
      challengeQuestion: document.getElementById('challenge-question'),
      challengeOptions: document.getElementById('challenge-options'),
      btnCheckAnswer: document.getElementById('btn-check-answer'),
      challengeFeedback: document.getElementById('challenge-feedback'),
      btnToggleSolution: document.getElementById('btn-toggle-solution'),
      stepByStepContainer: document.getElementById('step-by-step-solution'),
      calculatorContainer: document.getElementById('custom-calculator'),
      btnPrevLesson: document.getElementById('btn-prev-lesson'),
      btnNextLesson: document.getElementById('btn-next-lesson'),
      btnBackToCatalog: document.getElementById('btn-back-catalog'),
      btnMarkComplete: document.getElementById('btn-mark-complete'),
      progressText: document.getElementById('global-progress-text'),
      progressFill: document.getElementById('global-progress-fill'),
      notationList: document.getElementById('notation-list'),
      notationSearch: document.getElementById('notation-search'),
      notationTabs: document.getElementById('notation-category-tabs'),
      btnCloseNotation: document.getElementById('btn-close-notation')
    };
  }

  function initSimulationEngine() {
    if (window.SimulationEngine) {
      state.simEngine = new window.SimulationEngine('sim-canvas');
    }
  }

  function bindEvents() {
    // Theme Toggle
    if (els.themeToggle) {
      els.themeToggle.addEventListener('click', () => {
        const themes = ['dark', 'oled', 'light', 'sepia'];
        const nextIdx = (themes.indexOf(state.currentTheme) + 1) % themes.length;
        applyTheme(themes[nextIdx]);
      });
    }

    // Notation Modal Open / Close
    if (els.notationBtn) {
      els.notationBtn.addEventListener('click', () => openNotationModal());
    }
    if (els.btnCloseNotation) {
      els.btnCloseNotation.addEventListener('click', () => closeNotationModal());
    }
    if (els.notationModal) {
      els.notationModal.addEventListener('click', (e) => {
        if (e.target === els.notationModal) closeNotationModal();
      });
    }

    // Global Search
    if (els.searchBar) {
      els.searchBar.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.toLowerCase().trim();
        renderCatalog();
      });
    }

    // Category Tabs
    if (els.categoryTabs) {
      els.categoryTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-cat]');
        if (!btn) return;
        els.categoryTabs.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.activeCategory = btn.getAttribute('data-cat');
        renderCatalog();
      });
    }

    // Back to Catalog
    if (els.btnBackToCatalog) {
      els.btnBackToCatalog.addEventListener('click', () => {
        window.location.hash = '';
      });
    }

    // Mark Complete
    if (els.btnMarkComplete) {
      els.btnMarkComplete.addEventListener('click', () => {
        if (!state.activeLessonId) return;
        state.completedLessons[state.activeLessonId] = !state.completedLessons[state.activeLessonId];
        localStorage.setItem('ingenia_completed', JSON.stringify(state.completedLessons));
        updateLessonCompleteBtn();
        updateProgressBadges();
        renderCatalog();
      });
    }

    // Prev / Next Lesson
    if (els.btnPrevLesson) {
      els.btnPrevLesson.addEventListener('click', () => navigateLessonDelta(-1));
    }
    if (els.btnNextLesson) {
      els.btnNextLesson.addEventListener('click', () => navigateLessonDelta(1));
    }

    // Solution toggle button
    if (els.btnToggleSolution) {
      els.btnToggleSolution.addEventListener('click', () => {
        if (els.stepByStepContainer.style.display === 'block') {
          els.stepByStepContainer.style.display = 'none';
          els.btnToggleSolution.textContent = '👁️ Show Step-by-Step Solution & Pitfalls';
        } else {
          els.stepByStepContainer.style.display = 'block';
          els.btnToggleSolution.textContent = '✕ Hide Step-by-Step Solution';
        }
      });
    }

    // Notation Modal Search
    if (els.notationSearch) {
      els.notationSearch.addEventListener('input', (e) => {
        state.notationQuery = e.target.value.toLowerCase().trim();
        renderNotationTable();
      });
    }

    // Notation Modal Category Filter
    if (els.notationTabs) {
      els.notationTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-notcat]');
        if (!btn) return;
        els.notationTabs.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.notationFilter = btn.getAttribute('data-notcat');
        renderNotationTable();
      });
    }

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeNotationModal();
      }
    });
  }

  function handleHashChange() {
    const hash = window.location.hash.replace('#', '');
    if (!hash) {
      showCatalog();
      return;
    }
    if (hash.startsWith('lesson/')) {
      const lessonId = hash.replace('lesson/', '');
      const lesson = window.LESSONS_DATA.find(l => l.id === lessonId);
      if (lesson) {
        showLesson(lesson);
      } else {
        showCatalog();
      }
    } else if (hash === 'notation') {
      openNotationModal();
    }
  }

  function applyTheme(theme) {
    state.currentTheme = theme;
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('ingenia_theme', theme);
    if (els.themeToggle) {
      const themeIcons = { dark: '🌙 Dark Blueprint', oled: '🌑 OLED Black', light: '☀️ CAD Light', sepia: '📜 Sepia Blueprint' };
      els.themeToggle.textContent = themeIcons[theme] || 'Theme';
    }
  }

  function showCatalog() {
    state.currentScreen = 'catalog';
    state.activeLessonId = null;
    if (state.simEngine) state.simEngine.stop();
    els.catalogScreen.style.display = 'block';
    els.lessonScreen.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showLesson(lesson) {
    state.currentScreen = 'lesson';
    state.activeLessonId = lesson.id;
    els.catalogScreen.style.display = 'none';
    els.lessonScreen.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Populate Lesson Info
    els.lessonTitle.textContent = lesson.title;
    els.lessonBadge.textContent = `${lesson.discipline} · ${lesson.badge}`;
    els.lessonScenario.textContent = lesson.realWorldHook;
    els.lessonIntuition.innerHTML = lesson.physicsIntuition.replace(/\n\n/g, '<br><br>');

    // Populate Notation Breakdown
    let notHtml = '';
    if (lesson.notationDecoder && lesson.notationDecoder.length > 0) {
      notHtml = '<div class="notation-callout-grid">';
      lesson.notationDecoder.forEach(item => {
        notHtml += `
          <div class="notation-callout-item">
            <span class="symbol-badge">${escapeHtml(item.sym)}</span>
            <div class="symbol-meta">
              <strong>${escapeHtml(item.name)}</strong>
              <p>${escapeHtml(item.meaning)}</p>
            </div>
          </div>
        `;
      });
      notHtml += '</div>';
    }
    els.lessonNotation.innerHTML = notHtml;

    // Populate Key Formulas
    let formHtml = '<div class="formulas-grid">';
    lesson.keyFormulas.forEach(f => {
      formHtml += `
        <div class="formula-card">
          <span class="formula-label">${escapeHtml(f.label)}</span>
          <div class="formula-math">${escapeHtml(f.formula)}</div>
          <span class="formula-desc">${escapeHtml(f.desc)}</span>
        </div>
      `;
    });
    formHtml += '</div>';
    els.lessonFormulas.innerHTML = formHtml;

    // Setup Simulation Controls
    const simDefaults = {};
    let ctrlHtml = '<div class="controls-wrapper">';
    lesson.controls.forEach(c => {
      simDefaults[c.id] = c.val;
      ctrlHtml += `
        <div class="control-group">
          <div class="control-header">
            <label for="ctrl-${c.id}">${escapeHtml(c.label)}</label>
            <span class="control-val" id="val-${c.id}">${formatControlVal(c.val, c.unit, c.format)}</span>
          </div>
          <input type="range" id="ctrl-${c.id}" data-param="${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.val}">
        </div>
      `;
    });
    ctrlHtml += '</div>';
    els.simControls.innerHTML = ctrlHtml;

    // Bind slider inputs
    lesson.controls.forEach(c => {
      const slider = document.getElementById(`ctrl-${c.id}`);
      const valBadge = document.getElementById(`val-${c.id}`);
      if (slider) {
        slider.addEventListener('input', (e) => {
          const v = parseFloat(e.target.value);
          if (valBadge) valBadge.textContent = formatControlVal(v, c.unit, c.format);
          if (state.simEngine) state.simEngine.updateParam(c.id, v);
        });
      }
    });

    // Start simulation
    if (state.simEngine) {
      state.simEngine.setSim(lesson.simType, simDefaults);
    }

    // Setup Challenge Question
    renderChallenge(lesson.challenge);

    // Setup Engineering Design Calculator
    renderCalculator(lesson.calculator);

    // Update Completion & Nav buttons
    updateLessonCompleteBtn();
  }

  function formatControlVal(val, unit, format) {
    if (format === 'val_k') {
      return (val / 1000).toFixed(1) + ' k' + unit;
    }
    return val + ' ' + (unit || '');
  }

  function renderChallenge(ch) {
    if (!ch) {
      els.challengeQuestion.innerHTML = '<p>No problem scenario available.</p>';
      return;
    }
    els.challengeQuestion.textContent = ch.question;
    els.challengeFeedback.style.display = 'none';
    els.stepByStepContainer.style.display = 'none';
    els.btnToggleSolution.textContent = '👁️ Show Step-by-Step Solution & Pitfalls';

    let optHtml = '';
    ch.options.forEach((opt, idx) => {
      optHtml += `
        <label class="challenge-opt">
          <input type="radio" name="challenge-opt" value="${opt.id}">
          <span class="opt-label">${escapeHtml(opt.label)}</span>
        </label>
      `;
    });
    els.challengeOptions.innerHTML = optHtml;

    // Reset Check Answer Button
    els.btnCheckAnswer.onclick = () => {
      const selected = document.querySelector('input[name="challenge-opt"]:checked');
      if (!selected) {
        alert('Please select an answer option first!');
        return;
      }
      const chosenOpt = ch.options.find(o => o.id === selected.value);
      els.challengeFeedback.style.display = 'block';
      if (chosenOpt && chosenOpt.correct) {
        els.challengeFeedback.className = 'challenge-feedback success';
        els.challengeFeedback.innerHTML = `
          <strong>🎉 Correct Solution!</strong>
          <p>Great job! Your calculations match the physical engineering requirements.</p>
        `;
        // Mark lesson completed
        state.completedLessons[state.activeLessonId] = true;
        localStorage.setItem('ingenia_completed', JSON.stringify(state.completedLessons));
        updateLessonCompleteBtn();
        updateProgressBadges();
      } else {
        els.challengeFeedback.className = 'challenge-feedback error';
        els.challengeFeedback.innerHTML = `
          <strong>⚠️ Not Quite Right</strong>
          <p>Double-check your formulas and unit conversions, or click below to examine the full step-by-step solution derivation.</p>
        `;
      }
    };

    // Render Step-by-Step Solution
    let solHtml = '<div class="solution-steps">';
    ch.stepByStepSolution.forEach(line => {
      solHtml += `<div class="solution-line">${escapeHtml(line)}</div>`;
    });
    if (ch.pitfallTip) {
      solHtml += `
        <div class="pitfall-box">
          <strong>⚠️ Engineering Rule of Thumb & Critical Trap:</strong>
          <p>${escapeHtml(ch.pitfallTip)}</p>
        </div>
      `;
    }
    solHtml += '</div>';
    els.stepByStepContainer.innerHTML = solHtml;
  }

  function renderCalculator(calc) {
    if (!calc) {
      els.calculatorContainer.innerHTML = '';
      return;
    }
    let html = `
      <div class="calc-box">
        <h4>⚡ ${escapeHtml(calc.title)}</h4>
        <div class="calc-fields-grid">
    `;
    calc.fields.forEach(f => {
      html += `
        <div class="calc-field">
          <label for="calc-in-${f.id}">${escapeHtml(f.label)}</label>
          <input type="number" id="calc-in-${f.id}" value="${f.default}" step="any">
        </div>
      `;
    });
    html += `
        </div>
        <button class="btn btn-primary" id="btn-run-calc" style="margin-top: 15px;">Calculate Engineering Specs</button>
        <div class="calc-results" id="calc-results-output"></div>
      </div>
    `;
    els.calculatorContainer.innerHTML = html;

    const runBtn = document.getElementById('btn-run-calc');
    const outBox = document.getElementById('calc-results-output');

    const executeCalc = () => {
      try {
        const inputVals = {};
        calc.fields.forEach(f => {
          const inp = document.getElementById(`calc-in-${f.id}`);
          inputVals[f.id] = parseFloat(inp.value) || 0;
        });
        const evalFn = eval(calc.compute);
        const results = evalFn(inputVals);
        let resHtml = '<div class="calc-res-grid">';
        results.forEach(r => {
          resHtml += `
            <div class="calc-res-item">
              <span class="calc-res-label">${escapeHtml(r.label)}</span>
              <span class="calc-res-val">${escapeHtml(r.val)}</span>
            </div>
          `;
        });
        resHtml += '</div>';
        outBox.innerHTML = resHtml;
      } catch (err) {
        outBox.innerHTML = `<p style="color: #f43f5e">Calculation error: ${err.message}</p>`;
      }
    };

    if (runBtn) runBtn.addEventListener('click', executeCalc);
    executeCalc(); // run initially with defaults
  }

  function updateLessonCompleteBtn() {
    if (!els.btnMarkComplete || !state.activeLessonId) return;
    const isDone = !!state.completedLessons[state.activeLessonId];
    if (isDone) {
      els.btnMarkComplete.textContent = '✓ Completed (Tap to Unmark)';
      els.btnMarkComplete.classList.add('completed');
    } else {
      els.btnMarkComplete.textContent = '○ Mark as Mastered';
      els.btnMarkComplete.classList.remove('completed');
    }
  }

  function updateProgressBadges() {
    const total = window.LESSONS_DATA.length;
    const completedCount = Object.values(state.completedLessons).filter(Boolean).length;
    const pct = Math.round((completedCount / total) * 100);

    if (els.progressText) {
      els.progressText.textContent = `${completedCount} of ${total} Mastered (${pct}%)`;
    }
    if (els.progressFill) {
      els.progressFill.style.width = `${pct}%`;
    }
  }

  function navigateLessonDelta(delta) {
    if (!state.activeLessonId) return;
    const idx = window.LESSONS_DATA.findIndex(l => l.id === state.activeLessonId);
    if (idx === -1) return;
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < window.LESSONS_DATA.length) {
      window.location.hash = `lesson/${window.LESSONS_DATA[nextIdx].id}`;
    }
  }

  function renderCatalog() {
    if (!els.lessonsGrid) return;
    let list = window.LESSONS_DATA;

    // Filter by Category
    if (state.activeCategory !== 'all') {
      list = list.filter(l => l.category === state.activeCategory);
    }

    // Filter by Search Query
    if (state.searchQuery) {
      const q = state.searchQuery;
      list = list.filter(l => {
        return l.title.toLowerCase().includes(q) ||
               l.discipline.toLowerCase().includes(q) ||
               l.summary.toLowerCase().includes(q) ||
               (l.notationDecoder && l.notationDecoder.some(n => n.name.toLowerCase().includes(q) || n.sym.toLowerCase().includes(q))) ||
               (l.keyFormulas && l.keyFormulas.some(f => f.formula.toLowerCase().includes(q) || f.label.toLowerCase().includes(q)));
      });
    }

    if (list.length === 0) {
      els.lessonsGrid.innerHTML = `
        <div class="empty-state">
          <p>No engineering modules match your search filter "${escapeHtml(state.searchQuery)}".</p>
        </div>
      `;
      return;
    }

    let html = '';
    list.forEach(lesson => {
      const isDone = !!state.completedLessons[lesson.id];
      html += `
        <div class="lesson-card ${isDone ? 'done' : ''}" data-id="${lesson.id}">
          <div class="card-top">
            <span class="card-badge">${escapeHtml(lesson.discipline)}</span>
            <span class="card-status ${isDone ? 'done' : ''}">${isDone ? '✓ Mastered' : 'Explore'}</span>
          </div>
          <h3 class="card-title">${escapeHtml(lesson.title)}</h3>
          <p class="card-summary">${escapeHtml(lesson.summary)}</p>
          <div class="card-footer">
            <span class="card-formulas">${lesson.keyFormulas ? lesson.keyFormulas.length : 0} Core Equations</span>
            <button class="btn btn-outline btn-sm">Launch Lesson ➔</button>
          </div>
        </div>
      `;
    });
    els.lessonsGrid.innerHTML = html;

    // Card click events
    els.lessonsGrid.querySelectorAll('.lesson-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-id');
        window.location.hash = `lesson/${id}`;
      });
    });
  }

  function openNotationModal() {
    if (els.notationModal) {
      els.notationModal.classList.add('open');
      renderNotationTable();
    }
  }

  function closeNotationModal() {
    if (els.notationModal) {
      els.notationModal.classList.remove('open');
      if (window.location.hash === '#notation') {
        window.location.hash = state.activeLessonId ? `lesson/${state.activeLessonId}` : '';
      }
    }
  }

  function renderNotationTable() {
    if (!els.notationList) return;
    let list = window.NOTATION_DATA || [];

    // Category filter
    if (state.notationFilter !== 'all') {
      list = list.filter(n => n.category === state.notationFilter);
    }

    // Search query
    if (state.notationQuery) {
      const q = state.notationQuery;
      list = list.filter(n => {
        return n.name.toLowerCase().includes(q) ||
               n.symbol.toLowerCase().includes(q) ||
               (n.audioHint && n.audioHint.toLowerCase().includes(q)) ||
               n.meanings.some(m => m.domain.toLowerCase().includes(q) || m.meaning.toLowerCase().includes(q));
      });
    }

    if (list.length === 0) {
      els.notationList.innerHTML = '<p class="empty-state">No mathematical symbols found matching query.</p>';
      return;
    }

    let html = '';
    list.forEach(item => {
      html += `
        <div class="notation-entry-card">
          <div class="symbol-display">
            <span class="sym-large">${escapeHtml(item.symbol)}</span>
            <span class="sym-name">${escapeHtml(item.name)}</span>
            <span class="sym-pronounce">🔊 "${escapeHtml(item.audioHint || '')}"</span>
          </div>
          <div class="symbol-details">
            <div class="meaning-list">
      `;
      item.meanings.forEach(m => {
        html += `
          <div class="meaning-item">
            <span class="domain-tag">${escapeHtml(m.domain)}:</span>
            <span class="meaning-text">${escapeHtml(m.meaning)}</span>
            <span class="unit-tag">[SI: ${escapeHtml(m.unit)}]</span>
          </div>
        `;
      });
      html += `
            </div>
            ${item.example ? `<div class="example-box"><code>${escapeHtml(item.example)}</code></div>` : ''}
          </div>
        </div>
      `;
    });
    els.notationList.innerHTML = html;
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Self Initialization
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
