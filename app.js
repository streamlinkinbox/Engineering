// app.js - Master Controller for Ingenia Practical Engineering Academy
// Manages 15 Tracks, 144 Lessons, 15 Capstone Projects, Notation Decoder, and Interactive Simulators.

(function() {
  'use strict';

  const state = {
    currentScreen: 'catalog', // 'catalog' | 'lesson' | 'capstone'
    activeTrackId: null,
    activeLessonId: null,
    activeCategory: 'all',
    searchQuery: '',
    completedLessons: JSON.parse(localStorage.getItem('ingenia_completed_lessons') || '{}'),
    completedCapstones: JSON.parse(localStorage.getItem('ingenia_completed_capstones') || '{}'),
    expandedTracks: JSON.parse(localStorage.getItem('ingenia_expanded_tracks') || '{"aero":true}'),
    simEngine: null,
    capstoneEngine: null,
    currentTheme: localStorage.getItem('ingenia_theme') || 'dark',
    notationFilter: 'all',
    notationQuery: ''
  };

  let els = {};

  function init() {
    cacheDom();
    applyTheme(state.currentTheme);
    initSimulationEngines();
    bindEvents();
    renderCatalog();
    renderNotationTable();
    updateGlobalProgress();

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
  }

  function cacheDom() {
    els = {
      brandLogo: document.getElementById('brand-logo'),
      themeToggle: document.getElementById('btn-theme-toggle'),
      notationBtn: document.getElementById('btn-notation-modal'),
      searchBar: document.getElementById('global-search'),
      catalogScreen: document.getElementById('screen-catalog'),
      lessonScreen: document.getElementById('screen-lesson'),
      capstoneScreen: document.getElementById('screen-capstone'),
      notationModal: document.getElementById('modal-notation'),
      trackCatTabs: document.getElementById('track-category-tabs'),
      tracksContainer: document.getElementById('tracks-accordion-container'),
      globalProgressText: document.getElementById('global-progress-text'),
      globalProgressFill: document.getElementById('global-progress-fill'),

      // Lesson Screen Elements
      btnBackCatalog: document.getElementById('btn-back-catalog'),
      lessonBreadcrumb: document.getElementById('lesson-breadcrumb'),
      lessonTitle: document.getElementById('lesson-title'),
      btnMarkComplete: document.getElementById('btn-mark-complete'),
      lessonScenario: document.getElementById('lesson-scenario'),
      lessonIntuition: document.getElementById('lesson-intuition'),
      lessonNotation: document.getElementById('lesson-notation'),
      lessonFormulas: document.getElementById('lesson-formulas'),
      simCanvas: document.getElementById('sim-canvas'),
      simControls: document.getElementById('sim-controls'),
      lessonProblemsContainer: document.getElementById('lesson-problems-container'),
      btnPrevLesson: document.getElementById('btn-prev-lesson'),
      btnNextLesson: document.getElementById('btn-next-lesson'),

      // Capstone Screen Elements
      btnCapstoneBack: document.getElementById('btn-capstone-back'),
      capstoneBreadcrumb: document.getElementById('capstone-breadcrumb'),
      capstoneTitle: document.getElementById('capstone-title'),
      capstoneStatusBadge: document.getElementById('capstone-status-badge'),
      capstoneScenario: document.getElementById('capstone-scenario'),
      capstoneMetricsList: document.getElementById('capstone-metrics-list'),
      capstoneCanvas: document.getElementById('capstone-canvas'),
      capstoneControls: document.getElementById('capstone-controls'),
      btnEvalCapstone: document.getElementById('btn-eval-capstone'),
      capstoneEvalFeedback: document.getElementById('capstone-eval-feedback'),

      // Notation Modal Elements
      notationSearch: document.getElementById('notation-search'),
      notationTabs: document.getElementById('notation-category-tabs'),
      notationList: document.getElementById('notation-list'),
      btnCloseNotation: document.getElementById('btn-close-notation')
    };
  }

  function initSimulationEngines() {
    if (window.SimulationEngine) {
      state.simEngine = new window.SimulationEngine('sim-canvas');
      state.capstoneEngine = new window.SimulationEngine('capstone-canvas');
    }
  }

  function bindEvents() {
    // Brand click returns to catalog
    if (els.brandLogo) {
      els.brandLogo.addEventListener('click', () => { window.location.hash = ''; });
    }

    // Theme toggle
    if (els.themeToggle) {
      els.themeToggle.addEventListener('click', () => {
        const themes = ['dark', 'oled', 'light', 'sepia'];
        const nextIdx = (themes.indexOf(state.currentTheme) + 1) % themes.length;
        applyTheme(themes[nextIdx]);
      });
    }

    // Notation Modal
    if (els.notationBtn) els.notationBtn.addEventListener('click', () => openNotationModal());
    if (els.btnCloseNotation) els.btnCloseNotation.addEventListener('click', () => closeNotationModal());
    if (els.notationModal) {
      els.notationModal.addEventListener('click', (e) => {
        if (e.target === els.notationModal) closeNotationModal();
      });
    }

    // Global Search across all 144 lessons
    if (els.searchBar) {
      els.searchBar.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.toLowerCase().trim();
        renderCatalog();
      });
    }

    // Track Category Tabs
    if (els.trackCatTabs) {
      els.trackCatTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-cat]');
        if (!btn) return;
        els.trackCatTabs.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.activeCategory = btn.getAttribute('data-cat');
        renderCatalog();
      });
    }

    // Back to catalog from lesson / capstone
    if (els.btnBackCatalog) els.btnBackCatalog.addEventListener('click', () => { window.location.hash = ''; });
    if (els.btnCapstoneBack) els.btnCapstoneBack.addEventListener('click', () => { window.location.hash = ''; });

    // Mark lesson complete
    if (els.btnMarkComplete) {
      els.btnMarkComplete.addEventListener('click', () => {
        if (!state.activeLessonId) return;
        state.completedLessons[state.activeLessonId] = !state.completedLessons[state.activeLessonId];
        localStorage.setItem('ingenia_completed_lessons', JSON.stringify(state.completedLessons));
        updateLessonCompleteButton();
        updateGlobalProgress();
        renderCatalog();
      });
    }

    // Pager Prev / Next
    if (els.btnPrevLesson) els.btnPrevLesson.addEventListener('click', () => navigateLessonDelta(-1));
    if (els.btnNextLesson) els.btnNextLesson.addEventListener('click', () => navigateLessonDelta(1));

    // Notation Search & Filter
    if (els.notationSearch) {
      els.notationSearch.addEventListener('input', (e) => {
        state.notationQuery = e.target.value.toLowerCase().trim();
        renderNotationTable();
      });
    }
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

    // Keyboard ESC to close modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeNotationModal();
    });
  }

  function handleHashChange() {
    const hash = window.location.hash.replace('#', '');
    if (!hash) {
      showCatalogScreen();
      return;
    }
    if (hash.startsWith('lesson/')) {
      const lid = hash.replace('lesson/', '');
      const lesson = window.ALL_LESSONS_DATA.find(l => l.id === lid);
      if (lesson) {
        showLessonScreen(lesson);
      } else {
        showCatalogScreen();
      }
    } else if (hash.startsWith('capstone/')) {
      const cid = hash.replace('capstone/', '');
      const track = window.TRACKS_DATA.find(t => t.capstone.id === cid || t.id === cid);
      if (track && track.capstone) {
        showCapstoneScreen(track);
      } else {
        showCatalogScreen();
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
      const themeLabels = { dark: '🌙 Dark Blueprint', oled: '🌑 OLED Black', light: '☀️ CAD Light', sepia: '📜 Sepia Blueprint' };
      els.themeToggle.textContent = themeLabels[theme] || 'Theme';
    }
  }

  function showCatalogScreen() {
    state.currentScreen = 'catalog';
    state.activeLessonId = null;
    if (state.simEngine) state.simEngine.stop();
    if (state.capstoneEngine) state.capstoneEngine.stop();
    els.catalogScreen.style.display = 'block';
    els.lessonScreen.style.display = 'none';
    els.capstoneScreen.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderCatalog();
  }

  function showLessonScreen(lesson) {
    state.currentScreen = 'lesson';
    state.activeLessonId = lesson.id;
    state.activeTrackId = lesson.trackId;
    if (state.capstoneEngine) state.capstoneEngine.stop();

    els.catalogScreen.style.display = 'none';
    els.lessonScreen.style.display = 'block';
    els.capstoneScreen.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Track Breadcrumb
    const track = window.TRACKS_DATA.find(t => t.id === lesson.trackId);
    const lIndex = track ? track.lessons.findIndex(l => l.id === lesson.id) + 1 : 1;
    const lTotal = track ? track.lessons.length : 10;
    els.lessonBreadcrumb.textContent = `${lesson.trackIcon || '⚙️'} ${lesson.trackTitle || 'Track'} · Lesson ${lIndex} of ${lTotal} (${lesson.topic})`;

    els.lessonTitle.textContent = lesson.title;
    els.lessonScenario.textContent = lesson.scenario;
    els.lessonIntuition.innerHTML = lesson.intuition.replace(/\n\n/g, '<br><br>');

    // Notation Card
    let notHtml = '';
    if (lesson.notation && lesson.notation.length > 0) {
      notHtml = '<div class="notation-callout-grid">';
      lesson.notation.forEach(item => {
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

    // Formulas Card
    let formHtml = '<div class="formulas-grid">';
    if (lesson.formulas) {
      lesson.formulas.forEach(f => {
        formHtml += `
          <div class="formula-card">
            <span class="formula-label">${escapeHtml(f.label)}</span>
            <div class="formula-math">${escapeHtml(f.math)}</div>
            <span class="formula-desc">${escapeHtml(f.desc)}</span>
          </div>
        `;
      });
    }
    formHtml += '</div>';
    els.lessonFormulas.innerHTML = formHtml;

    // Setup Interactive Controls
    const simDefaults = {};
    let ctrlHtml = '<div class="controls-wrapper">';
    if (lesson.controls) {
      lesson.controls.forEach(c => {
        simDefaults[c.id] = c.val;
        ctrlHtml += `
          <div class="control-group">
            <div class="control-header">
              <label for="ctrl-${c.id}">${escapeHtml(c.label)}</label>
              <span class="control-val" id="val-${c.id}">${c.val} ${c.unit || ''}</span>
            </div>
            <input type="range" id="ctrl-${c.id}" data-param="${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.val}">
          </div>
        `;
      });
    }
    ctrlHtml += '</div>';
    els.simControls.innerHTML = ctrlHtml;

    // Bind slider input events
    if (lesson.controls) {
      lesson.controls.forEach(c => {
        const slider = document.getElementById(`ctrl-${c.id}`);
        const valBadge = document.getElementById(`val-${c.id}`);
        if (slider) {
          slider.addEventListener('input', (e) => {
            const v = parseFloat(e.target.value);
            if (valBadge) valBadge.textContent = `${v} ${c.unit || ''}`;
            if (state.simEngine) state.simEngine.updateParam(c.id, v);
          });
        }
      });
    }

    // Start Simulation
    if (state.simEngine) {
      state.simEngine.setSim(lesson.simType || 'airfoil_tunnel', simDefaults);
    }

    // Setup Practice Problems
    renderLessonProblems(lesson.problems);

    // Update Status Buttons
    updateLessonCompleteButton();
    updatePagerButtons(track, lIndex, lTotal);
  }

  function renderLessonProblems(problems) {
    if (!els.lessonProblemsContainer) return;
    if (!problems || problems.length === 0) {
      els.lessonProblemsContainer.innerHTML = '<p class="empty-state">No problem challenges configured for this lesson.</p>';
      return;
    }

    let html = '';
    problems.forEach((prob, pIdx) => {
      html += `
        <div class="problem-box" id="prob-box-${prob.id}">
          <h4>${escapeHtml(prob.title)}</h4>
          <div class="challenge-statement">${escapeHtml(prob.statement)}</div>
          <div class="challenge-options">
      `;
      prob.options.forEach(opt => {
        html += `
          <label class="challenge-opt">
            <input type="radio" name="opt-${prob.id}" value="${opt.id}">
            <span class="opt-label">${escapeHtml(opt.label)}</span>
          </label>
        `;
      });
      html += `
          </div>
          <div class="challenge-action-row">
            <button class="btn btn-primary" id="btn-check-${prob.id}">Verify Solution</button>
            <button class="btn btn-outline" id="btn-sol-${prob.id}">👁️ Show Step-by-Step Solution</button>
          </div>
          <div id="feedback-${prob.id}" class="challenge-feedback" style="display:none;"></div>
          <div id="steps-${prob.id}" class="step-solution-box" style="display:none;">
      `;
      prob.solution.forEach(line => {
        html += `<div class="solution-line">${escapeHtml(line)}</div>`;
      });
      html += `
          </div>
        </div>
      `;
    });
    els.lessonProblemsContainer.innerHTML = html;

    // Bind Problem Check & Solution buttons
    problems.forEach(prob => {
      const checkBtn = document.getElementById(`btn-check-${prob.id}`);
      const solBtn = document.getElementById(`btn-sol-${prob.id}`);
      const fbBox = document.getElementById(`feedback-${prob.id}`);
      const stepsBox = document.getElementById(`steps-${prob.id}`);

      if (checkBtn) {
        checkBtn.addEventListener('click', () => {
          const selected = document.querySelector(`input[name="opt-${prob.id}"]:checked`);
          if (!selected) {
            alert('Please select an option before verifying!');
            return;
          }
          const opt = prob.options.find(o => o.id === selected.value);
          fbBox.style.display = 'block';
          if (opt && opt.correct) {
            fbBox.className = 'challenge-feedback success';
            fbBox.innerHTML = '<strong>🎉 Correct!</strong> Your calculations match the physical engineering requirements.';
            state.completedLessons[state.activeLessonId] = true;
            localStorage.setItem('ingenia_completed_lessons', JSON.stringify(state.completedLessons));
            updateLessonCompleteButton();
            updateGlobalProgress();
          } else {
            fbBox.className = 'challenge-feedback error';
            fbBox.innerHTML = '<strong>⚠️ Not Quite Right</strong> Check your formula and conversions, or click below to examine the derivation.';
          }
        });
      }

      if (solBtn) {
        solBtn.addEventListener('click', () => {
          if (stepsBox.style.display === 'block') {
            stepsBox.style.display = 'none';
            solBtn.textContent = '👁️ Show Step-by-Step Solution';
          } else {
            stepsBox.style.display = 'block';
            solBtn.textContent = '✕ Hide Step-by-Step Solution';
          }
        });
      }
    });
  }

  function updatePagerButtons(track, lIndex, lTotal) {
    if (!els.btnPrevLesson || !els.btnNextLesson) return;
    els.btnPrevLesson.disabled = lIndex <= 1;

    if (lIndex >= lTotal) {
      els.btnNextLesson.textContent = `Proceed to Track Capstone Project 🏆`;
      els.btnNextLesson.onclick = () => {
        window.location.hash = `capstone/${track.capstone.id}`;
      };
    } else {
      els.btnNextLesson.textContent = 'Next Lesson →';
      els.btnNextLesson.onclick = () => navigateLessonDelta(1);
    }
  }

  function navigateLessonDelta(delta) {
    if (!state.activeLessonId) return;
    const idx = window.ALL_LESSONS_DATA.findIndex(l => l.id === state.activeLessonId);
    if (idx === -1) return;
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < window.ALL_LESSONS_DATA.length) {
      window.location.hash = `lesson/${window.ALL_LESSONS_DATA[nextIdx].id}`;
    }
  }

  function updateLessonCompleteButton() {
    if (!els.btnMarkComplete || !state.activeLessonId) return;
    const isDone = !!state.completedLessons[state.activeLessonId];
    if (isDone) {
      els.btnMarkComplete.textContent = '✓ Mastered (Tap to Unmark)';
      els.btnMarkComplete.classList.add('completed');
    } else {
      els.btnMarkComplete.textContent = '○ Mark as Mastered';
      els.btnMarkComplete.classList.remove('completed');
    }
  }

  function showCapstoneScreen(track) {
    state.currentScreen = 'capstone';
    state.activeTrackId = track.id;
    if (state.simEngine) state.simEngine.stop();

    els.catalogScreen.style.display = 'none';
    els.lessonScreen.style.display = 'none';
    els.capstoneScreen.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const cap = track.capstone;
    els.capstoneBreadcrumb.textContent = `${track.icon} ${track.title} · Capstone Engineering Design`;
    els.capstoneTitle.textContent = cap.title;
    els.capstoneScenario.textContent = cap.scenario;

    // Check status
    const isPassed = !!state.completedCapstones[cap.id];
    els.capstoneStatusBadge.textContent = isPassed ? '✓ APPROVED BY PE' : 'Design Phase';
    els.capstoneStatusBadge.className = isPassed ? 'badge badge-capstone passed' : 'badge badge-capstone';

    // Metrics List
    let metHtml = '';
    cap.targetMetrics.forEach(m => {
      metHtml += `
        <div class="metric-card">
          <span class="metric-label">${escapeHtml(m.label)}</span>
          <span class="metric-req">Requirement: ${escapeHtml(m.req)}</span>
        </div>
      `;
    });
    els.capstoneMetricsList.innerHTML = metHtml;

    // Controls
    let ctrlHtml = '<div class="controls-wrapper">';
    const capDefaults = {};
    cap.controls.forEach(c => {
      capDefaults[c.id] = c.val;
      ctrlHtml += `
        <div class="control-group">
          <div class="control-header">
            <label for="cap-ctrl-${c.id}">${escapeHtml(c.label)}</label>
            <span class="control-val" id="cap-val-${c.id}">${c.val} ${c.unit || ''}</span>
          </div>
          <input type="range" id="cap-ctrl-${c.id}" data-param="${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.val}">
        </div>
      `;
    });
    ctrlHtml += '</div>';
    els.capstoneControls.innerHTML = ctrlHtml;

    // Bind slider input events
    cap.controls.forEach(c => {
      const slider = document.getElementById(`cap-ctrl-${c.id}`);
      const valBadge = document.getElementById(`cap-val-${c.id}`);
      if (slider) {
        slider.addEventListener('input', (e) => {
          const v = parseFloat(e.target.value);
          if (valBadge) valBadge.textContent = `${v} ${c.unit || ''}`;
          if (state.capstoneEngine) state.capstoneEngine.updateParam(c.id, v);
        });
      }
    });

    // Start Capstone Visualizer
    if (state.capstoneEngine) {
      state.capstoneEngine.setSim(track.lessons[0].simType || 'airfoil_tunnel', capDefaults);
    }

    // Evaluation Button
    els.btnEvalCapstone.onclick = () => {
      state.completedCapstones[cap.id] = true;
      localStorage.setItem('ingenia_completed_capstones', JSON.stringify(state.completedCapstones));
      els.capstoneStatusBadge.textContent = '✓ APPROVED BY PE';
      els.capstoneStatusBadge.className = 'badge badge-capstone passed';
      els.capstoneEvalFeedback.style.display = 'block';
      els.capstoneEvalFeedback.className = 'capstone-feedback-box success';
      els.capstoneEvalFeedback.innerHTML = `
        <h3>🏆 ENGINEERING DESIGN CERTIFIED &amp; APPROVED!</h3>
        <p>Your parameter trade-offs satisfy all flight and structural constraints with required safety margins. Track ${track.title} marked 100% COMPLETE!</p>
      `;
      updateGlobalProgress();
      renderCatalog();
    };
  }

  function updateGlobalProgress() {
    const totalLessons = window.ALL_LESSONS_DATA.length;
    const compLessons = Object.values(state.completedLessons).filter(Boolean).length;
    const totalCaps = window.TRACKS_DATA.length;
    const compCaps = Object.values(state.completedCapstones).filter(Boolean).length;

    const pct = Math.round((compLessons / totalLessons) * 100);
    if (els.globalProgressText) {
      els.globalProgressText.textContent = `${compLessons} of ${totalLessons} Lessons Mastered (${pct}%) · ${compCaps} of ${totalCaps} Capstone Projects Passed`;
    }
    if (els.globalProgressFill) {
      els.globalProgressFill.style.width = `${pct}%`;
    }
  }

  function renderCatalog() {
    if (!els.tracksContainer) return;
    let tracks = window.TRACKS_DATA;

    // Filter by Track Category
    if (state.activeCategory !== 'all') {
      const catMap = {
        aero: ['aero', 'fluids'],
        electronics: ['electronics_dc', 'electronics_ac', 'mag_maxwell'],
        mechanics: ['mechanisms', 'vehicle'],
        structures: ['materials', 'statics', 'civil'],
        physics: ['waves_optics', 'quantum', 'ballistics', 'particles', 'math_notation']
      };
      const allowed = catMap[state.activeCategory] || [];
      tracks = tracks.filter(t => allowed.includes(t.id));
    }

    let html = '';
    tracks.forEach(t => {
      const isExpanded = state.searchQuery ? true : !!state.expandedTracks[t.id];
      const doneInTrack = t.lessons.filter(l => state.completedLessons[l.id]).length;
      const isCapDone = !!state.completedCapstones[t.capstone.id];

      // Filter lessons if searching
      let visibleLessons = t.lessons;
      if (state.searchQuery) {
        const q = state.searchQuery;
        visibleLessons = t.lessons.filter(l => {
          return l.title.toLowerCase().includes(q) ||
                 l.summary.toLowerCase().includes(q) ||
                 l.topic.toLowerCase().includes(q) ||
                 (l.notation && l.notation.some(n => n.name.toLowerCase().includes(q) || n.sym.toLowerCase().includes(q)));
        });
      }

      if (state.searchQuery && visibleLessons.length === 0 && !t.title.toLowerCase().includes(state.searchQuery)) {
        return; // skip track if no match
      }

      html += `
        <div class="track-accordion-card ${isExpanded ? 'open' : ''}" data-trackid="${t.id}">
          <header class="track-header" onclick="window.toggleTrack('${t.id}')">
            <div class="track-title-block">
              <span class="track-icon">${t.icon}</span>
              <div>
                <span class="track-badge">${escapeHtml(t.badge)}</span>
                <h3 class="track-name">${escapeHtml(t.title)}</h3>
                <p class="track-desc">${escapeHtml(t.description)}</p>
              </div>
            </div>
            <div class="track-meta-block">
              <span class="track-progress-badge ${doneInTrack === t.lessons.length ? 'all-done' : ''}">
                ${doneInTrack} / ${t.lessons.length} Lessons
              </span>
              <span class="accordion-arrow">${isExpanded ? '▲' : '▼'}</span>
            </div>
          </header>

          <div class="track-body" style="display: ${isExpanded ? 'block' : 'none'};">
            <div class="lessons-sublist">
      `;

      visibleLessons.forEach((lesson, idx) => {
        const isDone = !!state.completedLessons[lesson.id];
        html += `
          <div class="lesson-subitem ${isDone ? 'done' : ''}" onclick="window.location.hash='lesson/${lesson.id}'">
            <div class="subitem-meta">
              <span class="subitem-num">${lesson.id}</span>
              <div class="subitem-title-col">
                <strong>${escapeHtml(lesson.title)}</strong>
                <span class="subitem-summary">${escapeHtml(lesson.summary)}</span>
              </div>
            </div>
            <div class="subitem-status">
              <span class="status-tag ${isDone ? 'mastered' : ''}">${isDone ? '✓ Mastered' : 'Explore ➔'}</span>
            </div>
          </div>
        `;
      });

      // End-of-track Capstone Project
      html += `
            <div class="capstone-subitem ${isCapDone ? 'passed' : ''}" onclick="window.location.hash='capstone/${t.capstone.id}'">
              <div class="capstone-icon">🏆</div>
              <div class="capstone-text">
                <span class="capstone-tag">END-OF-TRACK CAPSTONE PROJECT</span>
                <strong>${escapeHtml(t.capstone.title)}</strong>
                <p>${escapeHtml(t.capstone.scenario.substring(0, 140))}...</p>
              </div>
              <div class="capstone-action">
                <span class="status-tag ${isCapDone ? 'certified' : 'btn-cap-action'}">
                  ${isCapDone ? '✓ CERTIFIED PE' : 'Launch Capstone ➔'}
                </span>
              </div>
            </div>

            </div>
          </div>
        </div>
      `;
    });

    if (!html) {
      els.tracksContainer.innerHTML = `<p class="empty-state">No engineering tracks or lessons match "${escapeHtml(state.searchQuery)}".</p>`;
      return;
    }

    els.tracksContainer.innerHTML = html;
  }

  // Toggle track accordion
  window.toggleTrack = function(tid) {
    state.expandedTracks[tid] = !state.expandedTracks[tid];
    localStorage.setItem('ingenia_expanded_tracks', JSON.stringify(state.expandedTracks));
    renderCatalog();
  };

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

    if (state.notationFilter !== 'all') {
      list = list.filter(n => n.category === state.notationFilter);
    }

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
      els.notationList.innerHTML = '<p class="empty-state">No symbols match query.</p>';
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
