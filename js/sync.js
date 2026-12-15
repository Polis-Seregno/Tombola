// Sincronizzazione tra il tabellone e i telefoni dei giocatori.
// Si appoggia al servizio pubblico ntfy.sh: il tabellone pubblica i numeri
// usciti su un "canale" con nome casuale, i telefoni lo ascoltano.
const SERVER = "https://ntfy.sh/";

function nuovaStanza() {
  const b = new Uint8Array(9);
  crypto.getRandomValues(b);
  return "tombola-" + Array.from(b, x => x.toString(36).padStart(2, "0")).join("");
}

function pubblica(stanza, stato) {
  fetch(SERVER + stanza, { method: "POST", body: JSON.stringify(stato) }).catch(() => {});
}

// all'apertura arriva l'ultimo stato pubblicato, poi gli aggiornamenti in diretta
function ascolta(stanza, alMessaggio, alCollegamento) {
  const es = new EventSource(SERVER + stanza + "/sse?since=latest");
  es.onopen = () => alCollegamento(true);
  es.onerror = () => alCollegamento(false);
  es.onmessage = e => {
    try {
      const m = JSON.parse(e.data);
      if (m.event === "message") alMessaggio(JSON.parse(m.message));
    } catch (err) { /* messaggio non valido, lo ignoro */ }
  };
}
