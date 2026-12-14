/* Progetti. Ogni progetto ha: slug, titolo, categoria, stato ("In corso", "Completato" o "Idea"),
   riassunto, descrizione (lista di paragrafi), tecnologie, fatto, prossimi.
   L'ordine qui è l'ordine in cui compaiono nella pagina. */
const PROGETTI = [
  {
    slug: "sito-personale",
    titolo: "Questo sito",
    categoria: "Web",
    stato: "In corso",
    riassunto: "Il mio sito personale: blog, progetti, roadmap e interessi.",
    descrizione: [
      "Volevo crearmi una community anche se ristretta per raccontare i miei progetti e interessi"
    ],
    tecnologie: ["HTML", "CSS", "JavaScript", "VS Code"],
    fatto: ["Home", "Blog", "Pagine di progetti, roadmap e interessi"],
    prossimi: ["Aggiungere il CV da scaricare"]
  },
  {
    slug: "e-reader",
    titolo: "E-ink reader",
    categoria: "elettronica",
    stato: "Idea",
    riassunto: "Il kindle costa troppo, sarebbe buono iniziare a costruirne uno personalizzato",
    descrizione: [
      "Vorrei creare un e-reader stile kindle con un ESP32, un display e-ink e tanta voglia di imparare.",
      "Vorrei stare nel budget di 80 euro massimo per crearlo, cosi che ha senso imparare a costruirlo tutto da me e poterlo usare."
    ],
    tecnologie: ["Arduino", "C++", "Librerie varie", "VS Code"],
    fatto: [],
    prossimi: ["Comprare i componenti"]
  },
];
