const distanceInput = document.querySelector("#distance");
const noEcho = document.querySelector("#no-echo");
const levelStatus = document.querySelector("#level-state");
const reading = document.querySelector("#distance-value");
const liquid = document.querySelector("#liquid");
const threshold = 15;

function renderReading() {
  const distance = distanceInput.valueAsNumber;
  distanceInput.disabled = noEcho.checked;
  distanceInput.setAttribute("aria-valuetext", `${distance} centímetros`);
  if (noEcho.checked) {
    reading.textContent = "Sin lectura";
    levelStatus.dataset.mode = "missing";
    levelStatus.textContent = "Sin eco · LED apagado";
    liquid.hidden = true;
    return;
  }

  const low = distance > threshold;
  reading.textContent = `${distance} cm`;
  levelStatus.dataset.mode = low ? "alert" : "normal";
  levelStatus.textContent = low ? "Nivel bajo · LED y buzzer activados" : "Nivel normal · LED apagado";
  liquid.hidden = false;
  liquid.style.height = `${100 - distance / 32 * 100}%`;
}

distanceInput.addEventListener("input", renderReading);
noEcho.addEventListener("change", renderReading);
renderReading();
