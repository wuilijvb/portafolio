const config = window.PORTFOLIO_CONFIG || {};
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav-principal');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('is-open'); menuButton.setAttribute('aria-expanded', 'false');
}));

function setProfileLink(id, url, prefix = '') {
  const link = document.getElementById(id);
  if (!link || !url) { if (link) link.hidden = true; return; }
  link.href = prefix + url;
  link.hidden = false;
}
setProfileLink('email-link', config.email, 'mailto:');
setProfileLink('github-link', config.github);
setProfileLink('linkedin-link', config.linkedin);

const projects = {
  miga: {
    kicker: '01 / OPERACIÓN · COMERCIO · 2026', title: 'Miga — Punto de venta e inventario',
    body: `<p>Proyecto académico colaborativo para apoyar la operación de una panadería. El sistema contempla caja, catálogo, inventario, ventas, usuarios, clientes, reportes y configuración.</p><h3>Mi participación</h3><p>En un equipo de tres personas participé en la planeación y análisis de requerimientos funcionales, no funcionales y reglas de negocio; también colaboré en el diseño y las funciones. Se usó Git y GitHub para control de cambios.</p><h3>Enfoque del sistema</h3><p>La interfaz organiza el trabajo por áreas operativas: consulta del tablero, punto de venta, administración de productos y existencias, historial de ventas y seguimiento de clientes. Las capturas muestran la experiencia visual del proyecto.</p><p class="dialog-note">El repositorio, la demo y el stack de esta colaboración están pendientes de documentar con sus enlaces y datos técnicos verificables.</p>${projectLinks('miga')}`
  },
  workmind: {
    kicker: '02 / GESTIÓN · RECURSOS HUMANOS · 2026', title: 'WorkMind — Control de empleados',
    body: `<p>Sistema de Recursos Humanos desarrollado en equipo de seis personas para reunir tareas administrativas en una aplicación con arquitectura MVC.</p><h3>Alcance funcional</h3><p>Incluye autenticación, roles, módulos para empleados y contratos, horarios y asistencias, nómina y pagos. El trabajo incluyó documentación y apoyo a la implementación.</p><h3>Stack documentado</h3><p>PHP, MySQL, HTML, CSS y JavaScript. El diseño modular ayuda a ordenar responsabilidades por área de gestión.</p>${projectLinks('workmind')}`
  },
  nebula: {
    kicker: '03 / HOSPITALIDAD · DESARROLLO WEB · 2026', title: 'Hotel NEBULA — Sitio web',
    body: `<p>Sitio web para presentar Hotel NEBULA. La portada muestra el hotel y dirige a las secciones de habitaciones, experiencia, amenidades y contacto; incluye llamadas a reservar y consultar habitaciones.</p><h3>Enfoque</h3><p>Una página de bienvenida visual que comunica el estilo del hotel y facilita que la persona visitante encuentre información y opciones de reservación.</p><h3>Stack documentado</h3><p>HTML5, CSS3, JavaScript, PHP y Fetch API. La captura compartida corresponde a la portada; no se agregan métricas ni detalles internos que no estén documentados.</p>${projectLinks('nebula')}`
  },
  adventure: {
    kicker: '04 / DATOS · INTELIGENCIA DE NEGOCIOS · 2026', title: 'Análisis de ventas con AdventureWorksDW',
    body: `<p>Ejercicio de análisis para responder preguntas de negocio a partir de AdventureWorksDW: comparar ventas por país y año e identificar clientes según el monto de compra.</p><h3>Proceso</h3><p>Se prepararon consultas T-SQL en SQL Server y un cubo multidimensional en Visual Studio para explorar y presentar los resultados.</p><h3>Herramientas documentadas</h3><p>SQL Server, T-SQL y Visual Studio. El resultado es una lectura estructurada de ventas y clientes desde distintas perspectivas.</p>${projectLinks('adventure')}`
  },
  labs: {
    kicker: '05 / PRÁCTICA WEB · 2026', title: 'AccesoLab — Control de laboratorios',
    body: `<p>Sistema web para administrar usuarios, planteles y carreras; registrar el uso de laboratorios y generar reportes.</p><h3>Flujo de registro</h3><p>La pantalla permite capturar profesor, fecha, horarios de entrada y salida, carrera, materia, laboratorio, periodo, cantidad de alumnos y nombre de la práctica.</p><h3>Stack documentado</h3><p>PHP, MySQL y PHPMailer. El proyecto incluye operaciones CRUD y envío de correos.</p>${projectLinks('labs')}`
  }
};
function projectLinks(key) {
  const item = config.projects?.[key] || {};
  const links = [];
  if (item.repository) links.push(`<a href="${safeUrl(item.repository)}" target="_blank" rel="noopener noreferrer">Repositorio ↗</a>`);
  if (item.demo) links.push(`<a href="${safeUrl(item.demo)}" target="_blank" rel="noopener noreferrer">Demo ↗</a>`);
  return links.length ? `<div class="dialog-links">${links.join('')}</div>` : '';
}
function safeUrl(value) { try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : '#'; } catch { return '#'; } }
const dialog = document.querySelector('#project-dialog');
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  const project = projects[button.dataset.project]; if (!project) return;
  document.querySelector('#dialog-kicker').textContent = project.kicker;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-body').innerHTML = project.body;
  dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

const form = document.querySelector('#contact-form');
form.addEventListener('submit', event => {
  event.preventDefault();
  const status = document.querySelector('#form-status');
  if (!form.reportValidity()) { status.textContent = 'Revisa tu nombre, correo y mensaje antes de continuar.'; return; }
  if (!config.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email)) {
    status.textContent = 'Agrega tu correo real en js/config.js para activar el envío.'; return;
  }
  const data = new FormData(form);
  const subject = encodeURIComponent(`Contacto desde tu portafolio — ${data.get('nombre')}`);
  const body = encodeURIComponent(`Hola Adriana,\n\n${data.get('mensaje')}\n\nPuedes responderme a: ${data.get('correo')}`);
  status.textContent = 'Abriendo tu aplicación de correo para enviar el mensaje.';
  window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
});
