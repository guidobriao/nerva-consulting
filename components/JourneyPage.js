'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Layers, LineChart, Cpu, Compass } from 'lucide-react';

function Slot({ file }) {
  return (
    <div className="img-slot">
      <span>public/assets/images/{file}</span>
    </div>
  );
}

const journeyStages = [
  {
    id: 'foundation',
    step: '01',
    tab: 'Piattaforma base',
    badge: 'A partire da €9/mese',
    title: 'Centralizza le operazioni in pochi minuti, non in mesi',
    desc: 'Parti dalla piattaforma Nerva per tesoreria, fatturazione e flussi di cassa a una frazione dei costi di un ERP tradizionale (€9/mese per micro-imprese sotto 1M€, €99/mese per PMI sopra 1M€). Collega i conti, automatizza la riconciliazione e crea subito un’unica fonte di verità.',
    deliverables: [
      'Tesoreria multibanca, fatturazione e scadenzario attivi fin da subito',
      'Zero complessità di avvio: operativo dal primo giorno senza carico tecnico interno',
      'Dati finanziari e operativi puliti e strutturati per decidere meglio'
    ],
    file: 'journey-01-foundation.png'
  },
  {
    id: 'diagnostic',
    step: '02',
    tab: 'Analisi dati',
    badge: 'Audit colli di bottiglia e margini',
    title: 'Lascia che i numeri reali mostrino dove intervenire',
    desc: 'Una volta avviata la base su Nerva, analizziamo flussi di cassa, struttura dei costi e funnel commerciali per individuare dove si blocca la liquidità, quali attività fanno perdere ore e dove cala la conversione.',
    deliverables: [
      'Diagnosi di cassa, costi e unit economics direttamente dai dati reali',
      'Verifica di processi manuali, strumenti scollegati e margini di automazione AI',
      'Roadmap prioritaria ordinata per impatto e ritorno sull’investimento'
    ],
    file: 'journey-02-diagnostic.png'
  },
  {
    id: 'execution',
    step: '03',
    tab: 'Esecuzione su misura',
    badge: 'Sviluppo AI, finanza e crescita',
    title: 'Realizza solo i sistemi e la strategia che servono davvero',
    desc: 'Quando il software standard arriva al limite, interveniamo sopra Nerva unendo sviluppo AI/software su misura, ottimizzazione finanziaria e attività commerciali in un unico team.',
    deliverables: [
      'Agenti AI su misura, web/app interne, integrazioni CRM/ERP e SEO tecnica',
      'Gestione liquidità, riduzione costi, budget e previsioni di free cash flow',
      'Attivazione commerciale, acquisizione, partnership B2B e pipeline CRM'
    ],
    file: 'journey-03-execution.png'
  },
  {
    id: 'governance',
    step: '04',
    tab: 'Scala continua',
    badge: 'Governance KPI ed espansione',
    title: 'Cresci su nuovi mercati, sedi e linee con controllo',
    desc: 'Man mano che l’azienda cresce su nuove sedi o mercati, il percorso evolve con te: allineamento periodico sui KPI, dashboard dedicate e miglioramenti tecnici e finanziari continui senza erodere i margini.',
    deliverables: [
      'Allineamento periodico su finanza, acquisizione, vendite e sviluppo',
      'Vista unificata dei KPI tra tesoreria Nerva, analytics, CRM e reporting',
      'Supporto all’espansione: nuovi mercati, geomarketing e allocazione risorse'
    ],
    file: 'journey-04-governance.png'
  }
];

const pillars = [
  {
    icon: Cpu,
    tag: 'Pillar 01',
    title: 'Digital Infrastructure, AI & Custom Software',
    desc: 'From high-converting web platforms and technical SEO to custom AI agents, voice/chat automation, CRM setups, and bespoke enterprise software engineered around your workflow.'
  },
  {
    icon: LineChart,
    tag: 'Pillar 02',
    title: 'Corporate Finance & Cash Flow Advisory',
    desc: 'Turn raw Nerva accounting and banking data into executive decisions: liquidity management, cost reduction, zero-based budgeting, and multi-scenario free cash flow forecasting.'
  },
  {
    icon: Compass,
    tag: 'Pillar 03',
    title: 'Market Strategy & Commercial Operations',
    desc: 'End-to-end revenue execution: customer & competitor intelligence, multi-channel lead generation, B2B partnerships, inbound CRM sales ops, and expansion/geomarketing analysis.'
  }
];

const comparisonRows = [
  {
    criterion: 'Costo d’ingresso e tempi',
    nerva: 'SaaS attivo da subito da €9–€99/mese; attivi lavori su misura solo quando serve',
    consulting: 'Retainer elevati prima ancora di avere uno strumento operativo',
    saas: 'Funzionalità rigide o migrazioni ERP lunghe e costose'
  },
  {
    criterion: 'Dati e contesto',
    nerva: 'Consulenza e sviluppi partono dai dati vivi già centralizzati su Nerva',
    consulting: 'Report statici basati su esportazioni manuali non aggiornate',
    saas: 'Mostra grafici grezzi senza accompagnarti nelle azioni successive'
  },
  {
    criterion: 'Personalizzazione',
    nerva: 'Moduli, agenti AI, integrazioni e flussi costruiti sul tuo collo di bottiglia',
    consulting: 'Sviluppi lenti da zero e onerosi da mantenere nel tempo',
    saas: 'Approccio standard che costringe il team ad adattarsi ai limiti del tool'
  },
  {
    criterion: 'Copertura operativa',
    nerva: 'Software, finanza e sviluppo commerciale coordinati da un unico referente',
    consulting: 'Fornitori separati tra sviluppo, consulenza finanziaria e marketing',
    saas: 'Solo licenza software, senza supporto operativo o strategico'
  }
];

export default function JourneyPage() {
  const [activeStage, setActiveStage] = useState(0);
  const current = journeyStages[activeStage];

  return (
    <main className="jny-page">
      <section className="jny-hero">
        <div className="jny-hero-copy">
          <span className="jny-pill">Il percorso Nerva</span>
          <h1>
            Parti dal software.{' '}
            <span className="txt-cobalt">Scala con l’esecuzione su misura.</span>
          </h1>
          <p>
            Il percorso Nerva ti dà subito una base operativa chiara per cassa, fatture e scadenze, e aggiunge sviluppo AI, finanza e strategia commerciale direttamente sui tuoi dati reali solo quando ti serve.
          </p>
          <div className="jny-hero-actions">
            <Link className="button primary" href="/how-it-works/">
              Prova ora <ArrowRight size={18} />
            </Link>
            <a className="button jny-btn-ghost" href="#roadmap">
              Scopri le 4 fasi
            </a>
          </div>
          <div className="jny-hero-metrics">
            <div>
              <strong>€9 / mese</strong>
              <span>Aziende neo costituite</span>
            </div>
            <div>
              <strong>€19–€99 / mese</strong>
              <span>Micro-imprese e PMI</span>
            </div>
            <div>
              <strong>3 ambiti</strong>
              <span>AI &amp; Tech · Finanza · Crescita</span>
            </div>
          </div>
        </div>
        <Slot file="journey-00-hero.png" />
      </section>

      <section className="jny-thesis">
        <div className="jny-thesis-head">
          <p className="jny-eyebrow">Our methodology</p>
          <h2>Why software comes before consulting</h2>
          <p>
            Buying a complex ERP before structuring your processes wastes capital. Hiring consultants before centralizing your numbers produces theory. By anchoring your business on Nerva first, every custom build, financial intervention, and growth campaign is driven by real operational data.
          </p>
        </div>

        <div className="jny-pillars-grid">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <article className="jny-pillar-card" key={p.tag}>
                <div className="jny-pillar-top">
                  <span className="jny-pillar-tag">{p.tag}</span>
                  <span className="jny-pillar-side-icon" aria-hidden="true"><Icon size={18} /></span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </article>
            );
          })}
        </div>

        <div className="jny-pillars-cta">
          <Link href="/consulting/" className="jny-text-link">
            Explore our full Consulting &amp; Custom Development capabilities <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="jny-roadmap" id="roadmap">
        <div className="jny-roadmap-head">
          <p className="jny-eyebrow">Progressione step by step</p>
          <h2>Come funziona il percorso Nerva</h2>
          <p>Avanza al tuo ritmo: puoi usare Nerva in autonomia oppure attivare supporto tecnico, finanziario o commerciale in qualsiasi fase.</p>
        </div>

        <div className="jny-tabs" role="tablist">
          {journeyStages.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={activeStage === idx}
              className={`jny-tab ${activeStage === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStage(idx)}
            >
              <span className="jny-tab-num">{idx + 1}</span><span>{s.tab}</span>
            </button>
          ))}
        </div>

                <div className="jny-step-carousel">
          <button
            type="button"
            className="jny-step-arrow jny-step-prev"
            aria-label="Fase precedente"
            onClick={() =>
              setActiveStage((prev) => (prev - 1 + journeyStages.length) % journeyStages.length)
            }
          >
            &lsaquo;
          </button>

<div className="jny-stage-panel">
          <div className="jny-stage-copy">
            <span className="jny-stage-badge">{current.badge}</span>
            <h3>{current.title}</h3>
            <p>{current.desc}</p>
            <ul className="jny-deliverables">
              {current.deliverables.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="jny-stage-actions">
              <Link className="button dark" href="https://app.avren.it/login">
                Prova ora
              </Link>
              <Link className="button jny-btn-outline" href="/pricing/">
                Vedi i piani
              </Link>
            </div>
          </div>
          <Slot file={current.file} />
        </div>

          <button
            type="button"
            className="jny-step-arrow jny-step-next"
            aria-label="Fase successiva"
            onClick={() =>
              setActiveStage((prev) => (prev + 1) % journeyStages.length)
            }
          >
            &rsaquo;
          </button>
        </div>

        <div className="jny-step-dots" role="group" aria-label="Stato avanzamento fasi">
          {journeyStages.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Vai alla fase ${s.step}: ${s.tab}`}
              aria-pressed={activeStage === idx}
              className={`jny-step-dot ${activeStage === idx ? "is-active" : ""}`}
              onClick={() => setActiveStage(idx)}
            />
          ))}
        </div>
      </section>

      <section className="jny-compare">
        <p className="jny-eyebrow">La differenza</p>
        <h2>Pensato per superare software rigidi e consulenze frammentate</h2>
        <p className="jny-compare-sub">
          Unisci la praticità di una piattaforma gestionale moderna al supporto operativo su tecnologia, finanza e sviluppo commerciale.
        </p>

        <div className="jny-table">
          <div className="jny-table-head">
            <span />
            <h3 className="is-nerva">Percorso Nerva</h3>
            <h3>Consulenza tradizionale</h3>
            <h3>Software / ERP standard</h3>
          </div>
          {comparisonRows.map((row) => (
            <div className="jny-table-row" key={row.criterion}>
              <span className="jny-crit">{row.criterion}</span>
              <div className="jny-cell is-nerva">{row.nerva}</div>
              <div className="jny-cell">{row.consulting}</div>
              <div className="jny-cell">{row.saas}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="p-faq">
        <p className="p-eyebrow">Domande frequenti</p>
        <h2>Domande sul percorso Nerva</h2>
        <details open>
          <summary>Devo attivare per forza la consulenza per usare Nerva?</summary>
          <p>
            No. Puoi usare Nerva anche solo come piattaforma software a partire da €9/mese. Sviluppo AI/software, consulenza finanziaria e supporto commerciale sono modulari e si attivano solo quando ti servono.
          </p>
        </details>
        <details>
          <summary>Come si integra la parte software con i moduli su misura?</summary>
          <p>
            La piattaforma mette subito in ordine tesoreria, fatturazione, scadenze e movimenti; quando vuoi intervenire su automazioni, flussi di cassa o crescita commerciale, il lavoro si appoggia direttamente ai dati già presenti.
          </p>
        </details>
        <details>
          <summary>Quali attività su misura si possono attivare?</summary>
          <p>
            Interventi mirati su infrastruttura digitale e AI (agenti AI, web/app, integrazioni, CRM e SEO tecnica), finanza aziendale (previsioni di cassa, liquidità, budget e controllo costi) e strategia commerciale (acquisizione, partnership B2B, funnel ed espansione).
          </p>
        </details>
        <details>
          <summary>Funziona anche per aziende con più conti, sedi o società?</summary>
          <p>
            Sì. Puoi monitorare più conti, sedi o realtà operative in modo centralizzato e scalare la configurazione man mano che l’attività cresce.
          </p>
        </details>
      </section>

      <section className="jny-final-cta">
        <h2>
          Libera tempo per la tua impresa{' '}
          <span className="txt-cobalt">grazie all’AI</span>
        </h2>
        <p>Richiedi una prova gratuita senza impegno.</p>
        <Link className="button dark" href="https://app.avren.it/login">
          Prova ora
        </Link>
      </section>
    </main>
  );
}
