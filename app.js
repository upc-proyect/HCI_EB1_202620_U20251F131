(() => {
  const STORAGE_KEY = 'conecta_empleo_ux_v1';

  const INITIAL_JOBS = [
    {
      id: 'job-1',
      title: 'Asistente de Tienda y Caja POS',
      company: 'Minimarket & Café Killa',
      ruc: '20608491231',
      district: 'San Miguel',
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
      stageIndex: 2, // 0: Enviada, 1: En revisión, 2: Entrevista, 3: Seleccionado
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

  let state = loadState();

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved.jobs) && Array.isArray(saved.applications)) {
        return saved;
      }
    } catch (_) {
      // Fallback to initial data
    }
    return {
      role: 'candidate', // 'candidate' | 'employer'
      activeTab: 'explore', // 'explore' | 'applications'
      selectedJobId: INITIAL_JOBS[0].id,
      savedJobIds: ['job-1'],
      quickFilter: 'all', // 'all' | 'saved' | 'immediate'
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

  // DOM References
  const jobsListEl = document.getElementById('jobs-list');
  const detailPanelEl = document.getElementById('job-detail-panel');
  const resultsSummaryEl = document.getElementById('results-summary');
  const applicationsContainerEl = document.getElementById('applications-container');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 3400);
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

  function renderAll() {
    updateRoleUI();
    updateCounts();
    renderJobsList();
    renderJobDetail();
    renderApplications();
  }

  function updateRoleUI() {
    const isCandidate = state.role === 'candidate';
    document.querySelectorAll('.role-switch__btn').forEach((btn) => {
      const active = btn.dataset.role === state.role;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.getElementById('candidate-profile-box').classList.toggle('is-hidden', !isCandidate);
    document.getElementById('employer-profile-box').classList.toggle('is-hidden', isCandidate);

    document.getElementById('tab-applications-label').textContent = isCandidate
      ? 'Mis Postulaciones'
      : 'Postulantes Recibidos';

    document.getElementById('tracking-heading').textContent = isCandidate
      ? 'Seguimiento transparente de tus postulaciones'
      : 'Gestión de postulantes para tus vacantes Mype';

    document.getElementById('tracking-subtitle').textContent = isCandidate
      ? 'Revisa en tiempo real cada etapa del proceso y los comentarios directos de las Mypes.'
      : 'Avanza el estado de cada candidato y envía retroalimentación inmediata.';
  }

  function updateCounts() {
    document.getElementById('badge-jobs-count').textContent = String(state.jobs.length);
    document.getElementById('badge-apps-count').textContent = String(state.applications.length);
    document.getElementById('saved-count').textContent = String(state.savedJobIds.length);
  }

  function renderJobsList() {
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
      detailPanelEl.innerHTML = `
        <p class="section-desc">Selecciona una vacante disponible para ver todos sus detalles y requisitos.</p>
      `;
      return;
    }

    if (!filtered.some((j) => j.id === state.selectedJobId)) {
      state.selectedJobId = filtered[0].id;
    }

    jobsListEl.innerHTML = filtered
      .map((job) => {
        const isSelected = job.id === state.selectedJobId;
        const isSaved = state.savedJobIds.includes(job.id);
        const alreadyApplied = state.applications.some((a) => a.jobId === job.id);

        return `
          <article
            class="job-card ${isSelected ? 'is-selected' : ''}"
            role="listitem"
            tabindex="0"
            data-job-id="${job.id}"
            aria-label="${job.title} en ${job.company}, ${job.salary}"
          >
            <div class="job-card__top">
              <div>
                <h3 class="job-card__title">${escapeHtml(job.title)}</h3>
                <p class="job-card__company">${escapeHtml(job.company)} &bull; <span class="badge badge--verified">RUC Verificado</span></p>
              </div>
              <span class="job-card__salary">${escapeHtml(job.salary)}</span>
            </div>

            <div class="job-card__meta">
              <span class="meta-tag">${escapeHtml(job.district)}</span>
              <span class="meta-tag">${escapeHtml(job.modality)}</span>
              <span class="meta-tag">${escapeHtml(job.category)}</span>
              ${job.immediate ? '<span class="meta-tag">Ingreso inmediato</span>' : ''}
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

              ${
                alreadyApplied
                  ? '<span class="badge badge--verified">Ya postulaste ✓</span>'
                  : `<button type="button" class="btn btn--secondary btn--sm" data-action="select-job" data-job-id="${job.id}">Ver detalle</button>`
              }
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderJobDetail() {
    const job = state.jobs.find((j) => j.id === state.selectedJobId);
    if (!job) return;

    const existingApp = state.applications.find((a) => a.jobId === job.id);
    const isCandidate = state.role === 'candidate';

    detailPanelEl.innerHTML = `
      <div class="detail-card__header">
        <span class="badge badge--verified">Empresa Mype Verificada &bull; RUC ${escapeHtml(job.ruc)}</span>
        <h3 class="detail-card__title">${escapeHtml(job.title)}</h3>
        <p class="job-card__company">${escapeHtml(job.company)} &mdash; ${escapeHtml(job.district)}</p>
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
          <strong>Rubro</strong>
          <span>${escapeHtml(job.category)}</span>
        </div>
      </div>

      <div class="detail-section">
        <h4>Descripción del puesto</h4>
        <p class="section-desc">${escapeHtml(job.description)}</p>
      </div>

      <div class="detail-section">
        <h4>Requisitos básicos</h4>
        <ul class="detail-list">
          ${job.requirements.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
        </ul>
      </div>

      <div class="detail-section">
        <h4>Beneficios ofrecidos</h4>
        <ul class="detail-list">
          ${job.benefits.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
        </ul>
      </div>

      ${
        isCandidate
          ? existingApp
            ? `
              <div class="apply-box">
                <p><strong>Postulación activa (${STAGES[existingApp.stageIndex].label})</strong></p>
                <p class="section-desc">Enviada el ${escapeHtml(existingApp.appliedDate)}. Puedes revisar su avance en la pestaña "Mis Postulaciones".</p>
                <button type="button" class="btn btn--secondary btn--full" id="btn-detail-track">
                  Ir al seguimiento
                </button>
              </div>
            `
            : `
              <form id="quick-apply-form" class="apply-box form-stack">
                <div class="form-group">
                  <label for="apply-note">Nota rápida de disponibilidad para la Mype (opcional)</label>
                  <input
                    type="text"
                    id="apply-note"
                    class="input"
                    placeholder="Ej. Vivo cerca y puedo empezar esta semana..."
                  />
                </div>
                <button type="submit" class="btn btn--primary btn--full">
                  Postular en 1 clic con mi perfil
                </button>
              </form>
            `
          : `
            <div class="apply-box">
              <p><strong>Vista previa de Empleador Mype</strong></p>
              <p class="section-desc">Así ven tu oferta los postulantes locales. Puedes publicar nuevas vacantes desde tu tarjeta superior.</p>
            </div>
          `
      }
    `;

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
        renderAll();
        showToast(`¡Postulación enviada a ${job.company}!`);
      });
    }

    const trackBtn = document.getElementById('btn-detail-track');
    if (trackBtn) {
      trackBtn.addEventListener('click', () => switchTab('applications'));
    }
  }

  function renderApplications() {
    if (state.applications.length === 0) {
      applicationsContainerEl.innerHTML = `
        <div class="app-card">
          <h3>Aún no tienes postulaciones registradas</h3>
          <p class="section-desc">Explora las vacantes disponibles en tu distrito y postula en un solo clic.</p>
        </div>
      `;
      return;
    }

    const isEmployer = state.role === 'employer';

    applicationsContainerEl.innerHTML = state.applications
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

  function switchTab(tabName) {
    state.activeTab = tabName;
    const isExplore = tabName === 'explore';

    document.getElementById('tab-explore').classList.toggle('is-active', isExplore);
    document.getElementById('tab-explore').setAttribute('aria-selected', String(isExplore));
    document.getElementById('tab-applications').classList.toggle('is-active', !isExplore);
    document.getElementById('tab-applications').setAttribute('aria-selected', String(!isExplore));

    document.getElementById('panel-explore').classList.toggle('is-hidden', !isExplore);
    document.getElementById('panel-applications').classList.toggle('is-hidden', isExplore);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Event Listeners
  document.querySelectorAll('.role-switch__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.role = btn.dataset.role;
      saveState();
      renderAll();
      showToast(
        state.role === 'employer'
          ? 'Modo Empleador Mype activado: ahora puedes publicar vacantes y gestionar candidatos.'
          : 'Modo Postulante activado.'
      );
    });
  });

  document.getElementById('toggle-font-btn').addEventListener('click', (e) => {
    const enabled = document.documentElement.classList.toggle('large-text');
    e.currentTarget.setAttribute('aria-pressed', String(enabled));
    showToast(enabled ? 'Tamaño de texto ampliado activado.' : 'Tamaño de texto estándar restaurado.');
  });

  document.getElementById('tab-explore').addEventListener('click', () => switchTab('explore'));
  document.getElementById('tab-applications').addEventListener('click', () => switchTab('applications'));
  document.getElementById('btn-go-applications').addEventListener('click', () => switchTab('applications'));

  document.getElementById('search-input').addEventListener('input', (e) => {
    state.filters.keyword = e.target.value;
    renderJobsList();
    renderJobDetail();
  });

  document.getElementById('filter-district').addEventListener('change', (e) => {
    state.filters.district = e.target.value;
    renderJobsList();
    renderJobDetail();
  });

  document.getElementById('filter-modality').addEventListener('change', (e) => {
    state.filters.modality = e.target.value;
    renderJobsList();
    renderJobDetail();
  });

  document.getElementById('filter-category').addEventListener('change', (e) => {
    state.filters.category = e.target.value;
    renderJobsList();
    renderJobDetail();
  });

  document.querySelectorAll('.chip[data-quick]').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.quickFilter = chip.dataset.quick;
      document.querySelectorAll('.chip[data-quick]').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      renderJobsList();
      renderJobDetail();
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
    renderJobsList();
    renderJobDetail();
    showToast('Filtros restablecidos.');
  });

  // Delegated events on Jobs List
  jobsListEl.addEventListener('click', (e) => {
    const saveBtn = e.target.closest('[data-action="toggle-save"]');
    if (saveBtn) {
      e.stopPropagation();
      const id = saveBtn.dataset.jobId;
      if (state.savedJobIds.includes(id)) {
        state.savedJobIds = state.savedJobIds.filter((item) => item !== id);
        showToast('Vacante quitada de guardados.');
      } else {
        state.savedJobIds.push(id);
        showToast('Vacante guardada en favoritos.');
      }
      saveState();
      updateCounts();
      renderJobsList();
      return;
    }

    const card = e.target.closest('.job-card');
    if (card) {
      state.selectedJobId = card.dataset.jobId;
      saveState();
      renderJobsList();
      renderJobDetail();
    }
  });

  jobsListEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.job-card');
      if (card) {
        e.preventDefault();
        state.selectedJobId = card.dataset.jobId;
        renderJobsList();
        renderJobDetail();
      }
    }
  });

  // Delegated events on Applications
  applicationsContainerEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-app-action]');
    if (!btn) return;

    const appId = btn.dataset.appId;
    const action = btn.dataset.appAction;
    const app = state.applications.find((a) => a.id === appId);
    if (!app) return;

    if (action === 'withdraw') {
      state.applications = state.applications.filter((a) => a.id !== appId);
      saveState();
      renderAll();
      showToast('Postulación retirada.');
    } else if (action === 'advance') {
      if (app.stageIndex < STAGES.length - 1) {
        app.stageIndex += 1;
        app.feedback = `Estado actualizado a "${STAGES[app.stageIndex].label}" por la Mype.`;
        saveState();
        renderAll();
        showToast(`Candidato avanzado a: ${STAGES[app.stageIndex].label}`);
      } else {
        showToast('El candidato ya alcanzó la etapa final.');
      }
    } else if (action === 'feedback') {
      app.feedback = '¡Hola York! Nos gustaría coordinar tu incorporación o entrevista presencial mañana a las 10:00 a.m.';
      saveState();
      renderAll();
      showToast('Mensaje de retroalimentación enviado al postulante.');
    }
  });

  // Modal New Job
  const newJobModal = document.getElementById('modal-new-job');
  document.getElementById('btn-open-new-job').addEventListener('click', () => {
    newJobModal.classList.remove('is-hidden');
    document.getElementById('new-job-title').focus();
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => {
      document.getElementById(el.dataset.closeModal).classList.add('is-hidden');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !newJobModal.classList.contains('is-hidden')) {
      newJobModal.classList.add('is-hidden');
    }
  });

  document.getElementById('form-new-job').addEventListener('submit', (e) => {
    e.preventDefault();
    const newJob = {
      id: `job-${Date.now()}`,
      title: document.getElementById('new-job-title').value.trim(),
      company: document.getElementById('new-job-company').value.trim(),
      ruc: '20608491231',
      district: document.getElementById('new-job-district').value,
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
    newJobModal.classList.add('is-hidden');
    switchTab('explore');
    renderAll();
    showToast(`Vacante "${newJob.title}" publicada con éxito.`);
  });

  document.getElementById('btn-reset-demo').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    renderAll();
    showToast('Datos de demostración restaurados.');
  });

  // Initial render
  renderAll();
})();
