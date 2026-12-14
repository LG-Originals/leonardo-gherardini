// Pagina interessi: racconto a capitoli con indice laterale
(function () {
  const app = document.getElementById("interessi-app");
  if (!app) return;

  function esc(t) {
    return String(t)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  try {
    if (typeof INTERESSI === "undefined") throw new Error("data/interessi.js non trovato");

    const capitoli = INTERESSI.capitoli;

    const indice = capitoli
      .map((c) => `<li><a href="#${esc(c.id)}" data-cap="${esc(c.id)}">${esc(c.titolo)}</a></li>`)
      .join("");

    const testo = capitoli
      .map((c, i) => {
        const numero = String(i + 1).padStart(2, "0");
        const link = c.link ? `<a class="chapter-link" href="${esc(c.link.href)}">${esc(c.link.testo)} →</a>` : "";
        return `
        <section class="chapter" id="${esc(c.id)}">
          <span class="chapter-num">${numero}</span>
          <h2>${esc(c.titolo)}</h2>
          <ul class="chapter-tags">${c.tag.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          ${c.testo.map((p) => `<p>${esc(p)}</p>`).join("")}
          ${link}
        </section>`;
      })
      .join("");

    app.innerHTML = `
      <div class="page-head">
        <h1>Interessi</h1>
        <p>${esc(INTERESSI.intro)}</p>
      </div>
      <div class="story-layout">
        <nav class="story-index" aria-label="Capitoli"><ul>${indice}</ul></nav>
        <div class="story">${testo}</div>
      </div>
    `;

    // evidenzia nell'indice il capitolo che si sta leggendo
    if ("IntersectionObserver" in window) {
      const link = {};
      app.querySelectorAll("[data-cap]").forEach((a) => (link[a.dataset.cap] = a));
      const osserva = new IntersectionObserver(
        (voci) => {
          voci.forEach((v) => {
            if (v.isIntersecting) {
              Object.values(link).forEach((a) => a.classList.remove("is-current"));
              if (link[v.target.id]) link[v.target.id].classList.add("is-current");
            }
          });
        },
        { rootMargin: "-20% 0px -65% 0px" }
      );
      app.querySelectorAll(".chapter").forEach((s) => osserva.observe(s));
    }
  } catch (err) {
    console.error(err);
    app.innerHTML = "<p>Impossibile caricare la pagina.</p>";
  }
})();
