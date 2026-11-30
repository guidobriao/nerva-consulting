'use client';

import { useState } from 'react';
import Link from 'next/link';

function Slot({ file }) {
  return (
    <div className="img-slot">
      <span>public/assets/images/{file}</span>
    </div>
  );
}

const onboardingSteps = [
  {
    n: '1',
    tab: 'Richiedi',
    title: 'Richiedi informazioni',
    desc: 'Compila il form: ti ricontattiamo noi, senza impegno.',
    file: 'commercialisti-step-1-richiedi.png'
  },
  {
    n: '2',
    tab: 'Demo',
    title: 'Demo con il nostro team',
    desc: "Ti mostriamo Nerva al lavoro e importiamo il tuo piano dei conti così com'è, senza riorganizzare la tua contabilità.",
    file: 'commercialisti-step-2-demo.png'
  },
  {
    n: '3',
    tab: 'Onboarding',
    title: 'Attivazione e onboarding',
    desc: "Decidi di partire? Ti accompagniamo nell'onboarding anche per un solo cliente, poi estendi agli altri se e quando vuoi.",
    file: 'commercialisti-step-3-onboarding.png'
  }
];

export default function AccountantsPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    nome: '',
    cognome: '',
    email: '',
    cellulare: '+39 ',
    privacy: false
  });
  const [submitted, setSubmitted] = useState(false);

  const current = onboardingSteps[activeStep];

  function handleSubmit(e) {
    e.preventDefault();
    if (!formData.nome.trim() || !formData.cognome.trim() || !formData.email.trim() || !formData.privacy) {
      return;
    }
    setSubmitted(true);
  }

  return (
    <main className="acc-page">
      <section className="acc-hero">
        <div className="acc-hero-copy">
          <p className="acc-eyebrow acc-eyebrow-light">NERVA / COMMERCIALISTA</p>
          <span className="acc-hero-pill">Software di contabilità</span>
          <h1>Il software AI di contabilità che fa le cose per te</h1>
          <p>Soffocato dall&apos;operatività? Scegli Nerva, il software potenziato dall&apos;AI che fa le cose per te. Così puoi dedicare più tempo a consulenza e clienti.</p>
          <div className="acc-hero-actions">
            <a className="button primary" href="#form-commercialisti">Ottieni informazioni</a>
            <a className="button acc-btn-ghost" href="#come-funziona">Come funziona</a>
          </div>
        </div>
        <Slot file="commercialisti-01-hero.png" />
      </section>

      <div className="acc-intro-head" id="come-funziona">
        <p className="acc-eyebrow">COSA FA NERVA PER COMMERCIALISTI</p>
        <h2>Meno operatività. <span>Più consulenza</span></h2>
      </div>

      <section className="acc-section">
        <div className="acc-copy">
          <p className="acc-eyebrow">01 — CENTRALIZZAZIONE DATI</p>
          <h2>Conti, fatture, scadenze: tutto in un unico posto</h2>
          <p>Niente più dati sparsi o estratti conto da rincorrere. Con Nerva hai le fatture dei tuoi clienti sempre aggiornate e i conti collegati, davvero!</p>
          <ul className="acc-list">
            <li>✓ Conti connessi in 2 click, aggiornati più volte al giorno</li>
            <li>✓ Cassetto fiscale e fatturazione collegati</li>
            <li>✓ Recuperiamo quietanze F24, fatture estere e prospetti paghe</li>
          </ul>
        </div>
        <Slot file="commercialisti-02-centralizzazione.png" />
      </section>

      <section className="acc-section acc-flip">
        <div className="acc-copy">
          <p className="acc-eyebrow">02 — CONTABILITÀ AGENTICA</p>
          <h2>Fino al 95% di registrazioni automatizzate</h2>
          <p>Nerva fa una proposta automatica per le registrazioni contabili, tu puoi accettare o fare una modifica e poi confermare.</p>
          <ul className="acc-list">
            <li>✓ Proposta di registrazione per fatture, corrispettivi e movimenti bancari</li>
            <li>✓ Prima nota automatica: identificazione commissioni, rilevamento e registrazione cespiti</li>
            <li>✓ Contabilizzazione prospetto paghe automatico</li>
          </ul>
        </div>
        <Slot file="commercialisti-03-contabilita.png" />
      </section>

      <section className="acc-section">
        <div className="acc-copy">
          <p className="acc-eyebrow">03 — CONSULENZA AVANZATA</p>
          <h2>Più tempo per consulenza, analisi e strategia</h2>
          <p>Quando l&apos;AI Nerva ti libera dall&apos;operatività, puoi iniziare a fare un nuovo tipo di consulenza strategica ai clienti del tuo studio.</p>
          <ul className="acc-list">
            <li>✓ Predizione flussi di cassa futuri</li>
            <li>✓ Analisi acquisti e variazione prezzi</li>
            <li>✓ Offri di più ai tuoi clienti con Nerva Tesoreria</li>
          </ul>
        </div>
        <Slot file="commercialisti-04-consulenza.png" />
      </section>

      <section className="acc-video-block">
        <p className="acc-eyebrow">UN NUOVO PRODOTTO</p>
        <h2>Perché abbiamo fatto <span>un software per i commercialisti</span></h2>
        <Slot file="commercialisti-05-video.png" />
      </section>

      <section className="acc-steps">
        <div className="acc-steps-head">
          <p className="acc-eyebrow">COME INIZIARE</p>
          <h2>Come inizi a lavorare con <span>Nerva</span></h2>
          <p className="acc-sub">Un percorso lineare, seguito dal nostro team: dalla prima richiesta alla demo, fino all&apos;onboarding. Ti accompagniamo passo passo, partendo anche da un solo cliente.</p>
        </div>

        <div className="acc-step-tabs" role="tablist">
          {onboardingSteps.map((s, idx) => (
            <button
              key={s.n}
              type="button"
              role="tab"
              aria-selected={activeStep === idx}
              className={`acc-step-tab ${activeStep === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStep(idx)}
            >
              <span className="acc-step-num">{s.n}</span>
              <span>{s.tab}</span>
            </button>
          ))}
        </div>

        <div className="acc-step-panel">
          <div className="acc-step-copy">
            <h3>{current.title}</h3>
            <p>{current.desc}</p>
          </div>
          <Slot file={current.file} />
        </div>

        <div className="acc-steps-cta">
          <a className="button dark" href="#form-commercialisti">Ottieni informazioni</a>
        </div>
      </section>

      <section className="p-faq">
        <p className="p-eyebrow">DOMANDE FREQUENTI</p>
        <h2>Hai delle domande?</h2>
        <details open>
          <summary>Devo cambiare il mio piano dei conti per usare Nerva?</summary>
          <p>No. Se preferisci, importiamo il tuo piano dei conti così com&apos;è: non devi riorganizzare nulla per iniziare. Per sfruttare Nerva al suo massimo potenziale, invece, puoi effettuare la migrazione in soli 30 minuti.</p>
        </details>
        <details>
          <summary>Come usate l&apos;AI per la contabilità?</summary>
          <p>L&apos;AI propone la registrazione per fatture, corrispettivi e movimenti bancari; tu confermi o fai una modifica. Il sistema impara di volta in volta e migliora a ogni utilizzo.</p>
        </details>
        <details>
          <summary>Quanto controllo ho sull&apos;accesso dei miei clienti ai dati?</summary>
          <p>Il controllo è sempre tuo: decidi tu quanti utenti invitare e quale livello di visibilità dare a ciascuno.</p>
        </details>
        <details>
          <summary>Come funziona l&apos;assistenza clienti?</summary>
          <p>Nelle prime settimane programmeremo insieme delle sessioni di formazione gratuita. Poi avrai sempre l&apos;assistenza diretta e supporto via chat e email del team di customer success di Nerva, no ticket. Per noi far sì che tu possa usare la piattaforma in modo ottimale è la nostra priorità.</p>
        </details>
        <details>
          <summary>Come avviene la migrazione delle contabilità in Nerva?</summary>
          <p>La migrazione della contabilità in Nerva è un processo estremamente semplice e guidato che non richiede competenze tecniche. L&apos;intera operazione si completa in circa 30 minuti, permettendoti di essere subito operativo sulla piattaforma.</p>
        </details>
      </section>

      <section className="acc-form-section" id="form-commercialisti">
        <div className="acc-form-left">
          <p className="acc-eyebrow">PARLIAMO DEL TUO STUDIO</p>
          <h2>Scopri cosa fa Nerva per i <span>commercialisti</span></h2>
          <p>Senza impegno: ti chiamiamo e ti raccontiamo cosa facciamo per gli Studi. E cosa potremmo fare per il tuo.</p>
          <div className="acc-form-trust">
            <span><strong>Eccellente</strong> ★★★★★</span>
            <span>+300 studi</span>
            <span>🇮🇹 100% Italiana</span>
          </div>
        </div>

        <div className="acc-form-card">
          <h3>Compila il form</h3>
          <p className="acc-form-sub">Ti ricontatteremo nei prossimi giorni per rispondere alle tue domande.</p>

          {submitted ? (
            <div className="acc-form-success">
              <strong>Richiesta inviata!</strong>
              <p>Grazie {formData.nome}, il nostro team ti ricontatterà presto all&apos;indirizzo {formData.email}.</p>
              <button
                type="button"
                className="button dark"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ nome: '', cognome: '', email: '', cellulare: '+39 ', privacy: false });
                }}
              >
                Nuova richiesta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="acc-form">
              <label className="acc-field">
                <span>Nome *</span>
                <input
                  type="text"
                  required
                  placeholder="Il tuo nome"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                />
              </label>

              <label className="acc-field">
                <span>Cognome *</span>
                <input
                  type="text"
                  required
                  placeholder="Il tuo cognome"
                  value={formData.cognome}
                  onChange={(e) => setFormData({ ...formData, cognome: e.target.value })}
                />
              </label>

              <label className="acc-field">
                <span>Email di lavoro *</span>
                <input
                  type="email"
                  required
                  placeholder="nome@impresa.it"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </label>

              <label className="acc-field">
                <span>Cellulare aziendale *</span>
                <input
                  type="tel"
                  required
                  placeholder="+39"
                  value={formData.cellulare}
                  onChange={(e) => setFormData({ ...formData, cellulare: e.target.value })}
                />
              </label>

              <label className="acc-check">
                <input
                  type="checkbox"
                  required
                  checked={formData.privacy}
                  onChange={(e) => setFormData({ ...formData, privacy: e.target.checked })}
                />
                <span>
                  Confermo di aver preso visione dell&apos;
                  <Link href="/privacy-policy/">informativa sulla Privacy</Link> di Nerva.
                </span>
              </label>

              <button type="submit" className="button dark acc-submit">
                Continua →
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
