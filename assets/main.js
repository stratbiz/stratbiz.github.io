/* StratBiz · comportamiento del sitio: menú, animaciones y diagnóstico */
(function () {
  'use strict';

  var WHATSAPP = '525620096690';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Menú en celular ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.querySelector('.nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  /* ---------- Año del pie ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Aparición al hacer scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- Estrella del logo: recorre «strat» y aterriza en su lugar ---------- */
  var starMove = document.getElementById('starMove');
  if (starMove && !reduceMotion && typeof starMove.beginElement === 'function') {
    starMove.beginElement();
  }

  /* ---------- Palabra que cambia en la portada ---------- */
  var rot = document.getElementById('rotator');
  if (rot && !reduceMotion) {
    var words = rot.getAttribute('data-words').split('|');
    var wi = 0;
    setInterval(function () {
      rot.classList.add('out');
      setTimeout(function () {
        wi = (wi + 1) % words.length;
        rot.textContent = words[wi];
        rot.classList.remove('out');
      }, 350);
    }, 2200);
  }

  /* ---------- Contadores ---------- */
  var counters = document.querySelectorAll('[data-count]');
  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (reduceMotion) { el.textContent = target; return; }
    var start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1200, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCounter(en.target); co.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { co.observe(el); });
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- Diagnóstico ---------- */
  var box = document.getElementById('diag-box');
  if (!box) return;

  var QUESTIONS = [
    {
      id: 'giro', title: '¿A qué se dedica tu negocio?', help: 'Elige el giro más cercano.',
      options: [
        { v: 'turismo', t: 'Turismo y hospitalidad', s: 'Hotel, restaurante, agencia, tours' },
        { v: 'educacion', t: 'Educación y capacitación', s: 'Escuela, academia, cursos' },
        { v: 'servicios', t: 'Servicios profesionales', s: 'Despacho, consultoría, salud' },
        { v: 'comercio', t: 'Comercio y retail', s: 'Tienda física o en línea' },
        { v: 'agro', t: 'Agronegocios', s: 'Producción, viveros, ornamentales' },
        { v: 'otro', t: 'Otro giro', s: 'Manufactura, construcción, etc.' }
      ]
    },
    {
      id: 'equipo', title: '¿Cuántas personas trabajan contigo?', help: 'Incluyéndote a ti.',
      options: [
        { v: '1', t: 'Solo yo' },
        { v: '2-10', t: 'De 2 a 10' },
        { v: '11-50', t: 'De 11 a 50' },
        { v: '51+', t: 'Más de 50' }
      ]
    },
    {
      id: 'areas', title: '¿En qué se va más tiempo cada semana?', help: 'Elige hasta 2 opciones.', multi: 2,
      options: [
        { v: 'ventas', t: 'Atender clientes y cotizar', s: 'WhatsApp, correos, seguimiento' },
        { v: 'marketing', t: 'Crear contenido y publicar', s: 'Redes sociales, anuncios' },
        { v: 'finanzas', t: 'Facturas, cobranza y reportes', s: 'Excel, conciliaciones' },
        { v: 'rrhh', t: 'Personal y capacitación', s: 'Contratar, nómina, inducción' },
        { v: 'operacion', t: 'Pedidos, inventario y agenda', s: 'Citas, existencias, entregas' }
      ]
    },
    {
      id: 'horas', title: '¿Cuántas horas a la semana se van en tareas repetitivas?', help: 'Sumando a todo el equipo, un cálculo aproximado.',
      options: [
        { v: 0, t: 'Menos de 5 horas' },
        { v: 1, t: 'De 5 a 10 horas' },
        { v: 2, t: 'De 10 a 20 horas' },
        { v: 3, t: 'Más de 20 horas' }
      ]
    },
    {
      id: 'ia', title: '¿Cómo usan hoy la inteligencia artificial?', help: 'Sé honesto: no hay respuesta incorrecta.',
      options: [
        { v: 0, t: 'Todavía no la usamos' },
        { v: 1, t: 'A veces, con ChatGPT o similar', s: 'Para dudas o textos sueltos' },
        { v: 2, t: 'A diario, en varias tareas', s: 'Pero cada quien a su manera' },
        { v: 3, t: 'Ya tenemos procesos automatizados', s: 'Y queremos llevarlo más lejos' }
      ]
    }
  ];

  var AREAS = {
    ventas: {
      nombre: 'Atención y ventas',
      que: 'Un asistente que responde preguntas frecuentes, arma cotizaciones con tus precios y te avisa cuándo dar seguimiento.',
      ej: {
        turismo: 'Responder disponibilidad, tarifas y paquetes por WhatsApp a cualquier hora.',
        educacion: 'Contestar dudas de inscripción, costos y horarios, y dar seguimiento a interesados.',
        servicios: 'Preparar propuestas y cotizaciones a partir de una plantilla en minutos.',
        comercio: 'Contestar existencias, precios y envíos sin dejar en visto a nadie.',
        agro: 'Enviar catálogo y precios por volumen a compradores y viveros.',
        otro: 'Ordenar prospectos y preparar cotizaciones con tu lista de precios.'
      }
    },
    marketing: {
      nombre: 'Marketing y contenido',
      que: 'Un calendario de contenido con IA: ideas, textos e imágenes para un mes en una sola sesión, con tu tono de marca.',
      ej: {
        turismo: 'Publicaciones de temporada, reseñas y promociones listas con anticipación.',
        educacion: 'Campañas de inscripción y contenido útil para padres o alumnos.',
        servicios: 'Artículos de LinkedIn y casos de éxito que generan confianza.',
        comercio: 'Fichas de producto, anuncios de Meta y promociones por fecha.',
        agro: 'Fotos y descripciones de catálogo por temporada (Día de Muertos, Navidad, 10 de mayo).',
        otro: 'Un plan de publicaciones constante sin depender de la inspiración del día.'
      }
    },
    finanzas: {
      nombre: 'Finanzas y administración',
      que: 'Hojas que se llenan solas, reportes semanales automáticos y recordatorios de cobranza.',
      ej: {
        turismo: 'Cortes diarios y reporte de ocupación sin capturar a mano.',
        educacion: 'Control de colegiaturas y recordatorios de pago a familias.',
        servicios: 'Seguimiento de facturas por cobrar y horas por cliente.',
        comercio: 'Ventas, márgenes y existencias en un solo tablero.',
        agro: 'Costos por lote y flujo de efectivo por temporada.',
        otro: 'Un tablero de ingresos y gastos que se actualiza solo.'
      }
    },
    rrhh: {
      nombre: 'Personal y capacitación',
      que: 'Manuales y cursos internos hechos con IA, y un proceso de inducción que no depende de ti.',
      ej: {
        turismo: 'Capacitación de servicio al cliente para temporada alta.',
        educacion: 'Formación docente en IA aplicada al aula.',
        servicios: 'Procedimientos documentados para que el equipo trabaje igual.',
        comercio: 'Inducción de vendedores en una semana, no en un mes.',
        agro: 'Instructivos de procesos de cultivo y empaque para nuevo personal.',
        otro: 'Descripciones de puesto, vacantes y entrevistas estructuradas en minutos.'
      }
    },
    operacion: {
      nombre: 'Operación diaria',
      que: 'Flujos automáticos entre formularios, hojas y mensajes: el pedido entra, se registra y se avisa solo.',
      ej: {
        turismo: 'Reservas que se registran y confirman sin intervención.',
        educacion: 'Inscripciones, listas y constancias generadas automáticamente.',
        servicios: 'Agenda de citas con confirmación y recordatorio.',
        comercio: 'Alertas de inventario bajo y pedidos a proveedores.',
        agro: 'Registro de pedidos y programación de entregas por ruta.',
        otro: 'Pedidos y entregas en un solo flujo, sin capturar dos veces.'
      }
    }
  };

  var NIVELES = ['Inicial', 'Exploración', 'Adopción', 'Automatización'];
  var PRIMER_PASO = [
    'Un taller práctico para que tú y tu equipo usen IA desde la primera semana en las áreas que elegiste.',
    'Convertir el uso ocasional en asistentes y prompts propios para tus tareas de todos los días.',
    'Ordenar lo que ya hacen y automatizar un flujo completo de principio a fin.',
    'Integrar agentes de IA con tus sistemas y medir el retorno de cada automatización.'
  ];
  var POTENCIAL = ['Moderado', 'Medio', 'Alto', 'Muy alto'];

  var answers = {};
  var idx = 0;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function labelOf(qid, v) {
    var q = QUESTIONS.filter(function (x) { return x.id === qid; })[0];
    var o = q.options.filter(function (x) { return x.v === v; })[0];
    return o ? o.t : '';
  }

  function renderQuestion() {
    var q = QUESTIONS[idx];
    var cur = answers[q.id];
    var html = '<div class="step">' +
      '<div class="progress"><div style="transform:scaleX(' + (idx / QUESTIONS.length).toFixed(2) + ')"></div></div>' +
      '<div class="q-count">Pregunta ' + (idx + 1) + ' de ' + QUESTIONS.length + '</div>' +
      '<div class="q-title">' + esc(q.title) + '</div>' +
      '<div class="q-help">' + esc(q.help) + '</div>' +
      '<div class="options" role="group" aria-label="' + esc(q.title) + '">';
    q.options.forEach(function (o, i) {
      var sel = q.multi ? (cur || []).indexOf(o.v) > -1 : cur === o.v;
      html += '<button type="button" class="opt' + (sel ? ' sel' : '') + '" data-i="' + i + '" aria-pressed="' + sel + '">' +
        esc(o.t) + (o.s ? '<small>' + esc(o.s) + '</small>' : '') + '</button>';
    });
    html += '</div><div class="q-error" id="q-error" aria-live="polite"></div>' +
      '<div class="q-nav">' +
      (idx > 0 ? '<button type="button" class="btn btn-sec" id="q-back">← Atrás</button>' : '<span></span>') +
      (q.multi ? '<button type="button" class="btn btn-pri" id="q-next">' + (idx === QUESTIONS.length - 1 ? 'Ver mi resultado' : 'Siguiente →') + '</button>' : '') +
      '</div></div>';
    box.innerHTML = html;

    box.querySelectorAll('.opt').forEach(function (b) {
      b.addEventListener('click', function () {
        var o = q.options[+b.getAttribute('data-i')];
        document.getElementById('q-error').textContent = '';
        if (q.multi) {
          var arr = (answers[q.id] || []).slice();
          var p = arr.indexOf(o.v);
          if (p > -1) { arr.splice(p, 1); }
          else if (arr.length < q.multi) { arr.push(o.v); }
          else { document.getElementById('q-error').textContent = 'Puedes elegir hasta ' + q.multi + '. Quita una para cambiarla.'; return; }
          answers[q.id] = arr;
          renderQuestion();
        } else {
          answers[q.id] = o.v;
          b.classList.add('sel');
          setTimeout(next, 220);
        }
      });
    });
    var back = document.getElementById('q-back');
    if (back) back.addEventListener('click', function () { idx--; renderQuestion(); });
    var nx = document.getElementById('q-next');
    if (nx) nx.addEventListener('click', function () {
      if (!(answers[q.id] || []).length) {
        document.getElementById('q-error').textContent = 'Elige al menos una opción para continuar.';
        return;
      }
      next();
    });
  }

  function next() {
    if (idx < QUESTIONS.length - 1) { idx++; renderQuestion(); }
    else { renderResult(); }
  }

  function renderResult() {
    var giro = answers.giro;
    var areas = answers.areas;
    var nivel = answers.ia;
    var pot = answers.horas;

    var html = '<div class="step">' +
      '<div class="progress"><div style="transform:scaleX(1)"></div></div>' +
      '<div class="q-title">Tu mapa de automatización</div>' +
      '<div class="q-help">' + esc(labelOf('giro', giro)) + ' · ' + esc(labelOf('equipo', answers.equipo)) + '</div>' +
      '<div class="result-top">' +
      '<div class="tile"><span>Madurez digital</span><strong>' + NIVELES[nivel] + '</strong></div>' +
      '<div class="tile"><span>Potencial de ahorro</span><strong>' + POTENCIAL[pot] + '</strong></div>' +
      '<div class="tile"><span>Áreas prioritarias</span><strong>' + areas.length + '</strong></div>' +
      '</div>';

    areas.forEach(function (a) {
      var A = AREAS[a];
      html += '<div class="area"><span class="tag">Prioridad</span><h4>' + esc(A.nombre) + '</h4>' +
        '<p>' + esc(A.que) + '</p><p style="margin-top:8px;color:#1D1D1F">En tu giro: ' + esc(A.ej[giro]) + '</p></div>';
    });

    html += '<div class="first-step"><span>Tu primer paso recomendado</span><p>' + esc(PRIMER_PASO[nivel]) + '</p></div>' +
      '<div class="q-nav" style="justify-content:flex-start;flex-wrap:wrap">' +
      '<a class="btn btn-wa" id="wa-link" target="_blank" rel="noopener" href="' + waLink() + '">Platicarlo por WhatsApp</a>' +
      '<button type="button" class="btn btn-sec" id="q-restart">Volver a empezar</button></div>' +
      '<p class="fine">Tus respuestas no se guardan en este sitio. Solo se comparten si decides enviarlas por WhatsApp. Consulta el <a href="aviso-de-privacidad.html">aviso de privacidad</a>.</p>' +
      '</div>';
    box.innerHTML = html;
    document.getElementById('q-restart').addEventListener('click', function () { answers = {}; idx = 0; renderQuestion(); });
  }

  function waLink() {
    var areasTxt = answers.areas.map(function (a) { return AREAS[a].nombre; }).join(', ');
    var msg = 'Hola Dr. Ernesto, hice el diagnóstico en el sitio de StratBiz:\n' +
      '• Giro: ' + labelOf('giro', answers.giro) + '\n' +
      '• Equipo: ' + labelOf('equipo', answers.equipo) + '\n' +
      '• Más tiempo en: ' + areasTxt + '\n' +
      '• Tareas repetitivas: ' + labelOf('horas', answers.horas) + ' a la semana\n' +
      '• Uso de IA: ' + labelOf('ia', answers.ia) + '\n' +
      'Me gustaría platicar sobre mi mapa de automatización.';
    return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg);
  }

  renderQuestion();
})();
