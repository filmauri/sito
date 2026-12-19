# filippomauri.it

Online su https://filmauri.github.io/sito/ finché il dominio non è comprato.

Il sito personale di Filippo Mauri: una pagina sola, statica e senza cookie.

## Com'è fatto

- `index.html`: tutto il contenuto. Ogni sezione è una "parete" con un oggetto attaccato (foto, foglio, biglietto, scontrino) e il testo rosso accanto.
- `assets/stile.css`: colori, misure e il carattere. I colori sono in cima al file, in `:root`.
- `assets/font/`: Courier Prime (licenza OFL, vedi `OFL.txt`). Per passare al carattere Olivetti basta mettere qui i nuovi file e cambiare le due regole `@font-face` e `--macchina`.
- `assets/fototessera.jpg`, `assets/muro.jpg`: la foto e la texture del muro.
- `curriculum/index.html`: il curriculum, sullo stesso muro.
- `404.html`: la pagina per gli indirizzi sbagliati.

## Da completare

- Indirizzo email: `contatti@filippomauri.it` è commentato in `index.html` e `curriculum/index.html`. Quando la casella esiste, togli il commento (cerca `Quando la casella esiste`).

## Dominio

Quando il dominio è comprato:

1. Aggiungi un file `CNAME` con dentro solo `filippomauri.it`.
2. Nel pannello DNS del registrar crea quattro record A per `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; quattro record AAAA: 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153; e un CNAME per `www` verso `filmauri.github.io`.
3. In `index.html`, `curriculum/index.html`, `robots.txt` e `sitemap.xml` sostituisci `https://filmauri.github.io/sito/` con `https://filippomauri.it/`; in `404.html` togli `/sito` dai tre percorsi.
4. In Settings → Pages scrivi `filippomauri.it` come dominio e, quando il certificato è pronto, attiva "Enforce HTTPS".

## Script

`assets/copia.js` aggiunge i tasti "copia" accanto a IBAN e causale. È facoltativo: senza, il sito funziona uguale. 

## QR

`supporta/` rimanda subito alla sezione Sostieni: il QR per l'incontro punta a `/supporta`.

## Cache

GitHub Pages fa tenere ai browser una copia dei file per circa 10 minuti. Quando cambia `stile.css` o `copia.js`, aggiorna il numero dopo `?v=` nei link di `index.html`, `curriculum/index.html` e `404.html`, così i browser scaricano la versione nuova.
