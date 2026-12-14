/* ARTICOLI DEL BLOG
   Per aggiungere un articolo copia un blocco { ... } qui sotto, cambia i campi e salva.
   - slug: nome breve senza spazi né accenti (serve per il link)
   - data: formato AAAA-MM-GG
   - contenuto: lista di blocchi con tipo "p" (paragrafo), "h2" (titolo) o "code" (codice)
   La home mostra in automatico gli ultimi 3 articoli per data. */
const POSTS = [
  {
    "slug": "saluto",
    "titolo": "Ciao a tutti",
    "data": "2026-12-14",
    "tag": [
      "Vita",
    ],
    "immagine": "assets/images/blog-post-1.webp",
    "riassunto": "Saluto per tutti cosi per farvi conoscere il mio sito e un pò della mia vita",
    "contenuto": [
      {
        "tipo": "h2",
        "testo": "Benvenuti"
      },
      {
        "tipo": "p",
        "testo": "Ciao, mi chiamo Leonardo Gherardini, siete sul mio sito personale dove racconto dei miei interessi e vita pubblica, su questo primo post vorrei parlarvi un po di me e cosa mi piace, buona lettura."
      },
      {
        "tipo": "h2",
        "testo": "L'informatica"
      },
      {
        "tipo": "p",
        "testo": "La mia prima passione di cui voglio parlarvi è l'informatica, che è un po l'argomento di cui parlo su tutto il mio sito. Questa passione l'ho trovata in prima superiore, un pomeriggio mi trovavo su YouTube e ho notato un tutorial su HTML e CSS e vedendolo ho voluto provare a progammare una piccola pagina, dopo aver fatto molti tentativi ero riuscito a combinare qualcosa di bello a tema Nirvana (una band grunge rock anni 90'). Poi ho cambiato scuola da un grafico a un ITIS informatico, trovando non poche difficoltà all'inizio però dopo un pò di mesi ci ho preso la mano e imparare altri linguaggi di programmazione e la logica per programmare, ogni tanto mi aiuto con l'AI per i lavori ripetitivi ma per il resto cerco sempre di fare tutto da solo e con la documentazione, leggete il prossimo paragrafo per conoscermi meglio."
      },
      {
        "tipo": "code",
        "testo": "print('Hello World!')"
      },
      {
        "tipo": "h2",
        "testo": "L'elettronica"
      },
      {
        "tipo": "p",
        "testo": "Ovviamente se ti piace l'informatica ti potrebbe piacere l'elettronica mi hanno sempre detto, e con la scoperta dell'elettronica ho cercato di inventare molti progetti, per ora sono solo idee e non dei progetti veri e propri, però magari un giorno diventerano qualcosa che si può toccare con mano. Non so molto sull'elettronica, la sto ancora studiando e la sto ancora cercando di capire prima di bruciare il mio primo circuito ma tutto sommato sto imparando."
      },
      {
        "tipo": "h2",
        "testo": "Altre cose su di me"
      },
      {
        "tipo": "p",
        "testo": "Oltre all'elettronica e informatica mi piace molto la musica e editing di video e foto, non sono molto bravo negli ultimi due però è una passione che ho da molto tempo e provo sempre di piu a migliorarmi per un giorno creare una mia azienda di developing e social. I miei gusti musicali non sono molto coerenti ascolto un pò di tutto, ogni cos che trovo. Arrivederci e spero vi sia piaciuto l'inizio del mio sito."
      },
    ]
  },
];
