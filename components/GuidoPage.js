'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSite } from './SiteProvider';

function Slot({ file }) {
  return (
    <div className="img-slot">
      <span>public/assets/images/{file}</span>
    </div>
  );
}

const topics = [
  {
    id: 'cashflow',
    label: 'Cashflow',
    questions: [
      'Come va il mio cashflow rispetto all’anno scorso?',
      'Quanto ho incassato questo trimestre?',
      'Quali mesi hanno avuto più uscite?'
    ],
    file: 'guido-demo-cashflow.png'
  },
  {
    id: 'fornitori',
    label: 'Fornitori',
    questions: [
      'Ci sono fornitori che hanno aumentato i prezzi nell’ultimo anno?',
      'Quali fornitori pesano di più sulle uscite?',
      'Dove posso risparmiare?'
    ],
    file: 'guido-demo-fornitori.png'
  },
  {
    id: 'clienti',
    label: 'Clienti',
    questions: [
      'Quali clienti hanno fatture scadute?',
      'Quante fatture devo sollecitare?',
      'Chi sono i miei 5 clienti principali?'
    ],
    file: 'guido-demo-clienti.png'
  },
  {
    id: 'spese',
    label: 'Spese',
    questions: [
      'In quali categorie sto spendendo di più?',
      'Ci sono spese anomale questo mese?',
      'Preparami il report di fine mese'
    ],
    file: 'guido-demo-spese.png'
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    questions: [
      'Crea un grafico delle vendite per mese',
      'Salva questa analisi nelle mie dashboard',
      'Mostrami gli acquisti per centro di costo'
    ],
    file: 'guido-demo-dashboard.png'
  }
];

const processSteps = [
  {
    n: '01',
    title: 'Fai la domanda',
    desc: 'In linguaggio naturale, come la faresti a un collega.'
  },
  {
    n: '02',
    title: 'Guido Assistant ragiona',
    desc: 'Capisce cosa ti serve e quali dati guardare.'
  },
  {
    n: '03',
    title: 'Interroga i dati',
    desc: 'Fatture, movimenti, scadenze e categorie in Nerva.'
  },
  {
    n: '04',
    title: 'Restituisce la risposta',
    desc: 'Numeri, grafici, analisi e dashboard pronte da usare.'
  }
];

const comparisonRows = [
  {
    criterion: 'I TUOI DATI',
    guido: 'Già disponibili: fatture, movimenti, scadenze e categorie',
    generic: 'Devi esportarli e caricarli ogni volta'
  },
  {
    criterion: 'COMPETENZA',
    guido: 'Specializzata in tesoreria e gestione finanziaria italiana',
    generic: 'Generica: i concetti li spieghi tu'
  },
  {
    criterion: 'DOVE LAVORI',
    guido: 'Dentro Nerva, senza cambiare strumento',
    generic: 'Su un servizio esterno, tra copia e incolla'
  },
  {
    criterion: 'SICUREZZA',
    guido: 'Dati trattati in UE/SEE, secondo il GDPR, non usati per addestrare i modelli',
    generic: 'Carichi tu i dati su un servizio esterno'
  }
];

export default function GuidoPage() {
  const { lang } = useSite();
  const [activeTopic, setActiveTopic] = useState(topics[0].id);
  const current = topics.find((t) => t.id === activeTopic) || topics[0];

  return (
    <main className="prl-page">
      <section className="prl-hero">
        <div className="prl-hero-copy">
          <span className="prl-pill">Guido Assistant</span>
          <h1>Guido Assistant: agente AI per analisi dati e decisioni in tempo reale</h1>
          <p>{lang === 'en' ? 'Nerva introduces its AI Assistant: get answers on your company data and build charts in a few clicks. Turn your data into decisions.' : 'Nerva presenta il suo AI Assistant: ricevi risposte sui dati della tua azienda e crei grafici in pochi clic. Trasforma i tuoi dati in decisioni.'}</p>
          <div className="prl-hero-actions">
            <Link className="button primary" href="https://app.avren.it/login">Prova ora</Link>
            <a className="button prl-btn-outline" href="#come-funziona">Guarda come funziona</a>
          </div>
          <p className="prl-note">Guido Assistant è disponibile solo con un abbonamento attivo.</p>
        </div>
        <Slot file="guido-01-hero.png" />
      </section>

      <section className="prl-features">
        <p className="prl-eyebrow">TUTTE LE FUNZIONALITÀ</p>
        <h2>Cosa puoi fare con Guido Assistant</h2>
        <p className="prl-sub">È arrivata Guido Assistant, l&apos;agente AI di Nerva — Tutti i tuoi dati già integrati.</p>
        <Slot file="guido-02-funzionalita.png" />
      </section>

      <section className="prl-interactive" id="come-funziona">
        <p className="prl-eyebrow">COME FUNZIONA</p>
        <h2>Niente filtri e formule complicate. <span>Solo domande e risposte</span></h2>
        <p className="prl-sub">Non sai da dove partire? Scegli un argomento: Guido Assistant ti suggerisce le domande giuste.</p>

        <div className="prl-tabs" role="tablist">
          {topics.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={activeTopic === t.id}
              className={`prl-tab ${activeTopic === t.id ? 'is-active' : ''}`}
              onClick={() => setActiveTopic(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="prl-panel">
          <div className="prl-questions">
            <p className="prl-q-head">DOMANDE SUGGERITE · {current.label.toUpperCase()}</p>
            {current.questions.map((q) => (
              <div className="prl-q-card" key={q}>&ldquo;{q}&rdquo;</div>
            ))}
            <p className="prl-q-foot">…e qualsiasi altra domanda sui tuoi dati.</p>
          </div>
          <Slot file={current.file} />
        </div>
      </section>

      <section className="prl-steps">
        <div className="prl-steps-grid">
          {processSteps.map((s) => (
            <article className="prl-step" key={s.n}>
              <span className="prl-step-num">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="prl-vs">
        <p className="prl-eyebrow">GUIDO ASSISTANT VS AI GENERICA</p>
        <h2>Basta export di dati. Guido Assistant conosce già la tua azienda</h2>
        <p className="prl-sub">La differenza è il contesto: Guido Assistant è dentro Nerva, ha i tuoi dati e sa come funziona la piattaforma. Risposte più pertinenti, in meno tempo.</p>

        <div className="prl-table">
          <div className="prl-table-head">
            <span />
            <h3>Guido Assistant</h3>
            <h3>Agente AI generico</h3>
          </div>
          {comparisonRows.map((row) => (
            <div className="prl-table-row" key={row.criterion}>
              <span className="prl-crit">{row.criterion}</span>
              <div className="prl-cell prl-cell-perla">{row.perla}</div>
              <div className="prl-cell prl-cell-generic">{row.generic}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="p-faq">
        <p className="p-eyebrow">DOMANDE FREQUENTI</p>
        <h2>Hai delle domande?</h2>
        <details open>
          <summary>Cos&apos;è Guido Assistant?</summary>
          <p>Guido Assistant è l&apos;agente AI di Nerva, disponibile come add-on della piattaforma: interroga i dati della tua azienda e ti restituisce risposte e analisi a partire da semplici domande in linguaggio naturale. Per provarla e acquistarla serve un abbonamento a Nerva attivo.</p>
        </details>
        <details>
          <summary>Quanto costa Guido Assistant?</summary>
          <p>Guido Assistant è un modulo da 39 €/mese che include anche le dashboard di Analisi Dati. Puoi provarla gratis per 7 giorni, senza inserire un metodo di pagamento e senza addebito automatico alla scadenza.</p>
        </details>
        <details>
          <summary>A quali dati accede Guido Assistant?</summary>
          <p>Guido Assistant accede ai dati aziendali presenti sul tuo account Nerva, tra cui dati generali dell&apos;azienda, conti, movimenti, fatture e altre informazioni relative alla gestione finanziaria e operativa.</p>
        </details>
        <details>
          <summary>I miei dati sono al sicuro?</summary>
          <p>Sì: i dati sono trattati all&apos;interno dell&apos;Unione Europea / SEE, protetti secondo il GDPR e non vengono usati per addestrare i modelli di intelligenza artificiale.</p>
        </details>
        <details>
          <summary>Le risposte sono sempre corrette?</summary>
          <p>Le risposte sono generate automaticamente e possono contenere errori: verificale prima di prendere decisioni. Guido Assistant ti dà il dato, le decisioni restano tue.</p>
        </details>
        <details>
          <summary>Guido Assistant sostituisce il commercialista o il consulente?</summary>
          <p>No. Le risposte di Guido Assistant hanno finalità di supporto operativo e non sono consulenza contabile, fiscale, legale o finanziaria.</p>
        </details>
      </section>
    </main>
  );
}
