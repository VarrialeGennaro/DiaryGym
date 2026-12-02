# Diario d'Allenamento

Applicazione web per registrare gli allenamenti e visualizzare lo storico a schermo in un layout a due colonne.

## Stack utilizzato

- **HTML5**: struttura della pagina, form di inserimento e contenitore dello storico.
- **CSS3**: layout flessibile a due colonne.
- **JavaScript**: gestione del DOM, evento `submit`, lettura dei campi, creazione e rimozione delle schede e aggiornamento dinamico della lista.
- **Node.js**: esecuzione del server locale (`server.js`) e gestione pacchetti (`package.json`).
- **Git**: controllo di versione del progetto (con `.gitignore` per escludere `node_modules` e `.env`).

## Avvio in locale

1. Installa le dipendenze (se presenti): `npm install`
2. Configura le variabili d'ambiente in `.env` se richiesto dal server.
3. Avvia il server: `node server.js` (oppure lo script definito in `package.json`).
4. Apri l'applicazione nel browser all'indirizzo `http://localhost:3000`.

## Stato del progetto

- [x] Struttura HTML e stile CSS (form e lista affiancati)
- [x] Base server (`server.js`), configurazione (`package.json`, `.env`, `.gitignore`) e avvio Git
- [x] Logica completa in `main.js` (lettura `.value`, creazione schede, reset del form)
- [x] Tasto elimina scheda su ogni allenamento salvato
- [x] Configurazione deploy su Vercel (`vercel.json`)
- [ ] Collegamento dati e persistenza su database
