/* ARTICOLI DEL BLOG
   Per aggiungere un articolo copia un blocco { ... } qui sotto, cambia i campi e salva.
   - slug: nome breve senza spazi né accenti (serve per il link)
   - data: formato AAAA-MM-GG
   - contenuto: lista di blocchi con tipo "p" (paragrafo), "h2" (titolo) o "code" (codice)
   La home mostra in automatico gli ultimi 3 articoli per data. */
const POSTS = [
  {
    "slug": "layout-bento-css-grid",
    "titolo": "Creare una griglia asimmetrica con CSS Grid",
    "data": "2026-12-10",
    "tag": [
      "CSS",
      "Layout"
    ],
    "immagine": "assets/images/hero-background-unsplash.webp",
    "riassunto": "Come affiancare una card grande a due card impilate usando grid-row: span 2 e variabili CSS.",
    "contenuto": [
      {
        "tipo": "p",
        "testo": "Con CSS Grid puoi creare layout editoriali moderni senza calcolare altezze fisse a mano."
      },
      {
        "tipo": "h2",
        "testo": "Perché usare span 2"
      },
      {
        "tipo": "p",
        "testo": "La prima card occupa due righe nella prima colonna, le altre due si impilano nella seconda."
      },
      {
        "tipo": "code",
        "testo": ".card:first-child { grid-row: span 2; }"
      }
    ]
  }
];
