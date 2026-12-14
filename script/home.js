// Home: elenco dei progetti in corso (letti da data/progetti.js)
(function () {
  const lista = document.getElementById("working-list");
  if (!lista || typeof PROGETTI === "undefined") return;

  function esc(t) {
    return String(t)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  lista.innerHTML = PROGETTI.filter((p) => p.stato === "In corso")
    .slice(0, 3)
    .map(
      (p) => `
      <li>
        <a class="work-item" href="progetti.html?progetto=${encodeURIComponent(p.slug)}">
          <span class="work-dot" aria-hidden="true"></span>
          <span class="work-text"><strong>${esc(p.titolo)}</strong><span>${esc(p.riassunto)}</span></span>
          <span class="work-arrow" aria-hidden="true">→</span>
        </a>
      </li>`
    )
    .join("");
})();
