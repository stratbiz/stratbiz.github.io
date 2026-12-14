/*
 * LISTA DE APPS STRATBIZ
 * Para agregar una app, copia un bloque { ... }, pégalo dentro de la lista y cambia sus datos.
 *
 *   nombre:      Nombre que verá la gente.
 *   categoria:   Una de: Cursos, Plan de negocios, Herramientas (o crea otra; aparece sola como filtro).
 *   descripcion: Una o dos frases sobre para qué sirve.
 *   icono:       Un emoji.
 *   imagen:      (Opcional) Captura de la app, 1280 × 800, en assets/img/apps/. Sin imagen, la tarjeta sale sin foto.
 *   url:         Dirección de la app (de preferencia su página de GitHub Pages).
 *                Déjala vacía ('') para mostrarla como "Próximamente".
 *
 * Mientras una app no se mude a GitHub, su url puede seguir apuntando a Google Sites.
 */
window.STRATBIZ_APPS = [
  {
    nombre: 'Aula StratBiz',
    categoria: 'Cursos',
    descripcion: 'Tus cursos en línea: lecciones, quiz por módulo y constancia con folio verificable. Entras con tu WhatsApp y tu NIP.',
    icono: '🎓',
    imagen: 'assets/img/apps/aula.jpg',
    url: 'https://stratbiz.github.io/aula/'
  },
  {
    nombre: 'Datos del Negocio',
    categoria: 'Plan de negocios',
    descripcion: 'Captura la información base de tu negocio: giro, propuesta de valor, clientes y operación.',
    icono: '🗂️',
    imagen: 'assets/img/apps/datos-negocio.jpg',
    url: 'https://sites.google.com/view/stratbiz/plan-de-negocios/datos-del-negocio'
  },
  {
    nombre: 'Plan Financiero',
    categoria: 'Plan de negocios',
    descripcion: 'Registra tus productos, costos y gastos, y obtén tu proyección financiera en una hoja propia.',
    icono: '📊',
    imagen: 'assets/img/apps/plan-financiero.jpg',
    url: 'https://stratbiz.github.io/plan-financiero/index.html'
  },
  {
    nombre: 'Salario Bruto',
    categoria: 'Plan de negocios',
    descripcion: 'Calcula el costo real de un sueldo para planear la contratación de tu equipo.',
    icono: '💼',
    imagen: 'assets/img/apps/salario-bruto.jpg',
    url: 'https://stratbiz.github.io/salario-bruto/'
  },
  {
    nombre: 'Mi bitácora',
    categoria: 'Herramientas',
    descripcion: 'Registra tus avances y aprendizajes durante el programa.',
    icono: '📝',
    imagen: 'assets/img/apps/bitacora.jpg',
    url: 'https://stratbiz.github.io/bitacora/index.html'
  }
];
