# Allenamento

App per segnare serie, ripetizioni, note e recuperi dei tuoi allenamenti, sul telefono.

- Ognuno ha **il suo programma** (giorni ed esercizi), modificabile dalla scheda **⚙︎ Programma**.
- Tutti i dati (programma e storico) restano **sul telefono di chi la usa**: chi apre lo stesso link non vede i tuoi allenamenti.
- Funziona su iPhone e su Android, anche senza connessione dopo la prima apertura.

## Pubblicarla su GitHub Pages (una volta sola)

1. Su github.com crea un nuovo repository, per esempio `allenamento`. Deve essere **Public**: con l'account gratuito GitHub Pages funziona solo sui repository pubblici. Il pubblico vede solo il codice, non i tuoi dati.
2. Nel repository: **Add file → Upload files** e trascina tutti i file di questa cartella:
   `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `README.md`.
   Poi premi **Commit changes**.
3. Vai su **Settings → Pages**. In "Build and deployment" scegli **Source: Deploy from a branch**, branch **main**, cartella **/ (root)**, e premi **Save**.
4. Dopo uno o due minuti l'app è online su:
   `https://TUO-NOME-UTENTE.github.io/allenamento/`

## Installarla sul telefono

Aprila sempre dall'icona: così i dati sono più al sicuro e l'app si apre a schermo intero.

- **iPhone (Safari):** apri il link → tasto Condividi → **Aggiungi alla schermata Home**.
- **Android / Xiaomi (Chrome):** apri il link → menu ⋮ → **Installa app** oppure **Aggiungi a schermata Home**.

## Primo avvio

- **Crea il mio programma:** parti da un giorno vuoto e aggiungi esercizi.
- **Usa il programma di esempio:** carica Lunedì e Martedì (gambe/schiena/core e petto/spalle/braccia), poi lo modifichi come vuoi.
- **Importa:** carica un programma o un backup da file.

## Durante l'allenamento

- I giorni (Lunedì, Giorno A…) sono solo schede: puoi farli quando vuoi.
- Tocca ✓ a fine serie per far partire il recupero. Negli esercizi a tempo (es. plank) c'è anche ▶, che conta la durata della serie, la segna fatta e avvia il recupero.
- A fine allenamento tocca **Concludi allenamento**: finisce nello storico con la data del giorno in cui l'hai fatto. Se te ne dimentichi si chiude da solo dopo 8 ore.
- Il volume del suono a fine timer si regola in **⚙︎ Programma → Impostazioni**.

## Condividere un programma con un amico

Scheda **Programma → Condividi programma**: manda il file su WhatsApp, Telegram o via mail. Chi lo riceve lo salva e lo carica con **Importa file**. Il file contiene solo gli esercizi, mai lo storico.

## Backup e storico

- **Scarica storico (.txt):** un file di testo semplice con tutti gli allenamenti, da leggere o archiviare.
- **Backup completo:** un file `.json` con programma e storico. Salvalo ogni tanto (per esempio su iCloud Drive o Google Drive). Se cambi telefono o cancelli i dati del browser, lo ricarichi con **Importa file** e ritrovi tutto.

> I dati stanno nella memoria del browser. Se cancelli i dati di Safari o Chrome, o disinstalli l'app dalla Home, si perdono: per questo serve il backup.

## Aggiornare l'app

Modifica `index.html` su GitHub (icona della matita → **Commit changes**). Dopo un paio di minuti la nuova versione arriva a **tutti** quelli che usano il link, alla prima apertura con internet. Programmi e storici di ognuno non vengono toccati.

Il programma di esempio è in cima allo script di `index.html` (`EXAMPLE_PLAN`). Cambiarlo modifica solo ciò che viene proposto a chi apre l'app per la prima volta, non i programmi già creati.
