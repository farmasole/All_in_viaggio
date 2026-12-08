# Allenamenti in viaggio

App web installabile (PWA) per iPhone e Android. Le immagini sono incorporate nell'app; dopo la prima apertura online, la scheda è disponibile anche offline. I giri salvati restano nella memoria locale del dispositivo e del browser.

## Pubblicazione su GitHub Pages

1. Crea un repository GitHub, ad esempio `allenamenti-in-viaggio`.
2. Carica **tutti i file e la cartella `icons`** di questa cartella nella radice del repository, mantenendo la struttura.
3. Nel repository apri **Settings → Pages**.
4. In **Build and deployment**, seleziona **Deploy from a branch**, scegli `main` e `/ (root)`, quindi salva.
5. Attendi che GitHub mostri l'indirizzo del sito nella stessa pagina Pages.

GitHub Pages pubblica il sito su HTTPS, necessario per installare l'app e usare la cache offline. Il manifest e il service worker usano percorsi relativi, quindi funzionano anche quando l'indirizzo include il nome del repository.

## Installazione sul telefono

- **iPhone/iPad:** apri il sito in Safari, tocca Condividi e scegli **Aggiungi alla schermata Home**.
- **Android:** apri il sito in Chrome e scegli **Installa app** o **Aggiungi a schermata Home** dal menu.

Apri il sito una prima volta mentre sei online per scaricare tutti i file necessari. Per aggiornare la versione pubblicata, aumenta il numero di versione in `sw.js` (per esempio `v1` → `v2`) prima di caricare i nuovi file.
