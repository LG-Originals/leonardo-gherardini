
function renderUltimiTre() {
  const gridContainer = document.getElementById("latest-cards-grid");
  if (!gridContainer) return;

  // 1. Ordina dal più recente al più vecchio in base alla data
  const ordinati = [...contenuti].sort((a, b) => new Date(b.data) - new Date(a.data));

  // 2. Prende in automatico solo gli ultimi 3
  const ultimiTre = ordinati.slice(0, 3);

  // 3. Genera l'HTML delle 3 card
  gridContainer.innerHTML = ultimiTre.map(item => {
    const dataFormattata = new Date(item.data).toLocaleDateString("it-IT", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    return `
      <a href="${item.link}" class="card" style="background-image: url('${item.immagine}')">
        <div class="card-content">
          <span class="card-tag">${item.categoria}</span>
          <h3 class="card-title">${item.titolo}</h3>
          <span class="card-date">${dataFormattata}</span>
        </div>
      </a>
    `;
  }).join("");
}

document.addEventListener("DOMContentLoaded", renderUltimiTre);