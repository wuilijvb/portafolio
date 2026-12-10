/* ==========================================================================
   Portafolio — Dora Paulina Díaz Flores
   Interacciones: menú móvil, sección activa, filtros, modales,
   animación de aparición, ojos de la gatita y validación del formulario.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMenu();
  initHeaderShadow();
  initActiveLink();
  initFilters();
  initModals();
  initReveal();
  initCatEyes();
  initContactForm();
  document.getElementById("anio").textContent = new Date().getFullYear();
});

/* ---------- Menú móvil ---------- */
function initMenu() {
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("menu-principal");
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".sr-only").textContent = open ? "Cerrar menú" : "Abrir menú";
    menu.classList.toggle("is-open", open);
  };

  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  // Cerrar al elegir un enlace o con la tecla Escape
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  // Si se agranda la ventana a escritorio, reiniciar el estado
  window.matchMedia("(min-width: 960px)").addEventListener("change", () => setOpen(false));
}

/* ---------- Borde del header al hacer scroll ---------- */
function initHeaderShadow() {
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- Resaltar la sección visible en el menú ---------- */
function initActiveLink() {
  const links = [...document.querySelectorAll(".nav__link")];
  const sections = links.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((l) => {
        const active = l.getAttribute("href") === `#${entry.target.id}`;
        l.classList.toggle("is-active", active);
        if (active) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach((s) => observer.observe(s));
}

/* ---------- Filtro de proyectos ---------- */
function initFilters() {
  const buttons = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      projects.forEach((p) => {
        const cats = p.dataset.category.split(" ");
        p.hidden = !(filter === "todos" || cats.includes(filter));
      });
    });
  });
}

/* ---------- Modales con <dialog> nativo ---------- */
function initModals() {
  let lastTrigger = null;

  document.querySelectorAll("[data-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const dialog = document.getElementById(trigger.dataset.modal);
      if (!dialog) return;
      lastTrigger = trigger;
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", ""); // respaldo para navegadores antiguos
      }
      document.body.style.overflow = "hidden";
    });
  });

  document.querySelectorAll("dialog.modal").forEach((dialog) => {
    // Botón de cerrar
    dialog.querySelector("[data-close]")?.addEventListener("click", () => dialog.close());
    // Clic fuera del contenido (en el fondo) cierra el modal
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
    // Al cerrar (incluye Escape): restaurar scroll y foco
    dialog.addEventListener("close", () => {
      document.body.style.overflow = "";
      lastTrigger?.focus();
    });
  });
}

/* ---------- Animación de aparición al hacer scroll ---------- */
function initReveal() {
  const items = document.querySelectorAll(".section__head, .project, .skills__group, .timeline__item, .certs, .form, .contact__links");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  items.forEach((el) => el.classList.add("reveal"));
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => observer.observe(el));
}

/* ---------- Ojos de la gatita que siguen el cursor ---------- */
function initCatEyes() {
  const svg = document.querySelector(".cat");
  const eyes = document.querySelectorAll(".cat__eye");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!svg || !eyes.length || reduce) return;

  const MAX = 7; // distancia máxima que se mueve la pupila (en unidades del SVG)
  let frame = null;

  window.addEventListener("pointermove", (e) => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      const box = svg.getBoundingClientRect();
      const scale = 360 / box.width; // viewBox de 360 de ancho
      eyes.forEach((eye) => {
        const cx = Number(eye.dataset.cx), cy = Number(eye.dataset.cy);
        const dx = (e.clientX - box.left) * scale - cx;
        const dy = (e.clientY - box.top) * scale - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const k = Math.min(MAX, dist / 12) / dist;
        const x = cx + dx * k, y = cy + 2 + dy * k;
        eye.querySelector(".cat__pupil").setAttribute("cx", x.toFixed(1));
        eye.querySelector(".cat__pupil").setAttribute("cy", y.toFixed(1));
        eye.querySelector(".cat__shine").setAttribute("cx", (x - 4).toFixed(1));
        eye.querySelector(".cat__shine").setAttribute("cy", (y - 6).toFixed(1));
      });
    });
  }, { passive: true });
}

/* ---------- Validación del formulario de contacto ---------- */
function initContactForm() {
  const form = document.getElementById("form-contacto");
  if (!form) return;

  const status = document.getElementById("form-status");
  const message = form.elements.mensaje;
  const counter = document.getElementById("mensaje-contador");
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Reglas por campo: devuelven un texto de error o "" si es válido
  const rules = {
    nombre: (v) => {
      if (!v.trim()) return "Escribe tu nombre.";
      if (v.trim().length < 3) return "El nombre debe tener al menos 3 caracteres.";
      if (!/^[\p{L}\s.'-]+$/u.test(v.trim())) return "Usa solo letras y espacios.";
      return "";
    },
    correo: (v) => {
      if (!v.trim()) return "Escribe tu correo electrónico.";
      if (!EMAIL_RE.test(v.trim())) return "El formato del correo no es válido (ej. nombre@dominio.com).";
      return "";
    },
    asunto: (v) => (v ? "" : "Selecciona un asunto."),
    mensaje: (v) => {
      if (!v.trim()) return "Escribe un mensaje.";
      if (v.trim().length < 20) return `El mensaje es muy corto (${v.trim().length}/20 caracteres mínimo).`;
      return "";
    },
  };

  const validateField = (field) => {
    const error = rules[field.name]?.(field.value) ?? "";
    const errorEl = document.getElementById(`${field.id}-error`);
    field.classList.toggle("is-invalid", Boolean(error));
    field.classList.toggle("is-valid", !error);
    field.setAttribute("aria-invalid", String(Boolean(error)));
    if (errorEl) errorEl.textContent = error;
    return !error;
  };

  // Validar al salir del campo y, si ya tenía error, mientras se escribe
  Object.keys(rules).forEach((name) => {
    const field = form.elements[name];
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => { if (field.classList.contains("is-invalid")) validateField(field); });
  });

  message.addEventListener("input", () => {
    counter.textContent = `${message.value.length} / ${message.maxLength}`;
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "form__status";
    status.textContent = "";

    // Campo trampa: si un bot lo llenó, ignorar en silencio
    if (form.elements._gotcha.value) return;

    const fields = Object.keys(rules).map((n) => form.elements[n]);
    const results = fields.map(validateField);
    if (results.includes(false)) {
      fields[results.indexOf(false)].focus();
      status.classList.add("is-error");
      status.textContent = "Revisa los campos marcados.";
      return;
    }

    const button = form.querySelector('button[type="submit"]');
    const data = Object.fromEntries(new FormData(form));

    // Si Formspree aún no está configurado, se usa el cliente de correo como respaldo
    if (form.action.includes("TU_ID_FORMSPREE")) {
      const to = "paulinadf76@gmail.com";
      const subject = encodeURIComponent(`[Portafolio] ${data.asunto} — ${data.nombre}`);
      const body = encodeURIComponent(`${data.mensaje}\n\n— ${data.nombre} (${data.correo})`);
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      status.classList.add("is-ok");
      status.textContent = "Se abrió tu aplicación de correo con el mensaje listo para enviar.";
      return;
    }

    button.disabled = true;
    button.textContent = "Enviando…";
    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(res.statusText);
      form.reset();
      form.querySelectorAll(".is-valid").forEach((el) => el.classList.remove("is-valid"));
      counter.textContent = `0 / ${message.maxLength}`;
      status.classList.add("is-ok");
      status.textContent = "¡Gracias! Tu mensaje se envió correctamente. Te responderé pronto.";
    } catch {
      status.classList.add("is-error");
      status.textContent = "No se pudo enviar. Intenta de nuevo o escríbeme directamente por correo.";
    } finally {
      button.disabled = false;
      button.textContent = "Enviar mensaje";
    }
  });
}
