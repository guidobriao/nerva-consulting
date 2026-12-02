# Nerva — sito vetrina

Sito marketing multilingua (EN / IT / PT) di Nerva, piattaforma fintech e AI per PMI e studi
commercialisti. Costruito con Next.js (App Router) e React, senza TypeScript.

## Stack

- **Next.js 16.4.6** — App Router, `cacheComponents: true`, `partialPrefetching: true`
- **React 19.3** — tutti i componenti di pagina sono Client Component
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

`config/pages.js` espone `PAGE_CONFIG` (default versionato su Git) e `isPageEnabled(key)`.
Ogni chiave può essere sovrascritta da una variabile d'ambiente `NEXT_PUBLIC_PAGE_*`; i valori
`FALSE`/`false` disattivano la pagina, `TRUE`/`true` la forzano attiva. Una pagina disattivata
sparisce da header e footer e restituisce 404 sull'URL diretto.

| Chiave | Variabile |
| --- | --- |
| `treasury` | `NEXT_PUBLIC_PAGE_TESORERIA` |
| `payments` | `NEXT_PUBLIC_PAGE_PAGAMENTI` |
| `accounts` | `NEXT_PUBLIC_PAGE_CONTI` |
| `invoicing` | `NEXT_PUBLIC_PAGE_FATTURAZIONE` |
| `cards` | `NEXT_PUBLIC_PAGE_CARTE` |
| `company-setup` | `NEXT_PUBLIC_PAGE_APERTURA_AZIENDA` |
| `guido` | `NEXT_PUBLIC_PAGE_AGENTE_AI` |
| `accountants` | `NEXT_PUBLIC_PAGE_COMMERCIALISTI` |
| `consulting` | `NEXT_PUBLIC_PAGE_CONSULTING` |
| `pricing` | `NEXT_PUBLIC_PAGE_PREZZI` |
| `about-us` | `NEXT_PUBLIC_PAGE_CHI_SIAMO` |
| `careers` | `NEXT_PUBLIC_PAGE_LAVORA_CON_NOI` |
| `blog` | `NEXT_PUBLIC_PAGE_BLOG` |
| `tools` | `NEXT_PUBLIC_PAGE_RISORSE` |
| `journey` | `NEXT_PUBLIC_PAGE_JOURNEY` |
| `how-it-works` | `NEXT_PUBLIC_PAGE_HOW_IT_WORKS` |
| `open-positions` | `NEXT_PUBLIC_PAGE_OPEN_POSITIONS` |
| `spontaneous-application` | `NEXT_PUBLIC_PAGE_SPONTANEOUS_APPLICATION` |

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
