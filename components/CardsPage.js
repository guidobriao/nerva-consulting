'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

function Slot({ file }) {
  return (
    <div className="img-slot">
      <span>public/assets/images/{file}</span>
    </div>
  );
}

function Cta() {
  return (
    <section className="p-cta">
      <h2>Libera tempo per la tua impresa <span>grazie all&apos;AI</span></h2>
      <p>Richiedi una prova gratuita senza impegno.</p>
      <div className="p-cta-trust">
        <span>★ Eccellente <strong>Trustpilot</strong></span>
        <span>+5000 imprese clienti</span>
        <span>100% Italiana</span>
      </div>
      <Link className="button primary" href="https://app.avren.it/login">Prova ora</Link>
    </section>
  );
}

const cardSteps = [
  {
    n: '1',
    tab: 'Apri il conto',
    title: 'Apri il conto Nerva online',
    desc: "L'apertura del conto è 100% online e richiede pochi minuti, senza carta e senza code."
  },
  {
    n: '2',
    tab: 'Scegli le carte',
    title: 'Scegli tipo e quantità',
    desc: 'Scegli quante carte ti servono e se le vuoi fisiche o virtuali: le attivi in autonomia, quando vuoi.'
  },
  {
    n: '3',
    tab: 'Ricevile a casa',
    title: 'Ricevi le carte a casa',
    desc: "Le carte fisiche arrivano direttamente all'indirizzo che indichi; quelle virtuali sono subito pronte all'uso."
  },
  {
    n: '4',
    tab: 'Gestiscile',
    title: 'Gestisci tutto dalla piattaforma',
    desc: 'Imposti limiti di spesa, blocchi e sblocchi le carte e monitori ogni transazione in tempo reale, con riconciliazione automatica.'
  }
];

export default function CardsPage() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <main className="c-page">
      <section className="c-hero">
        <div className="c-hero-copy">
          <p className="c-eyebrow c-eyebrow-light">IMPRESA / CARTE</p>
          <span className="c-hero-pill">Carte aziendali per PMI</span>
          <h1>Carte aziendali fisiche e virtuali</h1>
          <p>Carte fisiche e virtuali per te e per il tuo team, con limiti di spesa, controllo in tempo reale e riconciliazione automatica. Tutto dalla piattaforma Nerva.</p>
          <div className="c-hero-actions">
            <Link className="button primary" href="https://app.avren.it/login">Prova ora</Link>
            <a className="button c-btn-ghost" href="#come-funziona">Come funziona</a>
          </div>
          <div className="c-hero-trust">
            <span>★ Eccellente <strong>Trustpilot</strong></span>
            <span>+5000 imprese clienti</span>
            <span>100% Italiana</span>
          </div>
        </div>
        <Slot file="carte-01-hero.png" />
      </section>

      <section className="c-cashback">
        <div className="c-cashback-copy">
          <span className="c-cashback-pill">OFFERTA DI BENVENUTO</span>
          <h2>Fino al 3% di cashback sui pagamenti con carta per 6 mesi</h2>
          <div className="c-cashback-tags">
            <span>✓ Su tutte le carte</span>
            <span>✓ Nessun costo di attivazione</span>
            <span>✓ Accredito automatico</span>
          </div>
          <Link className="button c-btn-white" href="https://app.avren.it/login">Apri conto</Link>
        </div>
        <Slot file="carte-02-cashback.png" />
      </section>

      <div className="c-intro-head" id="come-funziona">
        <p className="c-eyebrow">LE CARTE</p>
        <h2>Cosa puoi fare con le carte di Nerva</h2>
      </div>

      <section className="c-section">
        <div className="c-copy">
          <p className="c-eyebrow">01 — GESTIONE SPESE</p>
          <h2>Collega conti e cassetto fiscale</h2>
          <p>Ogni pagamento con carta compare subito in piattaforma, già categorizzato. Monitori quanto spende ogni persona e liberi tempo per concentrarti su ciò che conta davvero.</p>
        </div>
        <Slot file="carte-03-spese.png" />
      </section>

      <section className="c-section c-flip">
        <div className="c-copy">
          <p className="c-eyebrow">02 — PERSONALIZZAZIONE</p>
          <h2>Controlla le scadenze</h2>
          <p>Assegna limiti di spesa e regole chiare per ogni carta: prelievi, pagamenti online e all&apos;estero. Con regole chiare, ogni team diventa più autonomo e tu mantieni il controllo.</p>
        </div>
        <Slot file="carte-04-limiti.png" />
      </section>

      <section className="c-section">
        <div className="c-copy">
          <p className="c-eyebrow">03 — FISICA O VIRTUALE</p>
          <h2>Categorizza le entrate e le uscite</h2>
          <p>Ordini una carta fisica per pagamenti in negozio e trasferte, oppure crei una carta virtuale pronta all&apos;istante per gli acquisti online. Quante ne vuoi, per tutto il team.</p>
        </div>
        <Slot file="carte-05-fisica-virtuale.png" />
      </section>

      <section className="c-steps">
        <div className="c-steps-head">
          <p className="c-eyebrow">IN 4 PASSAGGI</p>
          <h2>Come richiedere le carte aziendali di Nerva</h2>
        </div>

        <div className="c-step-tabs" role="tablist">
          {cardSteps.map((s, idx) => (
            <button
              key={s.n}
              type="button"
              role="tab"
              aria-selected={activeStep === idx}
              className={`c-step-tab ${activeStep === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStep(idx)}
            >
              <span className="c-step-num">{s.n}</span>
              <span>{s.tab}</span>
            </button>
          ))}
        </div>

        <div className="c-step-panel">
          <div className="c-step-copy">
            <p className="c-eyebrow">PASSAGGIO 0{cardSteps[activeStep].n}</p>
            <h3>{cardSteps[activeStep].title}</h3>
            <p>{cardSteps[activeStep].desc}</p>
          </div>
          <Slot file={`carte-06-step-${cardSteps[activeStep].n}.png`} />
        </div>
      </section>

      <section className="c-beyond">
        <p className="c-eyebrow">NON SOLO CARTE</p>
        <h2>Cosa ottieni oltre alle carte aziendali</h2>
        <div className="c-beyond-grid">
          <article className="c-beyond-card c-beyond-dark">
            <h3>Pagamenti aziendali</h3>
            <p>Bonifici singoli e massivi, F24 e pagamenti da PDF, direttamente dal conto.</p>
            <Link href="/payments/">Scopri i pagamenti <ArrowRight size={16} /></Link>
          </article>
          <div className="c-beyond-right">
            <article className="c-beyond-card c-beyond-soft">
              <h3>Budgeting e previsionale</h3>
              <p>Assegna budget al team e prevedi i flussi di cassa in tempo reale con l&apos;AI.</p>
            </article>
            <div className="c-beyond-pair">
              <article className="c-beyond-card">
                <h3>Conto online aziendale</h3>
                <p>Un conto con IBAN italiano, carte incluse e assistenza in italiano.</p>
              </article>
              <article className="c-beyond-card">
                <h3>Controllo delle spese</h3>
                <p>Ogni spesa categorizzata e riconciliata in automatico, senza fogli Excel.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="p-faq">
        <p className="p-eyebrow">DOMANDE FREQUENTI</p>
        <h2>Hai delle domande?</h2>
        <details open>
          <summary>Che tipo di carte sono disponibili?</summary>
          <p>Con Nerva hai carte di debito Mastercard fisiche e virtuali, incluse per te e per il tuo team. Le carte fisiche sono pensate per pagamenti in negozio, prelievi e trasferte; le virtuali sono ideali per acquisti e abbonamenti online e sono attive all&apos;istante.</p>
        </details>
        <details>
          <summary>Come si richiede una carta?</summary>
          <p>Apri il conto Nerva online in pochi minuti, scegli quante carte vuoi e di che tipo, e conferma. Le carte fisiche arrivano a casa in pochi giorni, mentre le virtuali sono subito pronte all&apos;uso nella piattaforma.</p>
        </details>
        <details>
          <summary>Come controllo le spese fatte con le carte?</summary>
          <p>Ogni pagamento con carta compare in tempo reale in piattaforma, già categorizzato. Puoi impostare limiti di spesa per ogni carta, vedere quanto spende ciascuna persona e bloccare o riattivare una carta in qualsiasi momento.</p>
        </details>
        <details>
          <summary>Che differenza c&apos;è tra carte fisiche e virtuali?</summary>
          <p>La carta fisica è una tessera Mastercard che ricevi a casa e usi per pagamenti contactless, prelievi e trasferte. La carta virtuale esiste solo in formato digitale, è disponibile subito ed è perfetta per gli acquisti online: puoi crearla e disattivarla quando vuoi.</p>
        </details>
        <details>
          <summary>La richiesta del conto Nerva corrisponde all&apos;apertura del conto?</summary>
          <p>La richiesta avvia la procedura di apertura: verifichiamo i dati e l&apos;identità e, una volta approvata, il conto viene attivato con IBAN italiano e carte incluse. Da quel momento puoi ordinare e gestire tutte le carte dalla piattaforma.</p>
        </details>
      </section>

      <Cta />
    </main>
  );
}
