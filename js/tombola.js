const config = JSON.parse(localStorage.getItem("tombolaConfig") || "{}");
let usciti = JSON.parse(localStorage.getItem("tombolaDrawnNumbers") || "[]");

const tabellone = document.getElementById("numberBoard");
const drawBtn = document.getElementById("drawBtn");
const undoBtn = document.getElementById("undoBtn");
const projectionBtn = document.getElementById("projectionBtn");
const caselle = [];

// ogni partita ha il suo codice, creato la prima volta e azzerato da "Nuova partita"
let stanza = localStorage.getItem("tombolaRoom");
if (!stanza) {
  stanza = nuovaStanza();
  localStorage.setItem("tombolaRoom", stanza);
}

const qr = qrcode(0, "M");
qr.addData(new URL("giocatore.html", location.href).href + "#" + stanza);
qr.make();
//document.getElementById("qrCode").innerHTML = qr.createSvgTag({ cellSize: 1, margin: 0, scalable: true });

document.getElementById("tema").href = "css/" + (config.theme || "natale.css");

for (let n = 1; n <= 90; n++) {
  const casella = document.createElement("div");
  casella.textContent = n;
  tabellone.appendChild(casella);
  caselle[n] = casella;
}

function aggiorna() {
  const ultimo = usciti[usciti.length - 1];

  for (let n = 1; n <= 90; n++) {
    caselle[n].classList.toggle("uscito", usciti.includes(n));
    caselle[n].classList.toggle("appena-uscito", n === ultimo);
  }

  document.getElementById("currentNumber").textContent = ultimo || "-";
  document.getElementById("drawnCount").textContent = usciti.length;
  document.getElementById("remainingCount").textContent = 90 - usciti.length;
  document.getElementById("historyList").textContent = [...usciti].reverse().join("  ");

  drawBtn.disabled = usciti.length === 90;
  undoBtn.disabled = usciti.length === 0;

  localStorage.setItem("tombolaDrawnNumbers", JSON.stringify(usciti));
  pubblica(stanza, { theme: config.theme || "natale.css", drawn: usciti });
}

function estrai() {
  if (usciti.length === 90) return;

  let n;
  do {
    n = Math.floor(Math.random() * 90) + 1;
  } while (usciti.includes(n));

  usciti.push(n);
  aggiorna();
}

function proiezione(attiva) {
  document.body.classList.toggle("proiezione", attiva);
  projectionBtn.blur();
  projectionBtn.textContent = attiva ? "Esci" : "Proiezione";
}

drawBtn.onclick = estrai;

undoBtn.onclick = () => {
  usciti.pop();
  aggiorna();
};

document.getElementById("resetBtn").onclick = () => {
  if (usciti.length && !confirm("Cancellare i numeri usciti e ricominciare?")) return;
  usciti = [];
  aggiorna();
};

projectionBtn.onclick = () => {
  const attiva = !document.body.classList.contains("proiezione");
  proiezione(attiva);
  // lo schermo intero può essere rifiutato dal browser, pazienza
  if (attiva) document.documentElement.requestFullscreen?.().catch(() => {});
  else if (document.fullscreenElement) document.exitFullscreen();
};

document.addEventListener("keydown", e => {
  if ((e.code === "Space" || e.code === "Enter") && !e.target.closest("button, select, input")) {
    e.preventDefault();
    estrai();
  }
  if (e.key === "Escape") proiezione(false);
});

// uscendo dallo schermo intero con ESC si torna alla vista normale
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) proiezione(false);
});

if (config.projection) proiezione(true);
aggiorna();
