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
[unit("k2-1", "Pronomi e dimostrativi", part(1, 0)), unit("k2-2", "Particelle di tema e oggetto", part(1, 1)), unit("k2-3", "Verbi al presente cortese", part(1, 2)), unit("k2-4", "Luoghi e domande", part(1, 3))],
[unit("k3-1", "Il passato", part(2, 0)), unit("k3-2", "Il futuro", part(2, 1)), unit("k3-3", "Parole del tempo", part(2, 2))],
[unit("k4-1", "Numeri nativi", part(3, 0)), unit("k4-2", "L'ora", part(3, 1)), unit("k4-3", "Giorni", part(3, 2))],
[unit("k5-1", "Al mercato", part(4, 0)), unit("k5-2", "Al ristorante", part(4, 1))],
[unit("k6-1", "Luoghi", part(5, 0)), unit("k6-2", "Direzioni", part(5, 1))],
[unit("k7-1", "Volere e potere", part(6, 0)), unit("k7-2", "Collegare le frasi", part(6, 1))]
];
