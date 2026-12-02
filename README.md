# Nerva - sito vetrina

Sito marketing multilingua (EN / IT / PT) di Nerva, piattaforma fintech e AI per PMI e studi
commercialisti. Costruito con Next.js (App Router) e React, senza TypeScript.

## Stack

- **Next.js 16.4.6** - App Router, `cacheComponents: true`, `partialPrefetching: true`
- **React 19.3** - tutti i componenti di pagina sono Client Component
- **lucide-react** per le icone
- **JavaScript** puro (JSX), alias `@/*` configurato in `jsconfig.json`

## Comandi

```bash
npm install       # installa le dipendenze
npm run dev       # server di sviluppo su http://localhost:3000
npm run build     # build di produzione
npm start         # serve la build
```

## Struttura

```
app/
  layout.js       # <html lang>, provider lingua, Header, Footer
  page.js         # homepage (copy in HOME_COPY per en/it/pt)
  [slug]/page.js  # router: mappa lo slug al componente di pagina
  [slug]/ui.js    # componenti editoriali generici (EditorialPage, ResourceHub)
  globals.css     # tutti gli stili del sito
components/       # una pagina per file (TreasuryPage, InvoicingPage, …)
config/pages.js   # visibilità delle pagine
lib/locale.js     # costanti lingua condivise tra server e client
lib/data.js       # dati editoriali statici
public/assets/    # immagini e icone (placeholder con percorso visibile)
```

## Routing

Tutte le pagine sono servite da `app/[slug]/page.js`, che risolve `/{slug}/` sul componente
corrispondente e chiama `notFound()` per gli slug sconosciuti. La mappa `PATH_TO_KEY` associa
ogni percorso alla sua chiave di configurazione, così la visibilità può essere disattivata.

| Percorso | Componente |
| --- | --- |
| `/treasury/` | `TreasuryPage` |
| `/payments/` | `PaymentsPage` |
| `/accounts/` | `AccountsPage` |
| `/invoicing/` | `InvoicingPage` |
| `/cards/` | `CardsPage` |
| `/company-setup/` | `CompanySetupPage` |
| `/guido/` | `GuidoPage` |
| `/accountants/` | `AccountantsPage` |
| `/pricing/` | `PricingPage` |
| `/about-us/` | `AboutUsPage` |
| `/careers/` | `CareersPage` |
| `/blog/` | `BlogPage` |
| `/tools/` | `ToolsPage` |
| `/journey/` | `JourneyPage` |
| `/consulting/` | `ConsultingPage` |
| `/how-it-works/` | `HowItWorksPage` |
| `/open-positions/` | `OpenPositionsPage` |
| `/spontaneous-application/` | `SpontaneousApplicationPage` |

## Visibilità delle pagine

`config/pages.js` è l'unica fonte di verità per sapere quali pagine esistono in una build.
Il comportamento dipende da un solo flag, `NEXT_PUBLIC_SITE_MODE`:

| Modalità | Come si attiva | Cosa serve |
| --- | --- | --- |
| `restricted` (default) | nessuna variabile: è il fallback di `config/pages.js` | solo le chiavi a `true` in `PAGE_CONFIG`, cioè `/consulting/` e `/about-us/` |
| `full` | `NEXT_PUBLIC_SITE_MODE=full` | tutte le pagine del registry e la home completa su `/` |

Il flag è unica sorgente sia per il server (`app/page.js`, `app/[slug]/page.js`) sia per il
bundle client (voci in header e footer), quindi non va tenuto allineato a mano.

- **Sviluppo locale:** lo imposta il file versionato `.env.development`, caricato solo da
  `next dev`. Non serve toccare niente per avere tutte le pagine attive.
- **Produzione:** il workflow `.github/workflows/deploy.yml` non definisce la variabile, quindi
  la build su `main` usa sempre `restricted`. È il punto in cui fissare il comportamento.

`generateStaticParams` di `app/[slug]/page.js` deriva gli slug dal registry (`PAGE_SLUGS`),
quindi aggiungere una pagina significa aggiungere una sola voce a `config/pages.js` più il
componente corrispondente in `app/[slug]/page.js`: l'export statico resta allineato.

Un URL disattivato non viene proprio generato: l'export statico contiene solo le pagine
abilitate, quindi GitHub Pages risponde con il suo 404 invece di servire una pagina vuota.
Le voci con `nav: false` (journey, how-it-works, open-positions, spontaneous-application) sono
raggiungibili ma non compaiono in header e footer, e restano attive anche in `restricted`
perché sono linkate dalle pagine pubbliche.

### Tool in "Coming soon"

Le calcolatrici fiscali di `/tools/` non sono ancora online: la pagina le mostra solo se
`NEXT_PUBLIC_TOOLS_COMING_SOON=true`. Il flag vive in `config/tools.js` (`showComingSoonTools`)
e segue lo stesso schema di `NEXT_PUBLIC_SITE_MODE`: valore letto a livello di modulo, così è
identico nel render del server e nel bundle client.

| Valore | Effetto su `/tools/` |
| --- | --- |
| assente o diverso da `true` (default) | mostra solo le card disponibili (oggi il post su alpha-assay) |
| `true` | aggiunge le cinque card marcate "Coming soon" dopo la card disponibile, senza CTA attiva |

- **Sviluppo locale:** `.env.development` lo imposta a `true`, quindi in `next dev` le cinque
  card si vedono.
- **Produzione:** `deploy.yml` non definisce la variabile, quindi la build pubblicata nasconde
  le card "Coming soon" senza modifiche al codice. Va impostata nei secrets del workflow solo
  quando gli strumenti saranno effettivamente usabili.

## Lingue

Le lingue supportate sono `en` (default), `it` e `pt`, definite in `lib/locale.js`.

La lingua è **persistita in un cookie** (`nerva_lang`), non nel `localStorage`: `app/layout.js`
legge il cookie sul server con `cookies()` e passa `initialLang` a `SiteProvider`, così l'HTML
arriva già nella lingua corretta. `useSite()` espone `lang`, `changeLang`, `currentFlag` e `t`;
`changeLang` aggiorna lo stato, `document.documentElement.lang` e riscrive il cookie.

Poiché il layout legge i cookie a ogni richiesta, il layout dichiara `export const instant = false`
per disattivare la shell statica (requisito di Next 16 con `cacheComponents` abilitato).

Ogni pagina espone un oggetto `COPY` con le tre lingue e fa fallback su `en`:

```js
const COPY = { en: { … }, it: { … }, pt: { … } };
const d = COPY[lang] || COPY.en;
```

Quando si aggiunge una stringa, occorre tradurla in tutte e tre le voci: il fallback non
interpola le lingue, quindi un valore mancante o copiato resta visibile nella lingua sbagliata.

Anche `/tools/` segue lo schema: in `components/ToolsPage.js` i metadati che non cambiano con la
lingua (id, file immagine, tono, link GitHub) stanno in `FISCAL_TOOLS`/`X_POST`, mentre i testi
stanno in `COPY[lang]`. Le cinque calcolatrici sono allineate per indice, quindi una nuova voce va
aggiunta in entrambe le liste, in tutte e tre le lingue.

## Asset

Le immagini non ancora fornite sono renderizzate da `ImageSlot` come segnaposto con il percorso
atteso, ad esempio `public/assets/images/tesoreria-01-hero.png`. Sostituendo il file in
`public/assets/` il segnaposto lascia il posto all'immagine reale.

## Test manuali

```bash
npm run build                     # deve terminare senza SecurityFatalError
npm audit                         # nessuna vulnerabilità
npm start
curl -s localhost:3000/ | grep '<html'                              # lang="en"
curl -s -H 'Cookie: nerva_lang=it' localhost:3000/ | grep '<html'   # lang="it"
```

Il secondo `curl` verifica il punto chiave: il markup deve essere già in italiano, non solo
l'attributo `lang`.
