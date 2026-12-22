# filippomauri.it

Online su https://filmauri.github.io/sito/ finché il dominio non è comprato.

Il sito personale di Filippo Mauri: una pagina sola, statica e senza cookie.

## Com'è fatto

- `index.html`: tutto il contenuto, in una pagina: apertura con la foto, Il romanzo, pendolare, Curriculum, Sostieni.
- `assets/stile.css`: colori, caratteri e misure. I colori sono in cima al file, in `:root`; le regole per il telefono sono in fondo.
- `assets/font/`: Archivo (nome, menu, titoli), EB Garamond (testi), Courier Prime (riquadri rossi, IBAN, causale). Licenza OFL, vedi i file `OFL-*.txt`.
- `assets/ritratto*`: la foto in bianco e nero, in più misure.
- `curriculum/` e `supporta/`: rimandi alle sezioni della pagina.
- `404.html`: la pagina per gli indirizzi sbagliati.

## Aggiungere un numero di pendolare

In `index.html`, nella sezione `pendolare`, copia una riga `<div class="riga">`, mettila in cima e cambia link, titolo e data. Poi togli l'ultima, così restano cinque.

## Da completare

- Data del seminario con Paolo Cotta-Ramusino, nel curriculum.
- Indirizzo email: `contatti@filippomauri.it` è commentato in `index.html`. Quando la casella esiste, togli il commento (cerca `Quando la casella esiste`).

## Dominio

Quando il dominio è comprato:

1. Aggiungi un file `CNAME` con dentro solo `filippomauri.it`.
2. Nel pannello DNS del registrar crea quattro record A per `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; quattro record AAAA: 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153; e un CNAME per `www` verso `filmauri.github.io`.
3. In `index.html`, `curriculum/index.html`, `supporta/index.html`, `robots.txt` e `sitemap.xml` sostituisci `https://filmauri.github.io/sito/` con `https://filippomauri.it/`; in `404.html` togli `/sito` dai tre percorsi.
4. In Settings → Pages scrivi `filippomauri.it` come dominio e, quando il certificato è pronto, attiva "Enforce HTTPS".

## Script

`assets/copia.js` aggiunge i tasti "copia" accanto a IBAN e causale. È facoltativo: senza, il sito funziona uguale. 

## QR

`supporta/` rimanda subito alla sezione Sostieni: il QR per l'incontro punta a `/supporta`.

## Link a pendolare

I link alla home di Substack finiscono con `?no_cover=true`: senza, chi non è iscritto vede prima la pagina di iscrizione.

## Cache

GitHub Pages fa tenere ai browser una copia dei file per circa 10 minuti. Quando cambia `stile.css` o `copia.js`, aggiorna il numero dopo `?v=` nei link di `index.html` e `404.html`, così i browser scaricano la versione nuova.
