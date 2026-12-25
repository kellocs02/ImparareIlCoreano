# 한국어 · Impara il coreano

Web app in italiano per imparare il coreano, installabile sul telefono e usabile offline. Nasce dall’app [ImparareIlGreco](https://github.com/kellocs02/ImparareIlGreco/tree/nuova-versione).

## Cosa contiene

- **Hangul:** lettere base, consonanti doppie e alcune vocali composte.
- **7 livelli:** dalle prime sillabe a desideri, capacità e connettivi.
- **Vocaboli per tema** e **7 letture graduate**.
- **Verbi:** 16 verbi con presente, passato, futuro, negativo e quiz.
- **Particelle:** esercizi di completamento con spiegazione.
- **Ripasso, quiz e progressi**, con backup.

## Avvio in locale

Dalla cartella del progetto:

```bash
python3 -m http.server 8000
```

Poi apri `http://localhost:8000`.

## Pubblicazione con GitHub Pages

1. Carica i file in un repository, con `index.html` nella cartella principale.
2. **Settings → Pages → Deploy from a branch**, cartella `/ (root)`.
3. Apri l’indirizzo `https://<utente>.github.io/<repository>/`.

## Installazione sul telefono

- **Android (Chrome):** tocca «Installa l’app sul telefono» in fondo alla Home.
- **iPhone (Safari):** Condividi → Aggiungi alla schermata Home.

## File principali

| File | Contenuto |
|---|---|
| `data.js` | Alfabeto, vocaboli, letture |
| `lessons.js` | Lezioni dei 7 livelli |
| `units.js` | Unità del percorso |
| `grammatica.js` | Verbi e particelle |
| `layout.js` | Home |
| `installa.js` | Tasto di installazione |
| `style.css`, `korea.css` | Stile di base e tema coreano |
| `sw.js`, `manifest.webmanifest` | Uso offline e installazione |

## Audio registrati

```bash
pip install -U edge-tts
python genera_audio.py
```

Se cambi i contenuti, prima esegui `node genera_lista.js`.

## Modifiche

Nelle lezioni ogni riga è `[coreano, pronuncia, italiano]`. Dopo aver modificato un file, aumenta il numero di versione della cache in `sw.js`, così il telefono scarica l’aggiornamento.

## Note

- La pronuncia usa la voce coreana del dispositivo, se disponibile.
- I progressi restano nel browser: fai un backup ogni tanto.
- I contenuti in coreano vanno ancora ricontrollati.

## Da fare

- Esercizio di composizione delle sillabe
- Tastiera coreana a schermo
- Punteggi di verbi e particelle nei Progressi
