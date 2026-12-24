// Unità del percorso: ogni livello (stesso ordine di LEVELS) è diviso in unità da studiare e testare.
// Una unità è fatta di una o più "parti" di sezioni di lessons.js. Per cambiare i raggruppamenti basta
// modificare questa tabella: lessons.js non si tocca.
//   part(a, b)            -> tutta la sezione b del livello a (a e b contano da 0)
//   part(a, b, da, fino)  -> solo le righe da..fino (come slice) di quella sezione
//   unit(id, titolo, ...parti)
// Gli id delle unità sono la chiave dei progressi salvati: una volta scelto non cambiarlo.
const part = (a, b, from, to) => ({ a, b, from, to });
const unit = (id, t, ...parts) => ({ id, t, parts });

const UNITS = [
[unit("k1-1", "Le prime sillabe", part(0, 0)), unit("k1-2", "Parole facili", part(0, 1)), unit("k1-3", "Sillabe con consonante finale", part(0, 2)), unit("k1-4", "Frasi di cortesia", part(0, 3))],
[unit("k2-1", "Pronomi e dimostrativi", part(1, 0)), unit("k2-2", "Particelle di tema e oggetto", part(1, 1)), unit("k2-3", "Verbi al presente cortese", part(1, 2)), unit("k2-4", "Luoghi e domande", part(1, 3))]
];
