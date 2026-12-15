const stanza = location.hash.slice(1);
const tabellone = document.getElementById("numberBoard");
const stato = document.getElementById("stato");
const caselle = [];

for (let n = 1; n <= 90; n++) {
  const casella = document.createElement("div");
  casella.textContent = n;
  tabellone.appendChild(casella);
  caselle[n] = casella;
}

function mostra(usciti) {
  const ultimo = usciti[usciti.length - 1];

  for (let n = 1; n <= 90; n++) {
    caselle[n].classList.toggle("uscito", usciti.includes(n));
    caselle[n].classList.toggle("appena-uscito", n === ultimo);
  }

  document.getElementById("currentNumber").textContent = ultimo || "-";
  document.getElementById("drawnCount").textContent = usciti.length;
  document.getElementById("remainingCount").textContent = 90 - usciti.length;
  document.getElementById("historyList").textContent = [...usciti].reverse().join("  ");
}

function ricevi(dati) {
  // il canale è pubblico: accetto solo dati nel formato atteso
  if (/^[\w-]+\.css$/.test(dati.theme)) {
    document.getElementById("tema").href = "css/" + dati.theme;
  }
  if (Array.isArray(dati.drawn)) {
    mostra(dati.drawn.filter(n => Number.isInteger(n) && n >= 1 && n <= 90));
  }
}

if (/^tombola-[a-z0-9]+$/.test(stanza)) {
  ascolta(stanza, ricevi, ok => {
    stato.textContent = ok ? "In diretta" : "Riconnessione...";
  });
} else {
  stato.textContent = "Codice non valido";
}
