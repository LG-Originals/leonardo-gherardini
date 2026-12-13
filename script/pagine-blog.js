/* Legge gli articoli da data/posts.js (variabile POSTS) e disegna:
   - la home: ultimi 3 articoli (#latest-cards-grid)
   - blog.html: lista con filtri per tag, oppure articolo singolo (#blog-app)
   I dati stanno in un file .js e non in un .json perché fetch() non funziona
   quando si apre il sito con doppio clic (file://). Così funziona ovunque. */

function escapeHtml(testo) {
  return String(testo)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formattaData(dataIso) {
  return new Date(dataIso).toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  });
}

function calcolaTempoLettura(contenuto = []) {
  const parole = contenuto
    .map((blocco) => blocco.testo || "")
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const minuti = Math.max(1, Math.ceil(parole / 200));
  return `${minuti} min di lettura`;
}

function caricaArticoli() {
  if (typeof POSTS === "undefined" || !Array.isArray(POSTS)) {
    throw new Error("data/posts.js non trovato o non valido");
  }
  return [...POSTS].sort((a, b) => new Date(b.data) - new Date(a.data));
}

/* --- 1. HOME: ULTIME 3 CARD NEL LAYOUT BENTO --- */
function renderHomeUltimiTre(articoli) {
  const grid = document.getElementById("latest-cards-grid");
  if (!grid) return;

  grid.innerHTML = articoli
    .slice(0, 3)
    .map((post) => {
      const tagPrincipale =
        Array.isArray(post.tag) && post.tag.length > 0 ? post.tag[0] : "Articolo";
      return `
      <a href="blog.html?articolo=${encodeURIComponent(post.slug)}" class="card" style="background-image: url('${escapeHtml(post.immagine)}')">
        <div class="card-content">
          <span class="card-tag">${escapeHtml(tagPrincipale)}</span>
          <h3 class="card-title">${escapeHtml(post.titolo)}</h3>
          <span class="card-date">${formattaData(post.data)}</span>
        </div>
      </a>
    `;
    })
    .join("");
}

/* --- 2. PAGINA BLOG: FILTRI TAG, LISTA E ARTICOLO COMPLETO --- */
function renderContenutoArticolo(blocchi = []) {
  return blocchi
    .map((blocco) => {
      const testo = escapeHtml(blocco.testo || "");
      if (blocco.tipo === "h2") return `<h2>${testo}</h2>`;
      if (blocco.tipo === "code") return `<pre><code>${testo}</code></pre>`;
      return `<p>${testo}</p>`;
    })
    .join("");
}

function renderPaginaBlog(articoli) {
  const app = document.getElementById("blog-app");
  if (!app) return;

  const params = new URLSearchParams(window.location.search);
  const slugAttivo = params.get("articolo");
  const tagAttivo = params.get("tag") || "Tutti";

  // Vista singolo articolo
  if (slugAttivo) {
    const post = articoli.find((item) => item.slug === slugAttivo);
    if (!post) {
      document.title = "Articolo non trovato | Gherardini Leonardo";
      app.innerHTML = `
        <p>Articolo non trovato.</p>
        <a class="back-link" href="blog.html">← Torna a tutti gli articoli</a>
      `;
      return;
    }

    document.title = `${post.titolo} | Gherardini Leonardo`;

    const tagsHtml = (post.tag || [])
      .map((t) => `<a href="blog.html?tag=${encodeURIComponent(t)}" class="card-tag">${escapeHtml(t)}</a>`)
      .join(" ");

    app.innerHTML = `
      <article class="post-single">
        <a href="blog.html" class="back-link">← Tutti gli articoli</a>
        <div class="post-meta">
          <span>${formattaData(post.data)}</span>
          <span>·</span>
          <span>${calcolaTempoLettura(post.contenuto)}</span>
        </div>
        <h1>${escapeHtml(post.titolo)}</h1>
        <div class="post-tags">${tagsHtml}</div>
        <img src="${escapeHtml(post.immagine)}" alt="${escapeHtml(post.titolo)}" class="post-cover">
        <div class="post-body">
          ${renderContenutoArticolo(post.contenuto)}
        </div>
      </article>
    `;
    return;
  }

  // Raccolta automatica di tutti i tag unici
  const tuttiITag = ["Tutti", ...new Set(articoli.flatMap((post) => post.tag || []))];

  const filtrati =
    tagAttivo === "Tutti"
      ? articoli
      : articoli.filter((post) => Array.isArray(post.tag) && post.tag.includes(tagAttivo));

  const bottoniTagHtml = tuttiITag
    .map((tag) => {
      const attivoClass = tag === tagAttivo ? "is-active" : "";
      const href = tag === "Tutti" ? "blog.html" : `blog.html?tag=${encodeURIComponent(tag)}`;
      return `<a href="${href}" class="tag-filter ${attivoClass}">${escapeHtml(tag)}</a>`;
    })
    .join("");

  const cardsHtml = filtrati
    .map((post) => {
      const tagsList = (post.tag || [])
        .map((t) => `<span class="card-tag">${escapeHtml(t)}</span>`)
        .join(" ");

      return `
      <a href="blog.html?articolo=${encodeURIComponent(post.slug)}" class="card" style="background-image: url('${escapeHtml(post.immagine)}')">
        <div class="card-content">
          <div class="card-tags-row">${tagsList}</div>
          <h2 class="card-title">${escapeHtml(post.titolo)}</h2>
          <p class="card-excerpt">${escapeHtml(post.riassunto || "")}</p>
          <span class="card-date">${formattaData(post.data)} · ${calcolaTempoLettura(post.contenuto)}</span>
        </div>
      </a>
    `;
    })
    .join("");

  app.innerHTML = `
    <div class="blog-header">
      <h1>Blog</h1>
      <div class="tag-filters">${bottoniTagHtml}</div>
    </div>
    <div class="blog-grid">${cardsHtml || "<p>Nessun articolo con questo tag.</p>"}</div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  try {
    const articoli = caricaArticoli();
    renderHomeUltimiTre(articoli);
    renderPaginaBlog(articoli);
  } catch (err) {
    console.error(err);
    const app = document.getElementById("blog-app");
    if (app) app.innerHTML = "<p>Impossibile caricare gli articoli.</p>";
  }
});
