/* Interessi: ogni capitolo ha titolo, tag, testo (lista di paragrafi)
   e, se serve, un link a un'altra pagina. */
const INTERESSI = {
  intro: "Qui metto le cose che mi piacciono, nell'ordine in cui mi vengono in mente. Alcune sono già dei progetti, altre per ora sono solo curiosità.",
  capitoli: [
    {
      id: "programmare",
      titolo: "Programmare",
      tag: ["Python", "Programmazione"],
      testo: [
        "Sto imparando Python con il corso 30 Days of Python e ogni tanto mi fermo a fare un programma con quello che so, invece di andare avanti con la teoria. Finora ho scritto due giochi da terminale e un piccolo RPG a turni. Sono cose semplici, ma sono mie e funzionano.",
        "Mi interessano anche l'intelligenza artificiale e la cybersecurity. Con Python vorrei arrivare a fare automazioni e strumenti per il PC, usando tutto in modo legale e sicuro."
      ],
      link: { testo: "Guarda i miei progetti python", href: "https://github.com/LG-Originals/python-foundamentals" }
    },
  ]
};
