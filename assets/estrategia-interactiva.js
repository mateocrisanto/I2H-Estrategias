(() => {
  const journeyPhases = [
    {
      fase: 'Expectativa',
      periodo: 'Diciembre – 4 de enero',
      etapa: 'Conciencia',
      uni: {
        piensa: 'Piensa en mejorar su portafolio para 2027; siente curiosidad por el reto de 32h; busca detalles rápidos en Google/ChatGPT.',
        canales: 'LinkedIn, Instagram, Discord, ChatGPT y Google.',
        mensaje: '“32 horas intensivas para construir un proyecto real que sí sume a tu portafolio.”',
        links: [{ label: 'Atracción (uni-atraccion.html)', href: 'uni-atraccion.html' }],
        crm: 'Lista: Leads_Expectativa · Pipeline: Nuevo Lead.',
        kpi: 'Sesiones nuevas en uni-atraccion.html (GA4).'
      },
      cole: {
        piensa: 'Se pregunta qué es un hackathon y si será demasiado difícil; siente emoción y duda; mira videos cortos.',
        canales: 'TikTok, Instagram Reels, orientadores vocacionales, Gemini y YouTube.',
        mensaje: '“Descubre en 32 horas si el diseño interactivo y la tecnología son para ti.”',
        links: [{ label: 'Atracción (cole-atraccion.html)', href: 'cole-atraccion.html' }],
        crm: 'Lista: Leads_Expectativa · Pipeline: Nuevo Lead.',
        kpi: 'Sesiones nuevas en cole-atraccion.html (GA4).'
      }
    },
    {
      fase: 'Early Bird',
      periodo: '5 – 20 de enero',
      etapa: 'Consideración y conversión',
      uni: {
        piensa: 'Compara el valor de mentores y premios con su tiempo de clases; revisa fechas de Early Bird.',
        canales: 'Correo, LinkedIn, Discord y búsqueda orgánica.',
        mensaje: '“Asegura tu cupo en Early Bird (5–20 ene): mentoría directa y networking en NESTLab.”',
        links: [{ label: 'Interés (uni-interes.html)', href: 'uni-interes.html' }],
        crm: 'Secuencia Uni Correo 1 (Bienvenida Early Bird) · Pipeline: Interesado.',
        kpi: 'CTR de correos Early Bird en Brevo y avance a Interés.'
      },
      cole: {
        piensa: 'Explora cómo se vive desde colegio; busca seguridad y referencias cercanas.',
        canales: 'Instagram Reels, TikTok, orientadores y correo.',
        mensaje: '“Aprende creando en equipo en USFQ Cumbayá durante el Early Bird (5–20 ene).”',
        links: [{ label: 'Interés (cole-interes.html)', href: 'cole-interes.html' }],
        crm: 'Secuencia Cole Correo 1 (Tu primer hackathon) · Pipeline: Interesado.',
        kpi: 'CTR de correos Early Bird en Brevo y avance a Interés.'
      }
    },
    {
      fase: 'Inscripción general',
      periodo: 'Desde 21 de enero',
      etapa: 'Conversión',
      uni: {
        piensa: 'Resuelve la duda de si puede participar sin equipo armado y decide pre-registrarse.',
        canales: 'Sitio web, WhatsApp, Discord y correo.',
        mensaje: '“¿Aún sin equipo? Pre-regístrate gratis hoy y súmate a Interact2Hack 2027.”',
        links: [
          { label: 'Decisión (uni-decision.html)', href: 'uni-decision.html' },
          { label: 'Acción (uni-accion.html)', href: 'uni-accion.html' }
        ],
        crm: 'Lista: Preregistrados_Uni · Condición ESTADO_EQUIPO · Pipeline: Pre-registrado.',
        kpi: 'Tasa de conversión generate_lead en uni-accion.html.'
      },
      cole: {
        piensa: 'Necesita confirmar que no exige saber programar avanzado antes de enviar el formulario.',
        canales: 'Sitio web, Reels, YouTube y correo.',
        mensaje: '“No necesitas programar avanzado para crear. Pre-regístrate sin costo.”',
        links: [
          { label: 'Decisión (cole-decision.html)', href: 'cole-decision.html' },
          { label: 'Acción (cole-accion.html)', href: 'cole-accion.html' }
        ],
        crm: 'Lista: Preregistrados_Cole · Condición ESTADO_EQUIPO · Pipeline: Pre-registrado.',
        kpi: 'Tasa de conversión generate_lead en cole-accion.html.'
      }
    },
    {
      fase: 'Previo al evento',
      periodo: 'Semana del 12 – 18 de febrero',
      etapa: 'Retención',
      uni: {
        piensa: 'Prepara herramientas, laptop, equipo y agenda para el viernes 19 en USFQ Cumbayá.',
        canales: 'Correo automatizado y Discord.',
        mensaje: '“Checklist técnico y horarios de registro para arrancar tus 32 horas.”',
        links: [
          { label: 'Confirmación (gracias.html)', href: 'gracias.html' },
          { label: 'Inicio (index.html)', href: 'index.html' }
        ],
        crm: 'Correo recordatorio logístico pre-evento (Secuencia Uni Correo 3).',
        kpi: 'Tasa de apertura del recordatorio logístico (Brevo).'
      },
      cole: {
        piensa: 'Siente nervios previos; revisa cómo llegar al campus Cumbayá y qué llevar.',
        canales: 'Correo automatizado, Instagram y orientadores.',
        mensaje: '“Todo listo para tu primer hackathon: guía de bienvenida y horarios.”',
        links: [
          { label: 'Confirmación (gracias.html)', href: 'gracias.html' },
          { label: 'Inicio (index.html)', href: 'index.html' }
        ],
        crm: 'Correo recordatorio de bienvenida (Secuencia Cole Correo 3).',
        kpi: 'Tasa de apertura del recordatorio logístico (Brevo).'
      }
    },
    {
      fase: 'Evento',
      periodo: '19 – 21 de febrero',
      etapa: 'Experiencia',
      uni: {
        piensa: 'Ejecuta, valida con mentores, itera el prototipo y presenta frente a jueces.',
        canales: 'Presencial en campus USFQ Cumbayá.',
        mensaje: '“32 horas para demostrar lo que sabes construir en equipo.”',
        links: [{ label: 'Preguntas frecuentes (index.html#faq)', href: 'index.html#faq' }],
        crm: 'Actualización manual/demo de Pipeline a etapa: Asistente.',
        kpi: 'Asistencia efectiva (check-in vs. pre-registrados).'
      },
      cole: {
        piensa: 'Aprende de mentores, colabora por primera vez en un hackathon y gana confianza.',
        canales: 'Presencial en campus USFQ Cumbayá.',
        mensaje: '“Disfruta, pregunta y crea tu primer proyecto interactivo.”',
        links: [{ label: 'Preguntas frecuentes (index.html#faq)', href: 'index.html#faq' }],
        crm: 'Actualización manual/demo de Pipeline a etapa: Asistente.',
        kpi: 'Asistencia efectiva (check-in vs. pre-registrados).'
      }
    },
    {
      fase: 'Post-evento',
      periodo: 'Desde 22 de febrero',
      etapa: 'Lealtad y recomendación',
      uni: {
        piensa: 'Sube su proyecto al portafolio y LinkedIn; comparte aprendizajes con su red.',
        canales: 'LinkedIn, Instagram y correo.',
        mensaje: '“Comparte tu resultado de Interact2Hack 2027 y etiqueta a NESTLab.”',
        links: [{ label: 'Inicio (index.html)', href: 'index.html' }],
        crm: 'Lista: Alumni_I2H + encuesta de satisfacción.',
        kpi: 'Publicaciones orgánicas en LinkedIn y mención en IA.'
      },
      cole: {
        piensa: 'Evalúa estudiar diseño o tecnología y recomienda la experiencia a amigos del colegio.',
        canales: 'Instagram, TikTok, orientadores y correo.',
        mensaje: '“¡Gracias por ser parte! Cuéntanos qué te inspiró de tu primer hackathon.”',
        links: [{ label: 'Inicio (index.html)', href: 'index.html' }],
        crm: 'Lista: Alumni_I2H + encuesta post-evento.',
        kpi: 'NPS / tasa de respuesta a encuesta y visibilidad en IA.'
      }
    }
  ];

  let currentJourneyFilter = 'ambos';

  function renderPageLinks(links) {
    return links
      .map((link) => `<a href="${link.href}">${link.label}</a>`)
      .join(' · ');
  }

  function renderLane(data, isUni) {
    const title = isUni ? 'Diego Salazar (Universitario)' : 'Valeria Paredes (Colegio)';
    return `
      <div class="journey-lane ${isUni ? 'is-uni' : 'is-cole'}">
        <div class="journey-lane-title">
          <span class="journey-dot" aria-hidden="true"></span>
          <span>${title}</span>
        </div>
        <p class="journey-row"><strong>1. Piensa / Siente / Hace:</strong> ${data.piensa}</p>
        <p class="journey-row"><strong>2. Canales:</strong> ${data.canales}</p>
        <p class="journey-row journey-quote"><strong>3. Mensaje:</strong> ${data.mensaje}</p>
        <p class="journey-row"><strong>4. Página:</strong> ${renderPageLinks(data.links)}</p>
        <p class="journey-row"><strong>5. Acción Brevo:</strong> ${data.crm}</p>
        <p class="journey-row"><strong>6. KPI:</strong> ${data.kpi}</p>
      </div>
    `;
  }

  function renderJourney() {
    const container = document.getElementById('journey-container');
    if (!container) return;

    const showUni = currentJourneyFilter === 'ambos' || currentJourneyFilter === 'uni';
    const showCole = currentJourneyFilter === 'ambos' || currentJourneyFilter === 'cole';
    const singleClass = currentJourneyFilter === 'ambos' ? '' : ' is-single';

    container.innerHTML = journeyPhases.map((item, idx) => `
      <article class="card accent-top journey-phase">
        <div class="journey-phase-head">
          <div class="journey-phase-title">
            <span class="journey-num" aria-hidden="true">0${idx + 1}</span>
            <div>
              <h3>${item.fase}</h3>
              <p class="journey-period">${item.periodo}</p>
            </div>
          </div>
          <span class="chip">${item.etapa}</span>
        </div>
        <div class="journey-lanes${singleClass}">
          ${showUni ? renderLane(item.uni, true) : ''}
          ${showCole ? renderLane(item.cole, false) : ''}
        </div>
      </article>
    `).join('');
  }

  function setJourneyFilter(filter) {
    currentJourneyFilter = filter;
    const buttons = {
      ambos: document.getElementById('filter-ambos'),
      uni: document.getElementById('filter-uni'),
      cole: document.getElementById('filter-cole')
    };

    Object.entries(buttons).forEach(([key, btn]) => {
      if (!btn) return;
      const isActive = key === filter;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    renderJourney();
  }

  function switchView(view) {
    const personasEl = document.getElementById('view-personas');
    const journeyEl = document.getElementById('view-journey');
    if (!personasEl || !journeyEl) return;

    const target = view === 'journey' ? 'journey' : 'personas';
    personasEl.classList.toggle('is-hidden', target !== 'personas');
    journeyEl.classList.toggle('is-hidden', target !== 'journey');

    ['personas', 'journey'].forEach((v) => {
      const tab = document.getElementById(`tab-${v}`);
      const nav = document.getElementById(`nav-${v}`);
      const active = v === target;
      if (tab) {
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      }
      if (nav) {
        nav.classList.toggle('on', active);
      }
    });
  }

  function syncViewFromHash() {
    const hash = window.location.hash.toLowerCase();
    if (hash === '#view-journey' || hash === '#journey') {
      switchView('journey');
    } else if (hash === '#view-personas' || hash === '#personas') {
      switchView('personas');
    }
  }

  window.setJourneyFilter = setJourneyFilter;
  window.switchView = switchView;

  window.addEventListener('DOMContentLoaded', () => {
    renderJourney();
    syncViewFromHash();
  });
  window.addEventListener('hashchange', syncViewFromHash);
})();
