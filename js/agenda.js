const contacts = [
  { id: 1, name: "Ana Ríos", phone: "000 000 0101" },
  { id: 2, name: "Luis Silva", phone: "000 000 0102" },
  { id: 3, name: "María Luna", phone: "000 000 0103" }
];
const personList = document.querySelector("#contacts");
const search = document.querySelector("#search");
const agenda = document.querySelector("#agenda-form");
const person = agenda.elements.nombre;
const phone = agenda.elements.telefono;
const heading = document.querySelector("#form-title");
const cancel = document.querySelector("#cancel-edit");
const notice = document.querySelector("#agenda-status");
let editingId = null;
let nextId = 4;

function resetEditor() {
  agenda.reset();
  person.setCustomValidity("");
  editingId = null;
  heading.textContent = "Nuevo contacto";
  cancel.hidden = true;
}

function renderContacts() {
  const filter = search.value.trim().toLocaleLowerCase("es");
  const visible = contacts.filter(({ name }) => name.toLocaleLowerCase("es").includes(filter));
  personList.replaceChildren();
  if (!visible.length) {
    const empty = document.createElement("li");
    empty.textContent = "No se encontraron contactos.";
    personList.append(empty);
    return;
  }
  for (const contact of visible) {
    const row = document.createElement("li");
    const detail = document.createElement("div");
    const name = document.createElement("span");
    const number = document.createElement("span");
    const edit = document.createElement("button");
    name.className = "person-name";
    name.textContent = contact.name;
    number.className = "person-number";
    number.textContent = contact.phone;
    edit.type = "button";
    edit.className = "secondary";
    edit.textContent = "Editar";
    edit.setAttribute("aria-label", `Editar a ${contact.name}`);
    edit.addEventListener("click", () => {
      editingId = contact.id;
      heading.textContent = "Editar contacto";
      person.setCustomValidity("");
      person.value = contact.name;
      phone.value = contact.phone;
      cancel.hidden = false;
      notice.textContent = "";
      person.focus();
    });
    detail.append(name, number);
    row.append(detail, edit);
    personList.append(row);
  }
}

person.addEventListener("input", () => person.setCustomValidity(""));
search.addEventListener("input", renderContacts);
cancel.addEventListener("click", () => {
  resetEditor();
  person.focus();
});
agenda.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = person.value.trim();
  if (name.length < 2) {
    person.setCustomValidity("Usa un nombre de al menos 2 caracteres.");
    person.reportValidity();
    return;
  }
  const number = phone.value.trim();
  const current = contacts.find(({ id }) => id === editingId);
  if (current) Object.assign(current, { name, phone: number });
  else contacts.push({ id: nextId++, name, phone: number });
  search.value = "";
  resetEditor();
  renderContacts();
  notice.textContent = `${name} se guardó en la demo.`;
  person.focus();
});

renderContacts();
