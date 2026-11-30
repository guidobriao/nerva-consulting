'use client';

import { useState } from 'react';
import Link from 'next/link';

function Slot({ file, className = '' }) {
  return (
    <div className={`img-slot ${className}`.trim()}>
      <span>public/assets/images/{file}</span>
    </div>
  );
}

function IconSlot({ file, className = '' }) {
  return (
    <div className={`t-card-icon-slot ${className}`.trim()}>
      <span>public/assets/icons/{file}</span>
    </div>
  );
}

function Cta() {
  return (
    <section className="t-cta">
      <h2>
        Libera tempo per la tua impresa{' '}
        <span className="txt-cobalt">grazie all&apos;AI</span>
      </h2>
      <p>Richiedi una prova gratuita senza impegno.</p>
      <Link className="btn btn-primary" href="https://app.avren.it/login">
        Prova ora
      </Link>
    </section>
  );
}

const stepsData = [
  {
    n: '1',
    icon: 'account-step-1.svg',
    tab: 'Richiedi il conto',
    title: "Richiedi l'apertura del conto",
    desc: "L'apertura del conto è 100% online. Senza carta e senza code."
  },
  {
    n: '2',
    icon: 'account-step-2.svg',
    tab: 'Verifica identità',
    title: 'Verifica la tua identità',
    desc: 'Verifica la tua identità direttamente dallo smartphone, in modo semplice e sicuro: nessun appuntamento in filiale.'
  },
  {
    n: '3',
    icon: 'account-step-3.svg',
    tab: 'Inizia a usarlo',
    title: 'Inizia ad usare il conto',
    desc: 'Il conto è attivo con IBAN italiano: inizia subito a incassare, pagare e tenere sotto controllo la liquidità da un unico posto.'
  }
];

export default function AccountsPage() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <main className="t-page a-page">
      <section className="t-hero">
        <div className="t-hero-copy">
          <div className="t-why-pill t-pill-with-icon">
            <span className="pill-icon-slot">public/assets/icons/hero-accounts.svg</span>
            <span>Conto aziendale</span>
          </div>
          <h1>
            Apri il conto online per la tua{' '}
            <span className="txt-cobalt">impresa</span>
          </h1>
          <p>
            Gestisci fatture, scadenze, pagamenti di fornitori, dipendenti, tasse e F24 da un unico posto con il conto Nerva.
          </p>
          <div className="t-hero-actions">
            <Link className="btn btn-primary" href="https://app.avren.it/login">
              Prova ora
            </Link>
          </div>
        </div>
        <Slot file="conti-01-hero.png" />
      </section>

      <section className="a-why a-why-static">
        <div className="t-why-pill">PERCHÉ NERVA</div>
        <h2>
          Perché scegliere il{' '}
          <span className="txt-cobalt">conto Nerva</span>
        </h2>
        <div className="a-cards a-cards-3">
          <div className="a-card a-card-nohover">
            <IconSlot file="accounts-why-1.svg" />
            <h3>Lo apri in pochi minuti</h3>
            <p>Procedura di apertura 100% digitale: nessuna carta, nessuna fila, nessuna attesa.</p>
          </div>
          <div className="a-card a-card-nohover">
            <IconSlot file="accounts-why-2.svg" />
            <h3>IBAN e team italiani</h3>
            <p>Un conto con IBAN italiano e l&apos;assistenza di un team di supporto italiano sempre disponibile.</p>
          </div>
          <div className="a-card a-card-nohover">
            <IconSlot file="accounts-why-3.svg" />
            <h3>Carte incluse</h3>
            <p>Hai carte di debito fisiche e virtuali incluse, per te e per il tuo team in tutti i piani.</p>
          </div>
          <div className="a-card a-card-nohover">
            <IconSlot file="accounts-why-4.svg" />
            <h3>Più di un conto</h3>
            <p>Nerva integra tesoreria, fatturazione, scadenze e analisi dei dati in un&apos;unica piattaforma.</p>
          </div>
          <div className="a-card a-card-nohover">
            <IconSlot file="accounts-why-5.svg" />
            <h3>Dati in tempo reale</h3>
            <p>Saldi movimenti e previsioni sempre aggiornati, così hai il controllo completo della tua cassa.</p>
          </div>
          <div className="a-card a-card-soft a-card-nohover">
            <IconSlot file="accounts-why-6.svg" />
            <h3>3% di cashback</h3>
            <p>Ricevi il 3% di cashback sulle spese con carta per i primi 6 mesi dall&apos;apertura del conto.</p>
          </div>
        </div>
      </section>

      <div className="t-platform-band a-platform-cobalt" id="cosa-puoi-fare">
        <div className="t-platform-head">
          <div className="t-why-pill">IL CONTO</div>
          <h2>
            Cosa puoi fare con{' '}
            <span className="txt-cobalt">il conto Nerva</span>
          </h2>
        </div>

        <section className="t-section">
          <div className="t-copy">
            <div className="t-step-num">01</div>
            <p className="t-eyebrow">BONIFICI</p>
            <h3>Bonifici nazionali e internazionali</h3>
            <p>
              Paga fornitori e stipendi in un clic, in Italia e all&apos;estero. Bonifici SEPA e internazionali direttamente dal conto, senza cambiare piattaforma.
            </p>
          </div>
          <Slot file="conti-02-bonifici.png" />
        </section>

        <section className="t-section t-flip">
          <div className="t-copy">
            <div className="t-step-num">02</div>
            <p className="t-eyebrow">DA PDF</p>
            <h3>Pagamenti singoli e massivi</h3>
            <p>
              Esegui pagamenti singoli o massivi, anche importando i dati direttamente da un PDF: Nerva legge IBAN, importo e causale e compila tutto per te.
            </p>
          </div>
          <Slot file="conti-03-pdf.png" />
        </section>

        <section className="t-section">
          <div className="t-copy">
            <div className="t-step-num">03</div>
            <p className="t-eyebrow">PROGRAMMATI</p>
            <h3>Programma i pagamenti</h3>
            <p>
              Programma i tuoi bonifici in anticipo: scegli data e importo e Nerva li esegue per te al momento giusto, dagli stipendi all&apos;F24 fino ai pagamenti dei fornitori.
            </p>
          </div>
          <Slot file="conti-04-programmati.png" />
        </section>

        <section className="t-section t-flip">
          <div className="t-copy">
            <div className="t-step-num">04</div>
            <p className="t-eyebrow">CARTE</p>
            <h3>Gestione carte e limiti di spesa</h3>
            <p>
              Emetti carte fisiche e virtuali per il team, imposta limiti di spesa per ciascuno e blocca o riattiva una carta in qualsiasi momento.
            </p>
          </div>
          <Slot file="conti-05-carte.png" />
        </section>

        <section className="t-section">
          <div className="t-copy">
            <div className="t-step-num">05</div>
            <p className="t-eyebrow">BUDGET</p>
            <h3>Assegna budget al team</h3>
            <p>
              Assegna un budget per persona o per reparto e monitora l&apos;andamento delle spese in tempo reale, così non ci sono più sorprese a fine mese.
            </p>
          </div>
          <Slot file="conti-06-budget.png" />
        </section>
      </div>

      <section className="a-security-navy">
        <div className="a-security-navy-inner">
          <div className="a-security-navy-left">
            <p className="a-eyebrow a-eyebrow-light">SICUREZZA</p>
            <h2>La tua attività merita una protezione eccellente</h2>
            <p>Fai tutto con serenità. La tua impresa è al sicuro.</p>
          </div>
          <div className="a-security-navy-panel">
            <div className="a-security-navy-item">
              <IconSlot file="security-psd2.svg" />
              <div>
                <h3>PSD2</h3>
                <p>La PSD2 (Payment Services Directive 2) è una direttiva europea che obbliga le banche a consentire l&apos;accesso ai dati dei conti correnti a terze parti autorizzate.</p>
              </div>
            </div>
            <div className="a-security-navy-item">
              <IconSlot file="security-gdpr.svg" />
              <div>
                <h3>GDPR</h3>
                <p>Dati trattati nel rispetto del GDPR e con i massimi standard di sicurezza.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="a-steps">
        <div className="a-steps-head">
          <p className="a-eyebrow">IN 3 PASSAGGI</p>
          <h2>Come aprire il conto aziendale Nerva</h2>
        </div>
        <div className="a-step-tabs" role="tablist">
          {stepsData.map((s, idx) => (
            <button
              key={s.n}
              type="button"
              role="tab"
              aria-selected={activeStep === idx}
              className={`a-step-tab ${activeStep === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStep(idx)}
            >
              <span className="a-step-num">{s.n}</span>
              <span>{s.tab}</span>
            </button>
          ))}
        </div>
        <div className="a-step-carousel">
          <button
            type="button"
            className="a-step-arrow a-step-prev"
            aria-label="Passaggio precedente"
            onClick={() => setActiveStep((prev) => (prev - 1 + stepsData.length) % stepsData.length)}
          >
            &lsaquo;
          </button>
          <div className="a-step-panel">
            <div className="a-step-copy">
              <IconSlot file={stepsData[activeStep].icon} className="a-step-icon-slot" />
              <h3>{stepsData[activeStep].title}</h3>
              <p>{stepsData[activeStep].desc}</p>
            </div>
            <Slot file={`conti-07-step-${stepsData[activeStep].n}.png`} />
          </div>
          <button
            type="button"
            className="a-step-arrow a-step-next"
            aria-label="Passaggio successivo"
            onClick={() => setActiveStep((prev) => (prev + 1) % stepsData.length)}
          >
            &rsaquo;
          </button>
        </div>

        <div className="a-step-dots" role="group" aria-label="Stato avanzamento passaggi">
          {stepsData.map((s, idx) => (
            <button
              key={s.n}
              type="button"
              aria-label={`Vai al passaggio ${s.n}: ${s.tab}`}
              aria-pressed={activeStep === idx}
              className={`a-step-dot ${activeStep === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStep(idx)}
            />
          ))}
        </div>
      </section>

      <section className="t-faq">
        <p className="t-eyebrow">DOMANDE FREQUENTI</p>
        <h2>Hai delle domande?</h2>
        <details open>
          <summary>Quanto tempo serve per aprire il conto Nerva?</summary>
          <p>L&apos;apertura è 100% digitale e richiede pochi minuti: inserisci i dati della tua impresa, carichi i documenti necessari e verifichiamo la tua identità. Appena il conto è attivo ricevi una notifica e puoi iniziare subito a operare, con IBAN italiano e carte incluse.</p>
        </details>
        <details>
          <summary>Il conto ha un IBAN italiano?</summary>
          <p>Sì. Il conto Nerva ha un IBAN italiano ed è pensato per le imprese che operano in Italia: puoi ricevere e inviare bonifici SEPA, pagare F24, RiBa e PagoPA senza cambiare strumento.</p>
        </details>
        <details>
          <summary>Quali carte sono incluse?</summary>
          <p>Con il conto Nerva hai carte di debito fisiche e virtuali incluse in tutti i piani, per te e per il tuo team. Puoi impostare limiti di spesa per ciascuna carta e bloccarle o riattivarle in qualsiasi momento.</p>
        </details>
        <details>
          <summary>I miei soldi sono al sicuro?</summary>
          <p>Sì. Il conto è emesso in partnership con Swan, istituto di moneta elettronica europeo, e le connessioni seguono la direttiva PSD2. I dati sono trattati nel rispetto del GDPR e con elevati standard di sicurezza.</p>
        </details>
        <details>
          <summary>Posso gestire fatture e scadenze dallo stesso conto?</summary>
          <p>Sì. Il conto Nerva non è solo un conto: integra tesoreria, fatturazione, scadenzario e analisi dei dati nella stessa piattaforma, così gestisci pagamenti, fatture e tasse da un unico posto.</p>
        </details>
      </section>

      <Cta />
    </main>
  );
}
