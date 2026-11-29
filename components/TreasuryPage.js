'use client';

import Link from 'next/link';

function Slot({ file, className = "" }) {
  return (
    <div className={`img-slot ${className}`.trim()}>
      <span>public/assets/images/{file}</span>
    </div>
  );
}

function IconSlot({ file }) {
  return (
    <div className="t-card-icon-slot">
      <span>public/assets/icons/{file}</span>
    </div>
  );
}

function Cta() {
  return (
    <section className="t-cta">
      <h2>Libera tempo per la tua impresa <span className="txt-cobalt">grazie all&apos;AI</span></h2>
      <p>Richiedi una prova gratuita senza impegno.</p>
      <Link className="btn btn-primary" href="https://app.avren.it/login">Prova ora</Link>
    </section>
  );
}

export default function TreasuryPage() {
  return (
    <main className="t-page">
      <section className="t-hero">
        <div className="t-hero-copy">
          <h1>
            Gestisci entrate e uscite{' '}
            <span className="txt-cobalt">in un unico posto</span>
          </h1>
          <p>
            Saldi, movimenti e previsioni di cassa sempre aggiornati grazie all&apos;AI. Collega i tuoi conti bancari e controlla la cassa della tua azienda da un&apos;unica vista.
          </p>
          <div className="t-hero-actions">
            <Link className="btn btn-primary" href="https://app.avren.it/login">
              Prova ora
            </Link>
            <Link className="btn btn-ghost" href="/how-it-works/">
              Come funziona
            </Link>
          </div>
        </div>
        <Slot file="tesoreria-01-hero.png" />
      </section>

      <section className="t-why">
        <div className="t-why-pill">Perché Nerva</div>
        <h2>
          Perché scegliere Nerva per la{' '}
          <span className="txt-cobalt">tesoreria aziendale</span>
        </h2>
        <div className="t-cards t-cards-4">
          <div className="t-card">
            <IconSlot file="treasury-why-1.svg" />
            <h3>Tutto in un unico posto</h3>
            <p>Saldi, movimenti, scadenzario e previsioni in un&apos;unica vista, su web e app mobile.</p>
          </div>
          <div className="t-card">
            <IconSlot file="treasury-why-2.svg" />
            <h3>Supporto e assistenza a 360°</h3>
            <p>Assistenza diretta con persone vere, no ticket: ti aiutiamo dall&apos;attivazione all&apos;uso quotidiano.</p>
          </div>
          <div className="t-card">
            <IconSlot file="treasury-why-3.svg" />
            <h3>Semplice e veloce da usare</h3>
            <p>Nessuna configurazione manuale: colleghi i conti e la piattaforma fa il resto.</p>
          </div>
          <div className="t-card">
            <IconSlot file="treasury-why-4.svg" />
            <h3>Dati sempre aggiornati</h3>
            <p>Aggregazione automatica su tutti i conti: la cassa che vedi è sempre quella vera.</p>
          </div>
        </div>
      </section>

      <div className="t-platform-band">
        <div className="t-platform-head">
          <div className="t-why-pill">La piattaforma</div>
          <h2>
            Tieni sotto controllo entrate, uscite e{' '}
            <span className="txt-cobalt">flussi di cassa</span>
          </h2>
        </div>

        <section className="t-section">
          <div className="t-copy">
            <div className="t-step-num">01</div>
            <p className="t-eyebrow">Connessioni</p>
            <h3>Collega conti e cassetto fiscale</h3>
            <p>
              Collega in pochi clic i tuoi conti bancari e il cassetto fiscale dell&apos;Agenzia delle Entrate per vedere movimenti e fatture in tempo reale in piattaforma. Connessione PSD2 sicura, nessun CSV.
            </p>
          </div>
          <Slot file="tesoreria-02-conti.png" />
        </section>

        <section className="t-section t-flip">
          <div className="t-copy">
            <div className="t-step-num">02</div>
            <p className="t-eyebrow">Scadenziario</p>
            <h3>Controlla le scadenze</h3>
            <p>
              Tieni sotto controllo le scadenze grazie al nostro scadenzario sempre aggiornato. F24, bonifici fornitori, stipendi e contributi: sai cosa esce e quando, prima che diventi un problema.
            </p>
          </div>
          <Slot file="tesoreria-03-scadenzario.png" />
        </section>

        <section className="t-section">
          <div className="t-copy">
            <div className="t-step-num">03</div>
            <p className="t-eyebrow">Categorie</p>
            <h3>Categorizza le entrate e le uscite</h3>
            <p>
              Crea regole per gestire al meglio i tuoi flussi di cassa. Nerva etichetta i movimenti in autonomia e impara dalle tue scelte, così ogni mese la categorizzazione è più precisa.
            </p>
          </div>
          <Slot file="tesoreria-04-categorie.png" />
        </section>

        <section className="t-section t-flip">
          <div className="t-copy">
            <div className="t-step-num">04</div>
            <p className="t-eyebrow">Previsionale</p>
            <h3>Visualizza il tuo saldo aggiornato</h3>
            <p>
              Guarda come cambia la situazione dei tuoi flussi di cassa nel tempo, in base alle entrate e alle uscite ricorrenti e a quelle già pianificate. Il futuro della tua cassa, a colpo d&apos;occhio.
            </p>
          </div>
          <Slot file="tesoreria-05-previsionale.png" />
        </section>
      </div>

      <section className="t-section t-collab">
        <div className="t-copy t-center">
          <div className="t-why-pill">Collaborazione</div>
          <h2>Migliora la collaborazione finanziaria</h2>
          <p>Invita il tuo team e condividi tutto con il tuo commercialista, con i permessi che scegli tu.</p>
        </div>
        <div className="t-cards t-cards-3">
          <div className="t-card t-collab-card">
            <h3>Team</h3>
            <p>Invita i membri del tuo team e scegli i permessi di ognuno: completo, solo movimenti o sola lettura.</p>
            <Slot file="tesoreria-collab-team.png" className="t-card-img-slot" />
          </div>
          <div className="t-card t-collab-card">
            <h3>Prima nota</h3>
            <p>Condividi la prima nota in modo sicuro, senza scambi di email o fogli di lavoro da aggiornare.</p>
            <Slot file="tesoreria-collab-primanota.png" className="t-card-img-slot" />
          </div>
          <div className="t-card t-collab-card">
            <h3>Commercialista</h3>
            <p>Il commercialista trova tutto già pronto e in ordine, senza richieste di aggiustamenti last minute.</p>
            <Slot file="tesoreria-collab-commercialista.png" className="t-card-img-slot" />
          </div>
        </div>
      </section>

      <section className="t-audience t-audience-navy">
        <div className="t-why-pill">A chi ci rivolgiamo</div>
        <h2>Una tesoreria per ogni realtà</h2>
        <div className="t-cards t-cards-3">
          <Link href="/how-it-works/" className="t-card t-audience-link">
            <IconSlot file="treasury-target-1.svg" />
            <h3>Microimprese</h3>
            <p>Tieni la cassa sotto controllo senza un ufficio amministrazione dedicato.</p>
          </Link>
          <Link href="/how-it-works/" className="t-card t-audience-link">
            <IconSlot file="treasury-target-2.svg" />
            <h3>PMI</h3>
            <p>Previsioni di cassa e scadenzario per gestire crescita e fornitori con serenità.</p>
          </Link>
          <Link href="/accountants/" className="t-card t-audience-link">
            <IconSlot file="treasury-target-3.svg" />
            <h3>Commercialisti</h3>
            <p>Movimenti già categorizzati e prima nota pronta per i tuoi clienti.</p>
          </Link>
        </div>
      </section>

      <section className="t-faq" id="come-funziona">
        <p className="t-eyebrow">DOMANDE FREQUENTI</p>
        <h2>Hai delle domande?</h2>
        <details open>
          <summary>Come collego i miei conti bancari alla tesoreria?</summary>
          <p>Colleghi i tuoi conti in pochi clic tramite connessione PSD2, la direttiva europea che regola l&apos;accesso sicuro ai dati bancari. Nerva si integra con tutte le banche italiane e importa in automatico saldi e movimenti: niente CSV, nessuna configurazione manuale. Puoi collegare più conti e vederli aggregati in un&apos;unica vista.</p>
        </details>
        <details>
          <summary>I saldi e i movimenti sono aggiornati in tempo reale?</summary>
          <p>Sì. Una volta collegati i conti, saldi e movimenti si aggiornano automaticamente, così hai sempre la fotografia reale della tua cassa. Vedi entrate, uscite e cashflow netto consolidati su tutti i conti, senza dover aprire l&apos;home banking di ogni banca.</p>
        </details>
        <details>
          <summary>Come funzionano le previsioni di cassa?</summary>
          <p>Nerva calcola l&apos;andamento futuro del tuo saldo in base a entrate e uscite ricorrenti e a quelle già pianificate (F24, stipendi, bonifici a fornitori). Vedi a colpo d&apos;occhio come cambierà la cassa nelle prossime settimane, così puoi anticipare i momenti di tensione e decidere per tempo.</p>
        </details>
        <details>
          <summary>Posso tenere sotto controllo le scadenze?</summary>
          <p>Sì. Lo scadenzario raccoglie F24, bonifici fornitori, stipendi e contributi in un&apos;unica lista sempre aggiornata: sai cosa esce e quando, prima che diventi un problema. Ogni scadenza è collegata al suo impatto sul flusso di cassa previsto.</p>
        </details>
        <details>
          <summary>Posso dare accesso alla tesoreria al mio team e al commercialista?</summary>
          <p>Sì. Scegli tu a chi dare accesso e con quali permessi (completo, solo movimenti, sola lettura). Il commercialista trova tutto già pronto e puoi condividere la prima nota in modo sicuro, senza scambi di email o fogli di lavoro da aggiornare.</p>
        </details>
      </section>

      <Cta />
    </main>
  );
}
