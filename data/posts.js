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
      "Racconti"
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
        "testo": "Oltre all'elettronica e informatica mi piace molto la musica e editing di video e foto, non sono molto bravo negli ultimi due però è una passione che ho da molto tempo e provo sempre di piu a migliorarmi per un giorno creare una mia azienda di developing e social. I miei gusti musicali non sono molto coerenti ascolto un pò di tutto, ogni cosa che trovo. Arrivederci e spero vi sia piaciuto l'inizio del mio sito."
      },
    ]
  },

  {
    "slug": "Python",
    "titolo": "La mia learning route di python",
    "data": "2026-12-16",
    "tag": [
      "Programmazione",
      "Python",
      "Racconti"
    ],
    "immagine": "assets/images/blog-post-2.webp",
    "riassunto": "Il mio percorso python",
    "contenuto": [
      {
        "tipo": "h2",
        "testo": "Come ho scoperto python"
      },
      {
        "tipo": "p",
        "testo": "Buongiorno o buona sera a tutti voi. Oggi voglio parlare della mia learning route di python cosi che possa raccontarvi della mia esperienza fino ad ora e che sia di ispirazione per qualcuno che ancora non ha cominciato ma vorrebbe, prima di perderci in chiacchere iniziamo."
      },
      {
        "tipo": "h2",
        "testo": "L'inizio di tutto"
      },
      {
        "tipo": "p",
        "testo": "Quando ho frequentato la secoda superiore per la prima volta (prima di essere bocciato), avevo un amico a cui piaceva molto programmare e lo faceva usando python a differenza mia che facevo solo web development. Parlando del piu e del meno un giorno abbiamo discusso su come creare un videogioco, avevamo l'idea di costruire un gioco 2d in stile HayDay ma non lo abbiamo mai costruito, ma io non conoscevo nessun modo per crearlo e lui mi ha spiegato che esiste python e che si possono creare tutte o quasi tutte le cose e gli ho chiesto se me lo potesse spiegare o almeno darmi delle fonti per impararlo e cosi ha fatto."
      },
      {
        "tipo": "h2",
        "testo": "L'inizio del mio studio"
      },
      {
        "tipo": "p",
        "testo": "Dopo aver avuto quella chiaccherata in cui gli ho chiesto come imparare python mi aveva dato il nome di uno youtuber chiamato BroCode, uno sviluppatore che crea contenuti tutorial sui linguaggi di programmazione. Devo dire mi sono trovato veramente bene a seguire quello youtuber, avevo visto gran parte del corso, ma dopo circa due settimane ho perso la motivazione di continuarlo perche vedevo che non mi stava portando molto avanti, sapevo come creare dei progetti ma non la logica dietro o come farli funzionare al meglio, cosi decisi di smettere con quel corso e concentrarmi di piu sui miei lavori indipendenti e come crescere nella mia piccola carriera che mi stavo costruendo."
      },
      {
        "tipo": "h2",
        "testo": "Mentre ho smesso il corso iniziale"
      },
      {
        "tipo": "p",
        "testo": "Quando per la prima volta ho smesso il corso come ho detto nel paragrafo precedente, mi ero concentrato di piu sulla mia crescita personale e facendo cosi ho avuto molti risparmi per comprarmi molte cose e soddisfare dei piccoli sfizi che avevo, però dopo aver avuto i risultati che cercavo dai miei lavoretti e un pò di soldi messi da parte ho deciso di rimettermi a imparare python un altra volta, segue nel prossimo paragrafo."
      },
      {
        "tipo": "h2",
        "testo": "La mia seconda volta imparando python"
      },
      {
        "tipo": "p",
        "testo": "Durante questa seconda volta ho scelto di cambiare approccio e usare un corso trovato su GitHub di nome '30 Days of python' di Asabeneh, che devo dire è stato un ottimo corso, ma ha degli argomenti molto complessi e andava troppo veloce per i miei gusti personali, non riuscivo ad andare molto avanti con quel corso per via della scuola e degli esercizi molto impegnativi che richiedeva quindi dopo poco piu di due settimane di frequentazione ho deciso di abbandonare anche questo, no tanto per la difficoltà ma più che altro per l'impegno troppo alto che richiedeva e anche perche dovevo tradurmi ogni articolo e impararlo in italiano e poi capire come funzionava in inglese, un altro motivo per cui ho smesso penso sia anche perche mi sentivo come se i miei compagni di classe mi prendessero in giro perche lo frequentavo dopo esser stato bocciato e si incuriosivano molto a me perche ero nuovo nella loro classe e spesso mi guardavano il pc mentre lo usavo in classe e non so perche ma mi sentivo preso in giro da loro perche stessi imparando un qualcosa di nuovo, so che non avrei dovuto sentirmi cosi perche probabilmente non è vero però lo pensavo spesso."
      },
      {
        "tipo": "h2",
        "testo": "Un altro inizio"
      },
      {
        "tipo": "p",
        "testo": "Dopo aver mollato il corso di Asabeneh ho deciso poco dopo (circa una settimana) di ricominciare con il corso che ho trovato su FreeCodeCamp, una piattaforma di learning sullo sviluppo web e python, avevo già precedenza con questa piattaforma perche ci ho imparato HTML, CSS e JS quindi più o meno sapevo come funzionava. Ho deciso di ricominciare da zero anche se molte cose le sapevo più che altro per la possibilità di avere un diploma di completamento da poter mettere più avanti nel mio CV insieme agli altri attestati che ho conseguito. Devo dire che con questa piattaforma mi trovo molto bene, solo che per i prossimmi linguaggi che programmo di imparare non ci sono qui sopra e dovrò trovare dei metodi alternativi, ma ho già visto la documentazione ufficiale per arduino e mi sembra un buon inizio per imparare ad usarlo e su YouTube ho gia visto un corso di C++ di FreeCodeCamp, quindi non è una guida scritta ma in video, me la farò andare bene e imparerò con quella, sono molto ambizioso e fiducioso per le mie future competenze in informatica."
      },
      {
        "tipo": "h2",
        "testo": "Saluti"
      },
      {
        "tipo": "p",
        "testo": "Grazie mille di aver dedicato il tuo tempo per leggere questo mio articolo e spero vivamente tu lo abbia apprezzato molto, anche se non scritto molto bene ma sto facendo del mio meglio per perfezionare il modo in cui scrivo. Buon continuo di giornata e visita di nuovo il sito per vedere aggiornamenti nel blog e altre pagine in futuro."
      },
    ]
  },
];
