const products = [
  { name: "Bolillo tradicional", cents: 600, stock: 8, quantity: 0 },
  { name: "Concha de vainilla", cents: 1400, stock: 8, quantity: 0 },
  { name: "Croissant de mantequilla", cents: 2800, stock: 8, quantity: 0 }
];
const money = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });
const catalog = document.querySelector("#bakery-products");
const basket = document.querySelector("#basket");
const amount = document.querySelector("#total");
const form = document.querySelector("#checkout");
const charge = document.querySelector("#charge");
const clear = document.querySelector("#clear");
const paid = form.elements.paid;
const feedback = document.querySelector("#sale-feedback");
let serial = 0;

function total() {
  return products.reduce((sum, item) => sum + item.cents * item.quantity, 0);
}

function render() {
  catalog.replaceChildren();
  basket.replaceChildren();
  products.forEach((item) => {
    const row = document.createElement("li");
    const detail = document.createElement("span");
    const add = document.createElement("button");
    detail.textContent = `${item.name} · ${money.format(item.cents / 100)}`;
    add.type = "button";
    add.textContent = "Agregar";
    add.setAttribute("aria-label", `Agregar ${item.name}`);
    add.disabled = item.quantity >= item.stock;
    add.addEventListener("click", () => {
      item.quantity += 1;
      feedback.textContent = "";
      render();
      catalog.querySelector(`[aria-label="${add.getAttribute("aria-label")}"]`).focus();
    });
    row.append(detail, add);
    catalog.append(row);
    if (item.quantity > 0) {
      const line = document.createElement("li");
      line.textContent = `${item.quantity} × ${item.name}`;
      basket.append(line);
    }
  });
  const subtotal = total();
  amount.textContent = money.format(subtotal / 100);
  charge.disabled = clear.disabled = subtotal === 0;
  if (!subtotal) {
    const empty = document.createElement("li");
    empty.textContent = "La venta está vacía.";
    basket.append(empty);
  }
}

paid.addEventListener("input", () => paid.setCustomValidity(""));
clear.addEventListener("click", () => {
  products.forEach((item) => { item.quantity = 0; });
  form.reset();
  paid.setCustomValidity("");
  feedback.textContent = "Carrito vacío.";
  render();
  catalog.querySelector("button:enabled")?.focus();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const subtotal = total();
  if (subtotal === 0) return;
  const cash = Math.round(paid.valueAsNumber * 100);
  if (cash < subtotal) {
    paid.setCustomValidity("El efectivo recibido es menor que el total.");
    paid.reportValidity();
    return;
  }
  products.forEach((item) => {
    item.stock -= item.quantity;
    item.quantity = 0;
  });
  serial += 1;
  feedback.textContent = `Ticket #${String(serial).padStart(4, "0")} · ${money.format(subtotal / 100)} · Cambio ${money.format((cash - subtotal) / 100)}`;
  form.reset();
  render();
  catalog.querySelector("button:enabled")?.focus();
});

render();
