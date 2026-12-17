/* Roadmap. stato: "fatto", "corso", "prossimo" oppure "futuro".
   traccia: una delle chiavi dentro TRACCE. L'ordine è quello della timeline. */
const TRACCE = {
  python: { nome: "Python", colore: "#3cbf7f" },
  web: { nome: "Sito web", colore: "#6fb7d9" },
  elettronica: { nome: "Elettronica", colore: "#e0b341" },
  altro: { nome: "Altro", colore: "#a9a4d6" }
};

const ROADMAP = [
  { traccia: "python", stato: "fatto", titolo: "Le basi di Python", testo: "Variabili, tipi di dato, stringhe, liste, condizioni e cicli." },
  { traccia: "python", stato: "fatto", titolo: "Primi giochi da terminale", testo: "Sasso carta forbici e indovina il numero, scritti da me." },
  { traccia: "python", stato: "fatto", titolo: "Mini RPG a turni", testo: "Il primo programma un po' più grande: funzioni, dizionari, danni casuali e pozioni." },
  { traccia: "web", stato: "fatto", titolo: "Sito web personale", testo: "La struttura, il tema scuro e verde, la home e il blog funzionanti." },
  { traccia: "python", stato: "fatto", titolo: "Ricomincio", testo: "Ricomincio la mia learning route su freecode camp." },
  { traccia: "python", stato: "fatto", titolo: "Funzioni python", testo: "Imparando le funzioni in python." },
  { traccia: "python", stato: "fatto", titolo: "Prima parte corso", testo: "Ho finito la prima sezione del corso di python su FreeCodeCamp e mi sento di sapere abbastanza." },
];
