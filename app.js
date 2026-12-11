(() => {
  const STORAGE_KEY = 'conecta_empleo_ux_v2';

  const INITIAL_JOBS = [
    {
      id: 'job-1',
      title: 'Asistente de Tienda y Caja POS',
      company: 'Minimarket & Café Killa',
      ruc: '20608491231',
      district: 'San Miguel',
      address: 'Av. La Marina 2410, San Miguel',
      modality: 'Presencial',
      category: 'Comercio y Ventas',
      salary: 'S/ 1,350 / mes',
      schedule: 'Lun a Sáb · 8:00 a.m. - 4:30 p.m.',
      immediate: true,
      description:
        'Buscamos una persona amable y puntual para atención en mostrador, cobro con POS y reposición básica de productos en tienda de barrio.',
      requirements: [
        'Secundaria completa o estudios técnicos en curso.',
        'Trato cordial y disposición para aprender sistema de caja.',
        'Residir cerca de San Miguel o distritos aledaños.'
      ],
      benefits: ['Planilla Mype desde el primer día', 'Bono mensual por puntualidad', 'Refrigerio cubierto']
    },
    {
      id: 'job-2',
      title: 'Soporte Técnico y Catálogo Web',
      company: 'Soluciones Digitales Andina E.I.R.L.',
      ruc: '20604519874',
      district: 'Miraflores',
      address: 'Calle Schell 343, Of. 402, Miraflores',
      modality: 'Híbrido',
      category: 'Tecnología y Soporte',
      salary: 'S/ 1,800 / mes',
      schedule: 'Lun a Vie · 9:00 a.m. - 6:00 p.m.',
      immediate: true,
      description:
        'Apoyo en mantenimiento preventivo de equipos de oficina, atención remota a clientes y actualización de productos en tienda virtual.',
      requirements: [
        'Estudiante o egresado técnico/universitario en Sistemas o Computación.',
        'Conocimientos básicos de redes, Windows y hojas de cálculo.',
        'Comunicación clara para guiar a usuarios no técnicos.'
      ],
      benefits: ['2 días de trabajo remoto a la semana', 'Capacitación certificada', 'Planilla Mype']
    },
    {
      id: 'job-3',
      title: 'Barista y Atención en Salón',
      company: 'Tostaduría El Cafetal',
      ruc: '20609123450',
      district: 'Santiago de Surco',
      address: 'Av. Caminos del Inca 1120, Surco',
      modality: 'Part-Time',
      category: 'Gastronomía',
      salary: 'S/ 750 / mes + propinas',
      schedule: 'Mar a Dom · 3:00 p.m. - 7:30 p.m.',
      immediate: false,
      description:
        'Preparación de bebidas a base de café peruano de especialidad, servicio en mesa y mantenimiento del área de barra.',
      requirements: [
        'Experiencia previa de 3 meses en cafetería o atención al público.',
        'Carnet de sanidad vigente o disponibilidad para tramitarlo.',
        'Ideal para estudiantes universitarios por horario de tarde.'
      ],
      benefits: ['Propinas semanales compartidas', 'Capacitación en arte latte', 'Horarios flexibles por exámenes']
    },
    {
      id: 'job-4',
      title: 'Auxiliar de Almacén y Despacho',
      company: 'Distribuidora Textil El Sol S.A.C.',
      ruc: '20551298432',
      district: 'Cercado de Lima',
      address: 'Jr. Huallaga 685, Cercado de Lima',
      modality: 'Presencial',
      category: 'Logística y Almacén',
      salary: 'S/ 1,400 / mes',
      schedule: 'Lun a Sáb · 8:30 a.m. - 5:00 p.m.',
      immediate: true,
      description:
        'Recepción de mercadería, conteo de inventario, etiquetado y preparación de pedidos locales.',
      requirements: [
        'Orden, responsabilidad y manejo básico de Excel.',
        'Experiencia deseable de 3 meses en almacén o inventario.',
        'Disponibilidad inmediata.'
      ],
      benefits: ['Pago quincenal puntual', 'Planilla Mype con beneficios de ley', 'Horas extras remuneradas']
    },
    {
      id: 'job-5',
      title: 'Asesor Comercial de Mostrador',
      company: 'Ferretería Industrial Norte',
      ruc: '20601928374',
      district: 'Los Olivos',
      address: 'Av. Alfredo Mendiola 3890, Los Olivos',
      modality: 'Presencial',
      category: 'Comercio y Ventas',
      salary: 'S/ 1,450 + comisiones',
      schedule: 'Lun a Sáb · 8:00 a.m. - 5:00 p.m.',
      immediate: false,
      description:
        'Asesoría a clientes en tienda, cotizaciones rápidas por WhatsApp Business y seguimiento de entregas.',
      requirements: [
        'Facilidad de palabra y orientación al cliente.',
        'Manejo básico de WhatsApp Business y facturación electrónica.',
        'No se requiere experiencia previa en ferretería (capacitamos).'
      ],
      benefits: ['Comisiones sin tope por ventas', 'Ingreso a planilla Mype', 'Línea de carrera']
    },
    {
      id: 'job-6',
      title: 'Ayudante de Cocina y Producción',
      company: 'Panadería Artesanal La Espiga',
      ruc: '20607741289',
      district: 'San Miguel',
      address: 'Av. Universitaria 1840, San Miguel',
      modality: 'Presencial',
      category: 'Gastronomía',
      salary: 'S/ 1,300 / mes',
      schedule: 'Lun a Sáb · 7:00 a.m. - 3:30 p.m.',
      immediate: true,
      description:
        'Apoyo en armado de sándwiches, empaque de productos horneados y control de limpieza en cocina.',
      requirements: [
        'Vocación por la gastronomía y trabajo en equipo.',
        'Cumplimiento de normas básicas de higiene alimentaria.',
        'Puntualidad en turno mañana.'
      ],
      benefits: ['Desayuno y almuerzo incluidos', 'Planilla Mype', 'Descanso fijo los domingos']
    }
  ];

  const INITIAL_APPLICATIONS = [
    {
      id: 'app-101',
      jobId: 'job-2',
      candidateName: 'York Llamo',
      appliedDate: '10 Dic 2026',
      note: 'Cuento con disponibilidad inmediata por las tardes y experiencia en soporte técnico.',
      stageIndex: 2,
      feedback: '¡Hola York! Revisamos tu perfil y nos interesa coordinar una entrevista breve de 15 min.'
    },
    {
      id: 'app-102',
      jobId: 'job-6',
      candidateName: 'York Llamo',
      appliedDate: '09 Dic 2026',
      note: 'Vivo en San Miguel a 10 minutos del local.',
      stageIndex: 1,
      feedback: 'Tu postulación fue recibida correctamente. El encargado está evaluando disponibilidad horaria.'
    }
  ];

  const STAGES = [
    { label: 'Postulación enviada', pillClass: 'status-pill--sent' },
    { label: 'En revisión Mype', pillClass: 'status-pill--review' },
    { label: 'Entrevista agendada', pillClass: 'status-pill--interview' },
    { label: 'Seleccionado', pillClass: 'status-pill--hired' }
  ];

  const pageType = document.body.dataset.page || 'explore';
  let state = loadState();

  // Sync selected job from URL query param (?job=job-2)
  const urlParams = new URLSearchParams(window.location.search);
  const jobParam = urlParams.get('job');
  if (jobParam && state.jobs.some((j) => j.id === jobParam)) {
    state.selectedJobId = jobParam;
    saveState();
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved.jobs) && Array.isArray(saved.applications)) {
        return saved;
      }
    } catch (_) {
      // Fallback
    }
    return {
      role: 'candidate',
      largeText: false,
      selectedJobId: INITIAL_JOBS[0].id,
      savedJobIds: ['job-1'],
      quickFilter: 'all',
      filters: {
        keyword: '',
        district: 'all',
        modality: 'all',
        category: 'all'
      },
      jobs: structuredClone(INITIAL_JOBS),
      applications: structuredClone(INITIAL_APPLICATIONS)
    };
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 3400);
  }

  function applyAccessibilityState() {
    document.documentElement.classList.toggle('large-text', Boolean(state.largeText));
    const fontBtn = document.getElementById('toggle-font-btn');
    if (fontBtn) {
      fontBtn.setAttribute('aria-pressed', String(Boolean(state.largeText)));
    }
  }

  function updateGlobalChrome() {
    applyAccessibilityState();

    const isCandidate = state.role === 'candidate';
    document.querySelectorAll('.role-switch__btn').forEach((btn) => {
      const active = btn.dataset.role === state.role;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const navJobsCount = document.getElementById('nav-jobs-count');
    const navAppsCount = document.getElementById('nav-apps-count');
    const navAppsLabel = document.getElementById('nav-apps-label');
    if (navJobsCount) navJobsCount.textContent = String(state.jobs.length);
    if (navAppsCount) navAppsCount.textContent = String(state.applications.length);
    if (navAppsLabel) {
      navAppsLabel.textContent = isCandidate ? 'Mis Postulaciones' : 'Postulantes Recibidos';
    }
  }

  /* =========================================================
     INTERFAZ 1: EXPLORAR VACANTES (index.html)
     ========================================================= */
  function initExplorePage() {
    const jobsListEl = document.getElementById('jobs-list');
    const resultsSummaryEl = document.getElementById('results-summary');
    const savedCountEl = document.getElementById('saved-count');

    function updateExploreRoleBoxes() {
      const isCandidate = state.role === 'candidate';
      const candBox = document.getElementById('candidate-profile-box');
      const empBox = document.getElementById('employer-profile-box');
      if (candBox) candBox.classList.toggle('is-hidden', !isCandidate);
      if (empBox) empBox.classList.toggle('is-hidden', isCandidate);
    }

    function getFilteredJobs() {
      return state.jobs.filter((job) => {
        const kw = state.filters.keyword.trim().toLowerCase();
        const matchesKeyword =
          !kw ||
          job.title.toLowerCase().includes(kw) ||
          job.company.toLowerCase().includes(kw) ||
          job.description.toLowerCase().includes(kw);

        const matchesDistrict = state.filters.district === 'all' || job.district === state.filters.district;
        const matchesModality = state.filters.modality === 'all' || job.modality === state.filters.modality;
        const matchesCategory = state.filters.category === 'all' || job.category === state.filters.category;

        const matchesQuick =
          state.quickFilter === 'all' ||
          (state.quickFilter === 'saved' && state.savedJobIds.includes(job.id)) ||
          (state.quickFilter === 'immediate' && job.immediate);

        return matchesKeyword && matchesDistrict && matchesModality && matchesCategory && matchesQuick;
      });
    }

    function renderCatalog() {
      updateExploreRoleBoxes();
      if (savedCountEl) savedCountEl.textContent = String(state.savedJobIds.length);

      const filtered = getFilteredJobs();
      resultsSummaryEl.textContent =
        filtered.length === 1
          ? 'Mostrando 1 vacante disponible'
          : `Mostrando ${filtered.length} vacantes disponibles`;

      if (filtered.length === 0) {
        jobsListEl.innerHTML = `
          <div class="app-card">
            <h3>No encontramos vacantes con esos filtros</h3>
            <p class="section-desc">Prueba ampliando el distrito o limpiando los criterios de búsqueda.</p>
          </div>
        `;
        return;
      }

      jobsListEl.innerHTML = filtered
        .map((job) => {
          const isSaved = state.savedJobIds.includes(job.id);
          const alreadyApplied = state.applications.some((a) => a.jobId === job.id);

          return `
            <article class="job-card" role="listitem">
              <div>
                <div class="job-card__top">
                  <div>
                    <h3 class="job-card__title">${escapeHtml(job.title)}</h3>
                    <p class="job-card__company">${escapeHtml(job.company)} &bull; <span class="badge badge--verified">RUC Verificado</span></p>
                  </div>
                  <span class="job-card__salary">${escapeHtml(job.salary)}</span>
                </div>

                <p class="job-card__excerpt">${escapeHtml(job.description)}</p>

                <div class="job-card__meta">
                  <span class="meta-tag">${escapeHtml(job.district)}</span>
                  <span class="meta-tag">${escapeHtml(job.modality)}</span>
                  <span class="meta-tag">${escapeHtml(job.category)}</span>
                  ${job.immediate ? '<span class="meta-tag">Ingreso inmediato</span>' : ''}
                </div>
              </div>

              <div class="job-card__actions">
                <button
                  type="button"
                  class="btn btn--ghost btn--sm"
                  data-action="toggle-save"
                  data-job-id="${job.id}"
                  aria-pressed="${isSaved}"
                >
                  ${isSaved ? 'Guardada ★' : 'Guardar ☆'}
                </button>

                <div style="display:flex; align-items:center; gap:0.5rem;">
                  ${alreadyApplied ? '<span class="badge badge--verified">Postulado ✓</span>' : ''}
                  <a
                    href="./detalle.html?job=${encodeURIComponent(job.id)}"
                    class="btn btn--primary btn--sm js-open-detail"
                    data-job-id="${job.id}"
                  >
                    Ver detalle y postular &rarr;
                  </a>
                </div>
              </div>
            </article>
          `;
        })
        .join('');
    }

    document.getElementById('search-input').addEventListener('input', (e) => {
      state.filters.keyword = e.target.value;
      renderCatalog();
    });

    document.getElementById('filter-district').addEventListener('change', (e) => {
      state.filters.district = e.target.value;
      renderCatalog();
    });

    document.getElementById('filter-modality').addEventListener('change', (e) => {
      state.filters.modality = e.target.value;
      renderCatalog();
    });

    document.getElementById('filter-category').addEventListener('change', (e) => {
      state.filters.category = e.target.value;
      renderCatalog();
    });

    document.querySelectorAll('.chip[data-quick]').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.quickFilter = chip.dataset.quick;
        document.querySelectorAll('.chip[data-quick]').forEach((c) => c.classList.remove('is-active'));
        chip.classList.add('is-active');
        renderCatalog();
      });
    });

    document.getElementById('btn-reset-filters').addEventListener('click', () => {
      state.filters = { keyword: '', district: 'all', modality: 'all', category: 'all' };
      state.quickFilter = 'all';
      document.getElementById('search-input').value = '';
      document.getElementById('filter-district').value = 'all';
      document.getElementById('filter-modality').value = 'all';
      document.getElementById('filter-category').value = 'all';
      document.querySelectorAll('.chip[data-quick]').forEach((c) => {
        c.classList.toggle('is-active', c.dataset.quick === 'all');
      });
      renderCatalog();
      showToast('Filtros restablecidos.');
    });

    jobsListEl.addEventListener('click', (e) => {
      const saveBtn = e.target.closest('[data-action="toggle-save"]');
      if (saveBtn) {
        const id = saveBtn.dataset.jobId;
        if (state.savedJobIds.includes(id)) {
          state.savedJobIds = state.savedJobIds.filter((item) => item !== id);
          showToast('Vacante quitada de guardados.');
        } else {
          state.savedJobIds.push(id);
          showToast('Vacante guardada en favoritos.');
        }
        saveState();
        renderCatalog();
        return;
      }

      const detailLink = e.target.closest('.js-open-detail');
      if (detailLink) {
        state.selectedJobId = detailLink.dataset.jobId;
        saveState();
      }
    });

    window.renderCurrentPage = renderCatalog;
    renderCatalog();
  }

  /* =========================================================
     INTERFAZ 2: DETALLE DE VACANTE Y POSTULACIÓN (detalle.html)
     ========================================================= */
  function initDetailPage() {
    const containerEl = document.getElementById('detail-page-container');
    const selectorEl = document.getElementById('detail-job-selector');

    function populateSelector() {
      selectorEl.innerHTML = state.jobs
        .map(
          (j) =>
            `<option value="${j.id}" ${j.id === state.selectedJobId ? 'selected' : ''}>${escapeHtml(j.title)} — ${escapeHtml(j.district)}</option>`
        )
        .join('');
    }

    selectorEl.addEventListener('change', (e) => {
      state.selectedJobId = e.target.value;
      saveState();
      renderDetail();
    });

    function renderDetail() {
      populateSelector();
      const job = state.jobs.find((j) => j.id === state.selectedJobId) || state.jobs[0];
      if (!job) return;

      const isSaved = state.savedJobIds.includes(job.id);
      const existingApp = state.applications.find((a) => a.jobId === job.id);
      const isCandidate = state.role === 'candidate';

      containerEl.innerHTML = `
        <article class="detail-card">
          <div class="detail-card__header">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
              <span class="badge badge--verified">Mype Verificada &bull; RUC ${escapeHtml(job.ruc)}</span>
              <button type="button" id="btn-detail-save" class="btn btn--ghost btn--sm" aria-pressed="${isSaved}">
                ${isSaved ? 'Guardada ★' : 'Guardar oferta ☆'}
              </button>
            </div>
            <h2 class="detail-card__title">${escapeHtml(job.title)}</h2>
            <p class="job-card__company">${escapeHtml(job.company)} &mdash; ${escapeHtml(job.address || job.district)}</p>
          </div>

          <div class="detail-grid">
            <div>
              <strong>Remuneración</strong>
              <span>${escapeHtml(job.salary)}</span>
            </div>
            <div>
              <strong>Modalidad</strong>
              <span>${escapeHtml(job.modality)}</span>
            </div>
            <div>
              <strong>Horario</strong>
              <span>${escapeHtml(job.schedule)}</span>
            </div>
            <div>
              <strong>Rubro Mype</strong>
              <span>${escapeHtml(job.category)}</span>
            </div>
          </div>

          <div class="detail-section">
            <h3>Descripción del puesto</h3>
            <p class="section-desc">${escapeHtml(job.description)}</p>
          </div>

          <div class="detail-section">
            <h3>Requisitos básicos</h3>
            <ul class="detail-list">
              ${job.requirements.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
            </ul>
          </div>

          <div class="detail-section">
            <h3>Beneficios ofrecidos</h3>
            <ul class="detail-list">
              ${job.benefits.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
            </ul>
          </div>
        </article>

        <aside class="apply-card" aria-label="Panel de postulación">
          ${
            isCandidate
              ? existingApp
                ? `
                  <span class="badge badge--verified">Postulación registrada ✓</span>
                  <h2 style="margin-top:0.65rem;">Ya postulaste a esta vacante</h2>
                  <p class="section-desc">
                    Estado actual: <strong>${STAGES[existingApp.stageIndex].label}</strong> (enviada el ${escapeHtml(existingApp.appliedDate)}).
                  </p>
                  <div class="apply-box">
                    <p style="margin:0 0 0.75rem;"><strong>Tu nota enviada:</strong> ${escapeHtml(existingApp.note)}</p>
                    <a href="./postulaciones.html" class="btn btn--primary btn--full">
                      Ir a Mis Postulaciones (Interfaz 3) &rarr;
                    </a>
                  </div>
                `
                : `
                  <span class="badge badge--accent">Postulación rápida sin CV largo</span>
                  <h2 style="margin-top:0.65rem;">Postula en 1 clic</h2>
                  <p class="section-desc">
                    Se enviará tu perfil verificado de <strong>York Llamo</strong> (San Miguel, Lima) directamente al encargado de <strong>${escapeHtml(job.company)}</strong>.
                  </p>
                  <form id="quick-apply-form" class="apply-box form-stack">
                    <div class="form-group">
                      <label for="apply-note">Nota rápida de disponibilidad (opcional)</label>
                      <textarea
                        id="apply-note"
                        class="textarea"
                        rows="3"
                        placeholder="Ej. Vivo a 10 minutos del local y tengo disponibilidad inmediata..."
                      ></textarea>
                    </div>
                    <button type="submit" class="btn btn--primary btn--full">
                      Confirmar postulación ahora
                    </button>
                  </form>
                `
              : `
                <span class="badge badge--accent">Vista de Empleador Mype</span>
                <h2 style="margin-top:0.65rem;">Así ven tu vacante</h2>
                <p class="section-desc">
                  Los postulantes de ${escapeHtml(job.district)} pueden revisar salario, horario y postular con un solo clic.
                </p>
                <div class="apply-box form-stack">
                  <a href="./postulaciones.html" class="btn btn--primary btn--full">
                    Gestionar postulantes recibidos &rarr;
                  </a>
                  <button type="button" class="btn btn--secondary btn--full js-open-new-job">
                    + Publicar otra vacante
                  </button>
                </div>
              `
          }
        </aside>
      `;

      const saveBtn = document.getElementById('btn-detail-save');
      if (saveBtn) {
        saveBtn.addEventListener('click', () => {
          if (state.savedJobIds.includes(job.id)) {
            state.savedJobIds = state.savedJobIds.filter((item) => item !== job.id);
            showToast('Vacante quitada de guardados.');
          } else {
            state.savedJobIds.push(job.id);
            showToast('Vacante guardada en favoritos.');
          }
          saveState();
          renderDetail();
        });
      }

      const quickApplyForm = document.getElementById('quick-apply-form');
      if (quickApplyForm) {
        quickApplyForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const noteInput = document.getElementById('apply-note');
          const note = noteInput ? noteInput.value.trim() : '';

          state.applications.unshift({
            id: `app-${Date.now()}`,
            jobId: job.id,
            candidateName: 'York Llamo',
            appliedDate: '11 Dic 2026',
            note: note || 'Postulación rápida con perfil verificado Conecta Empleo.',
            stageIndex: 0,
            feedback: 'Tu perfil fue enviado directamente al encargado de la Mype.'
          });
          saveState();
          updateGlobalChrome();
          renderDetail();
          showToast(`¡Postulación enviada con éxito a ${job.company}!`);
        });
      }
    }

    window.renderCurrentPage = renderDetail;
    renderDetail();
  }

  /* =========================================================
     INTERFAZ 3: SEGUIMIENTO DE POSTULACIONES (postulaciones.html)
     ========================================================= */
  function initApplicationsPage() {
    const containerEl = document.getElementById('applications-container');
    const kpiGridEl = document.getElementById('apps-kpi-grid');

    function renderApplications() {
      const isEmployer = state.role === 'employer';

      document.getElementById('tracking-heading').textContent = isEmployer
        ? 'Gestión de postulantes para tus vacantes Mype'
        : 'Seguimiento transparente de tus postulaciones';

      document.getElementById('tracking-subtitle').textContent = isEmployer
        ? 'Avanza la etapa de selección de cada candidato y envía retroalimentación directa.'
        : 'Revisa en tiempo real cada etapa del proceso y los comentarios directos de las Mypes.';

      const bannerNewJobBtn = document.getElementById('btn-banner-new-job');
      if (bannerNewJobBtn) {
        bannerNewJobBtn.classList.toggle('is-hidden', !isEmployer);
      }

      const total = state.applications.length;
      const activeProcess = state.applications.filter((a) => a.stageIndex === 1 || a.stageIndex === 2).length;
      const selected = state.applications.filter((a) => a.stageIndex === 3).length;

      kpiGridEl.innerHTML = `
        <div class="kpi-card">
          <span class="kpi-card__value">${total}</span>
          <span class="kpi-card__label">${isEmployer ? 'Postulantes recibidos' : 'Postulaciones totales'}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-card__value">${activeProcess}</span>
          <span class="kpi-card__label">En revisión o entrevista</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-card__value">${selected}</span>
          <span class="kpi-card__label">Seleccionados</span>
        </div>
      `;

      if (state.applications.length === 0) {
        containerEl.innerHTML = `
          <div class="app-card">
            <h3>Aún no hay postulaciones registradas</h3>
            <p class="section-desc">Explora las vacantes disponibles en tu distrito y postula en un solo clic.</p>
            <div style="margin-top:1rem;">
              <a href="./index.html" class="btn btn--primary">Ir a Explorar Vacantes</a>
            </div>
          </div>
        `;
        return;
      }

      containerEl.innerHTML = state.applications
        .map((app) => {
          const job = state.jobs.find((j) => j.id === app.jobId);
          if (!job) return '';
          const stage = STAGES[app.stageIndex] || STAGES[0];

          return `
            <article class="app-card">
              <div class="app-card__top">
                <div>
                  <h3>${escapeHtml(job.title)}</h3>
                  <p class="job-card__company">
                    ${escapeHtml(job.company)} (${escapeHtml(job.district)}) &bull; Postulante: <strong>${escapeHtml(app.candidateName)}</strong> &bull; ${escapeHtml(app.appliedDate)}
                  </p>
                </div>
                <span class="status-pill ${stage.pillClass}">${stage.label}</span>
              </div>

              <div class="timeline" aria-label="Progreso de la postulación">
                ${STAGES.map(
                  (st, idx) => `
                    <div class="timeline__step ${idx <= app.stageIndex ? 'is-done' : ''}">
                      ${idx + 1}. ${st.label}
                    </div>
                  `
                ).join('')}
              </div>

              <div class="feedback-note">
                <strong>Mensaje de la Mype:</strong> ${escapeHtml(app.feedback)}
                <br />
                <small><strong>Nota del postulante:</strong> ${escapeHtml(app.note)}</small>
              </div>

              <div class="job-card__actions">
                <a href="./detalle.html?job=${encodeURIComponent(job.id)}" class="link-btn">
                  Ver ficha de la vacante &rarr;
                </a>

                ${
                  isEmployer
                    ? `
                      <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                        <button type="button" class="btn btn--primary btn--sm" data-app-action="advance" data-app-id="${app.id}">
                          Avanzar etapa &rarr;
                        </button>
                        <button type="button" class="btn btn--secondary btn--sm" data-app-action="feedback" data-app-id="${app.id}">
                          Enviar mensaje al candidato
                        </button>
                      </div>
                    `
                    : `
                      <button type="button" class="btn btn--danger btn--sm" data-app-action="withdraw" data-app-id="${app.id}">
                        Retirar postulación
                      </button>
                    `
                }
              </div>
            </article>
          `;
        })
        .join('');
    }

    containerEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-app-action]');
      if (!btn) return;

      const appId = btn.dataset.appId;
      const action = btn.dataset.appAction;
      const app = state.applications.find((a) => a.id === appId);
      if (!app) return;

      if (action === 'withdraw') {
        state.applications = state.applications.filter((a) => a.id !== appId);
        saveState();
        updateGlobalChrome();
        renderApplications();
        showToast('Postulación retirada.');
      } else if (action === 'advance') {
        if (app.stageIndex < STAGES.length - 1) {
          app.stageIndex += 1;
          app.feedback = `Estado actualizado a "${STAGES[app.stageIndex].label}" por la Mype.`;
          saveState();
          renderApplications();
          showToast(`Candidato avanzado a: ${STAGES[app.stageIndex].label}`);
        } else {
          showToast('El candidato ya alcanzó la etapa final.');
        }
      } else if (action === 'feedback') {
        app.feedback = '¡Hola York! Nos gustaría coordinar tu entrevista presencial mañana a las 10:00 a.m.';
        saveState();
        renderApplications();
        showToast('Mensaje de retroalimentación enviado al postulante.');
      }
    });

    const resetDemoBtn = document.getElementById('btn-reset-demo');
    if (resetDemoBtn) {
      resetDemoBtn.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEY);
        state = loadState();
        updateGlobalChrome();
        renderApplications();
        showToast('Datos de demostración restaurados.');
      });
    }

    window.renderCurrentPage = renderApplications;
    renderApplications();
  }

  /* =========================================================
     CONTROLES COMPARTIDOS (Rol, A+, Modal Nueva Vacante)
     ========================================================= */
  document.querySelectorAll('.role-switch__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.role = btn.dataset.role;
      saveState();
      updateGlobalChrome();
      if (typeof window.renderCurrentPage === 'function') {
        window.renderCurrentPage();
      }
      showToast(
        state.role === 'employer'
          ? 'Modo Empleador Mype activado.'
          : 'Modo Postulante activado.'
      );
    });
  });

  const fontBtn = document.getElementById('toggle-font-btn');
  if (fontBtn) {
    fontBtn.addEventListener('click', () => {
      state.largeText = !state.largeText;
      saveState();
      applyAccessibilityState();
      showToast(state.largeText ? 'Tamaño de texto ampliado activado.' : 'Tamaño de texto estándar restaurado.');
    });
  }

  const newJobModal = document.getElementById('modal-new-job');
  document.addEventListener('click', (e) => {
    if (e.target.closest('.js-open-new-job') && newJobModal) {
      newJobModal.classList.remove('is-hidden');
      const titleInput = document.getElementById('new-job-title');
      if (titleInput) titleInput.focus();
    }

    const closeTarget = e.target.closest('[data-close-modal]');
    if (closeTarget) {
      const modal = document.getElementById(closeTarget.dataset.closeModal);
      if (modal) modal.classList.add('is-hidden');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && newJobModal && !newJobModal.classList.contains('is-hidden')) {
      newJobModal.classList.add('is-hidden');
    }
  });

  const formNewJob = document.getElementById('form-new-job');
  if (formNewJob) {
    formNewJob.addEventListener('submit', (e) => {
      e.preventDefault();
      const district = document.getElementById('new-job-district').value;
      const newJob = {
        id: `job-${Date.now()}`,
        title: document.getElementById('new-job-title').value.trim(),
        company: document.getElementById('new-job-company').value.trim(),
        ruc: '20608491231',
        district,
        address: `Zona comercial, ${district}`,
        modality: document.getElementById('new-job-modality').value,
        category: document.getElementById('new-job-category').value,
        salary: document.getElementById('new-job-salary').value.trim(),
        schedule: document.getElementById('new-job-schedule').value.trim(),
        immediate: true,
        description: document.getElementById('new-job-desc').value.trim(),
        requirements: ['Disponibilidad inmediata y responsabilidad.', 'Trato cordial con el equipo y clientes.'],
        benefits: ['Ingreso a planilla Mype', 'Pago puntual y buen ambiente laboral']
      };

      state.jobs.unshift(newJob);
      state.selectedJobId = newJob.id;
      saveState();
      e.target.reset();
      if (newJobModal) newJobModal.classList.add('is-hidden');
      updateGlobalChrome();
      if (typeof window.renderCurrentPage === 'function') {
        window.renderCurrentPage();
      }
      showToast(`Vacante "${newJob.title}" publicada con éxito.`);
    });
  }

  // Boot current page
  updateGlobalChrome();
  if (pageType === 'explore') {
    initExplorePage();
  } else if (pageType === 'detail') {
    initDetailPage();
  } else if (pageType === 'applications') {
    initApplicationsPage();
  }
})();
