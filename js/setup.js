const themeSelect = document.getElementById("themeSelect");
const projection = document.getElementById("startProjection");
const config = JSON.parse(localStorage.getItem("tombolaConfig") || "{}");

function cambiaTema() {
  document.getElementById("tema").href = "css/" + themeSelect.value;
}

function apriTabellone(proiezione) {
  localStorage.setItem("tombolaConfig", JSON.stringify({
    theme: themeSelect.value,
    projection: proiezione
  }));
  location.href = "tabellone.html";
}

themeSelect.value = config.theme || "natale.css";
themeSelect.onchange = cambiaTema;
cambiaTema();

document.getElementById("setupForm").onsubmit = function (e) {
  e.preventDefault();
  localStorage.removeItem("tombolaDrawnNumbers");
  localStorage.removeItem("tombolaRoom");
  apriTabellone(projection.checked);
};

document.getElementById("resumeBtn").onclick = () => apriTabellone(projection.checked);
