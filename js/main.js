const caseLink = document.querySelector("[data-case]");
const caseDialog = document.querySelector("#miga-dialog");

caseLink.addEventListener("click", (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (typeof caseDialog.showModal === "function") {
    event.preventDefault();
    caseDialog.showModal();
  }
});

caseDialog.addEventListener("close", () => caseLink.focus());

const form = document.querySelector("#contact-form");
const fields = [form.elements.nombre, form.elements.correo, form.elements.mensaje];
const status = document.querySelector("#contact-status");
const rules = {
  nombre: "Escribe un nombre de al menos 2 caracteres.",
  correo: "Introduce una dirección de correo válida.",
  mensaje: "Escribe un mensaje de al menos 10 caracteres."
};

function validate(field) {
  const value = field.value.trim();
  const valid = value.length > 0 && field.validity.valid &&
    (field.minLength < 0 || value.length >= field.minLength);
  const error = document.getElementById(field.getAttribute("aria-describedby"));
  field.setAttribute("aria-invalid", String(!valid));
  error.textContent = valid ? "" : rules[field.name];
  return valid;
}

form.noValidate = true;
fields.forEach((field) => {
  field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") validate(field);
    status.textContent = "";
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const invalid = fields.filter((field) => !validate(field));
  if (invalid.length) {
    status.textContent = "Revisa los campos marcados.";
    invalid[0].focus();
    return;
  }

  const [name, email, message] = fields.map((field) => field.value.trim());
  const subject = encodeURIComponent("Contacto desde el portafolio");
  const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
  status.textContent = "Se preparó el borrador. Si no se abre tu aplicación, usa el enlace de correo institucional.";
  window.location.href = `${form.getAttribute("action")}?subject=${subject}&body=${body}`;
});

const canvas = document.querySelector("#wireframe");
const context = canvas.getContext("2d");

function point(major, minor) {
  const r = 1.05 + 0.33 * Math.cos(minor);
  const x = r * Math.cos(major);
  const z = r * Math.sin(major);
  const y = 0.33 * Math.sin(minor);
  const tilt = 0.62;
  const vertical = y * Math.cos(tilt) - z * Math.sin(tilt);
  const depth = y * Math.sin(tilt) + z * Math.cos(tilt);
  const angle = -0.37;
  const perspective = 168 * 4.8 / (4.8 - depth);
  return {
    x: canvas.width / 2 + perspective * (x * Math.cos(angle) - vertical * Math.sin(angle)),
    y: canvas.height / 2 + perspective * (x * Math.sin(angle) + vertical * Math.cos(angle)),
    depth
  };
}

function drawWireframe() {
  const columns = 66;
  const rows = 28;
  const fullCircle = Math.PI * 2;
  const mesh = Array.from({ length: columns }, (_, column) =>
    Array.from({ length: rows }, (_, row) => point(column * fullCircle / columns, row * fullCircle / rows))
  );
  const edges = mesh.flatMap((column, i) => column.flatMap((vertex, j) => [
    [vertex, column[(j + 1) % rows]],
    [vertex, mesh[(i + 1) % columns][j]]
  ]));
  edges.sort((a, b) => a[0].depth - b[0].depth);
  context.lineWidth = 1.15;
  for (const [start, end] of edges) {
    const opacity = Math.max(0.15, 0.5 + start.depth * 0.35);
    context.strokeStyle = `rgba(117, 255, 216, ${opacity})`;
    context.beginPath();
    context.moveTo(start.x, start.y);
    context.lineTo(end.x, end.y);
    context.stroke();
  }
}

if (context) drawWireframe();
