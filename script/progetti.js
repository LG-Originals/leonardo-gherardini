// Pagina progetti: lista con filtro per stato, oppure dettaglio (?progetto=slug)
(function () {
  const app = document.getElementById("progetti-app");
  if (!app) return;

  const classiStato = { "In corso": "stato-corso", "Completato": "stato-completato", "Idea": "stato-idea" };

  function esc(t) {
    return String(t)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function pillStato(stato) {
    return `<span class="project-status ${classiStato[stato] || ""}">${esc(stato)}</span>`;
  }

  function listaPuntata(voci, classe) {
    return `<ul class="${classe}">${voci.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>`;
  }

  function mostraDettaglio(progetto, tutti) {
    document.title = `${progetto.titolo} | Gherardini Leonardo`;

    const i = tutti.indexOf(progetto);
    const successivo = tutti[(i + 1) % tutti.length];

    const fatto = progetto.fatto && progetto.fatto.length
      ? `<h2>Cosa ho già fatto</h2>${listaPuntata(progetto.fatto, "check-list")}` : "";
    const prossimi = progetto.prossimi && progetto.prossimi.length
      ? `<h2>Prossimi passi</h2>${listaPuntata(progetto.prossimi, "todo-list")}` : "";

    app.innerHTML = `
      <article class="project-single">
        <a href="progetti.html" class="back-link">← Tutti i progetti</a>
        <div class="project-top">${pillStato(progetto.stato)}<span class="project-cat">${esc(progetto.categoria)}</span></div>
        <h1>${esc(progetto.titolo)}</h1>
        <p class="project-lead">${esc(progetto.riassunto)}</p>
        <div class="project-layout">
          <div class="project-main">
            ${progetto.descrizione.map((p) => `<p>${esc(p)}</p>`).join("")}
            ${fatto}
            ${prossimi}
          </div>
          <aside class="project-side">
            <h3>Tecnologie</h3>
            <ul class="tech-list">${progetto.tecnologie.map((t) => `<li class="tech-chip">${esc(t)}</li>`).join("")}</ul>
            <h3>Stato</h3>
            <p>${pillStato(progetto.stato)}</p>
          </aside>
        </div>
        <a class="next-project" href="progetti.html?progetto=${encodeURIComponent(successivo.slug)}">
          <span>Prossimo progetto</span>
          <strong>${esc(successivo.titolo)} →</strong>
        </a>
      </article>
    `;
  }

  function mostraLista(tutti, statoAttivo) {
    const conta = (s) => tutti.filter((p) => p.stato === s).length;
    const filtri = ["Tutti", "In corso", "Completato", "Idea"];

    const filtriHtml = filtri
      .map((f) => {
        const href = f === "Tutti" ? "progetti.html" : `progetti.html?stato=${encodeURIComponent(f)}`;
        return `<a href="${href}" class="status-filter${f === statoAttivo ? " is-active" : ""}">${esc(f)}</a>`;
      })
      .join("");

    const visibili = statoAttivo === "Tutti" ? tutti : tutti.filter((p) => p.stato === statoAttivo);

    const cardsHtml = visibili
      .map(
        (p) => `
      <a class="project-card" href="progetti.html?progetto=${encodeURIComponent(p.slug)}">
        <div class="project-top">${pillStato(p.stato)}<span class="project-cat">${esc(p.categoria)}</span></div>
        <h2>${esc(p.titolo)}</h2>
        <p>${esc(p.riassunto)}</p>
        <ul class="tech-list">${p.tecnologie.map((t) => `<li class="tech-chip">${esc(t)}</li>`).join("")}</ul>
        <span class="project-more">Leggi di più →</span>
      </a>`
      )
      .join("");

    app.innerHTML = `
      <div class="page-head">
        <h1>Progetti</h1>
        <p>${tutti.length} progetti: ${conta("In corso")} in corso, ${conta("Completato")} completati e ${conta("Idea")} idee che mi piacerebbe realizzare.</p>
      </div>
      <div class="status-filters">${filtriHtml}</div>
      <div class="project-grid">${cardsHtml || "<p>Nessun progetto con questo stato.</p>"}</div>
    `;
  }

  try {
    if (typeof PROGETTI === "undefined") throw new Error("data/progetti.js non trovato");
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("progetto");

    if (slug) {
      const progetto = PROGETTI.find((p) => p.slug === slug);
      if (progetto) {
        mostraDettaglio(progetto, PROGETTI);
      } else {
        app.innerHTML = `<p>Progetto non trovato.</p><a class="back-link" href="progetti.html">← Torna ai progetti</a>`;
      }
    } else {
      mostraLista(PROGETTI, params.get("stato") || "Tutti");
    }
  } catch (err) {
    console.error(err);
    app.innerHTML = "<p>Impossibile caricare i progetti.</p>";
  }
})();
