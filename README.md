# Matrimonio Ludovica & Pepp

Sito web per il matrimonio di Ludovica & Pepp — 5 Giugno 2027.

## Deploy su GitHub Pages

### 1. Crea un repository GitHub

Vai su [github.com](https://github.com) e crea un nuovo repository pubblico.

### 2. Inizializza Git e push

```bash
cd C:\ludo_pepp
git init
git add .
git commit -m "Initial commit: wedding site"
git remote add origin https://github.com/TUA_USERNAME/TUA_REPO.git
git branch -M main
git push -u origin main
```

### 3. Attiva GitHub Pages

1. Vai nel repository su GitHub
2. Clicca su **Settings** → **Pages**
3. Under **Source**, seleziona **Deploy from a branch**
4. Scegli il branch **main** e la cartella **/ (root)**
5. Clicca **Save**

Il sito sarà disponibile a: `https://TUA_USERNAME.github.io/TUA_REPO/`

### 4. (Opzionale) Dominio personalizzato

1. Acquista un dominio (es. `ludovicaepepp.it`)
2. Nelle impostazioni GitHub Pages, inserisci il dominio nel campo **Custom domain**
3. Configura i record DNS del tuo registrar:
   - `A` record → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record → `TUA_USERNAME.github.io`

## Personalizzazione

### Modifica i placeholder

- **Foto**: sostituisci i link Unsplash nelle tag `<img>` con le vostre foto reali
- **Testi**: modifica i contenuti direttamente in `index.html`
- **Colori**: aggiorna le variabili CSS in `css/style.css` nella sezione `:root`
- **Date e orari**: controlla che il countdown in `js/main.js` sia corretto

### Struttura file

```
ludo_pepp/
├── index.html          ← Pagina unica (10 sezioni)
├── css/style.css       ← Design system completo
├── js/main.js          ← Countdown, animazioni, form
├── assets/images/      ← Cartella per immagini locali
└── README.md           ← Questo file
```

### Form RSVP

Il form attualmente logga i dati nella console del browser. Per raccogliere le risposte reali, integra uno di questi servizi:

- **Google Forms** — incastonato in un iframe
- **Formspree** — endpoint HTML gratuito
- **Netlify Forms** — se迁移 a Netlify
- **Airtable** — con webhook personalizzato

## Tecnologie

- HTML5 semantico
- CSS3 (variabili, clamp(), grid, flexbox)
- JavaScript vanilla (nessuna dipendenza)
- Google Fonts (Pinyon Script, Cormorant Garamond, DM Sans)
- Google Maps embed

## Licenza

Uso personale per il matrimonio di Ludovica & Pepp.
