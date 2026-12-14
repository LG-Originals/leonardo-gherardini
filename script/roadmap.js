// Roadmap: timeline verticale con filtro per traccia, contatori e animazioni allo scroll
(function () {
  const app = document.getElementById("roadmap-app");
  if (!app) return;

  const etichette = { fatto: "Fatto", corso: "In corso", prossimo: "Prossimo", futuro: "Più avanti" };
  const ridotto = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(t) {
    return String(t)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function contaSu(el, fine) {
    if (ridotto || fine === 0) { el.textContent = fine; return; }
    const durata = 900;
    const inizio = performance.now();
    function passo(ora) {
      const t = Math.min(1, (ora - inizio) / durata);
      el.textContent = Math.round(fine * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  function disegna() {
    const fatte = ROADMAP.filter((t) => t.stato === "fatto").length;
    const inCorso = ROADMAP.filter((t) => t.stato === "corso").length;
    const daFare = ROADMAP.length - fatte - inCorso;

    const chips = [`<button type="button" class="road-chip is-active" data-traccia="tutte">Tutte</button>`]
      .concat(
        Object.keys(TRACCE).map(
          (k) => `<button type="button" class="road-chip" data-traccia="${k}" style="--c:${TRACCE[k].colore}"><i></i>${esc(TRACCE[k].nome)}</button>`
        )
      )
      .join("");

    app.innerHTML = `
      <div class="road-hero">
        <h1>Roadmap</h1>
        <p>Dove sono arrivato, cosa sto facendo adesso e cosa vorrei fare dopo.</p>
        <div class="road-stats">
          <div class="road-stat s-fatto"><strong data-conta="${fatte}">0</strong><span>fatte</span></div>
          <div class="road-stat s-corso"><strong data-conta="${inCorso}">0</strong><span>in corso</span></div>
          <div class="road-stat s-daFare"><strong data-conta="${daFare}">0</strong><span>da fare</span></div>
        </div>
      </div>
      <div class="road-filters" role="group" aria-label="Filtra per traccia">${chips}</div>
      <ol class="timeline" id="timeline"></ol>
    `;

    app.querySelectorAll("[data-conta]").forEach((el) => contaSu(el, Number(el.dataset.conta)));

    app.querySelectorAll(".road-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        app.querySelectorAll(".road-chip").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        riempiTimeline(btn.dataset.traccia);
      });
    });

    riempiTimeline("tutte");
    window.addEventListener("resize", aggiornaLinea);
  }

  function riempiTimeline(traccia) {
    const lista = document.getElementById("timeline");
    const tappe = traccia === "tutte" ? ROADMAP : ROADMAP.filter((t) => t.traccia === traccia);

    lista.classList.toggle("js-reveal", "IntersectionObserver" in window && !ridotto);
    lista.innerHTML = tappe
      .map((t) => {
        const tr = TRACCE[t.traccia] || { nome: t.traccia, colore: "#9fb2a7" };
        return `
        <li class="tl-item stato-${t.stato}" style="--c:${tr.colore}">
          <span class="tl-node" aria-hidden="true"></span>
          <div class="tl-card">
            <div class="tl-meta"><span class="tl-track"><i></i>${esc(tr.nome)}</span><span class="tl-state">${etichette[t.stato]}</span></div>
            <h2>${esc(t.titolo)}</h2>
            <p>${esc(t.testo)}</p>
          </div>
        </li>`;
      })
      .join("");

    if (lista.classList.contains("js-reveal")) {
      const osserva = new IntersectionObserver(
        (voci) => {
          voci.forEach((v) => {
            if (v.isIntersecting) {
              v.target.classList.add("is-visible");
              osserva.unobserve(v.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      lista.querySelectorAll(".tl-item").forEach((el) => osserva.observe(el));
    }
    aggiornaLinea();
  }

  // la linea luminosa arriva fino all'ultima tappa fatta o in corso
  function aggiornaLinea() {
    const lista = document.getElementById("timeline");
    if (!lista) return;
    const raggiunte = lista.querySelectorAll(".tl-item.stato-fatto, .tl-item.stato-corso");
    const ultima = raggiunte[raggiunte.length - 1];
    lista.style.setProperty("--fill", ultima ? ultima.offsetTop + 16 + "px" : "0px");
  }

  try {
    if (typeof ROADMAP === "undefined" || typeof TRACCE === "undefined") throw new Error("data/roadmap.js non trovato");
    disegna();
  } catch (err) {
    console.error(err);
    app.innerHTML = "<p>Impossibile caricare la roadmap.</p>";
  }
})();
