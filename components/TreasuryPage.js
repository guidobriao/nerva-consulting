'use client';

import Link from 'next/link';

function Slot({ file }) {
  return (
    <div className="img-slot">
      <span>public/assets/images/{file}</span>
    </div>
  );
}

function Cta() {
  return (
    <section className="t-cta">
      <h2>Libera tempo per la tua impresa grazie all'AI</h2>
      <p>Richiedi una prova gratuita senza impegno.</p>
      <Link className="btn btn-primary" href="/demo/">Prova ora</Link>
    </section>
  );
}

export default function TreasuryPage() {
  return (
    <main className="t-page">
      <section className="t-hero">
        <div className="t-hero-copy">
          <h1>Gestisci entrate e uscite in un unico posto</h1>
          <p>Saldi, movimenti e previsioni di cassa sempre aggiornati grazie all'AI. Collega i tuoi conti bancari e controlla la cassa della tua azienda da un'unica vista.</p>
          <div className="t-hero-actions">
            <Link className="btn btn-primary" href="/demo/">Prova ora</Link>
            <a className="btn btn-ghost" href="#come-funziona">Come funziona</a>
          </div>
          <p className="t-note">Non serve la carta di credito per iniziare</p>
        </div>
        <Slot file="tesoreria-01-hero.png" />
      </section>

      <section className="t-section">
        <div className="t-copy">
          <p className="t-eyebrow">01 — COLLEGAMENTI</p>
          <h2>Collega conti e cassetto fiscale</h2>
          <p>Colleghi i tuoi conti in pochi clic tramite connessione PSD2, la direttiva europea che regola l'accesso sicuro ai dati bancari. Nerva si integra con tutte le banche italiane e importa in automatico saldi e movimenti: niente CSV, nessuna configurazione manuale. Puoi collegare più conti e vederli aggregati in un'unica vista.</p>
        </div>
        <Slot file="tesoreria-02-conti.png" />
      </section>

      <section className="t-section t-flip">
        <div className="t-copy">
          <p className="t-eyebrow">02 — CASHFLOW</p>
          <h2>Tieni sotto controllo entrate, uscite e flussi di cassa</h2>
          <p>Vedi entrate, uscite e cashflow netto consolidati su tutti i conti, senza dover aprire l'home banking di ogni banca. Una volta collegati i conti, saldi e movimenti si aggiornano automaticamente: hai sempre la fotografia reale della tua cassa.</p>
        </div>
        <Slot file="tesoreria-03-cashflow.png" />
      </section>

      <section className="t-section">
        <div className="t-copy">
          <p className="t-eyebrow">03 — SALDO</p>
          <h2>Visualizza il tuo saldo aggiornato</h2>
          <p>Il saldo nel tempo mostra come cambierà la tua cassa nelle prossime settimane, in base a entrate e uscite ricorrenti e a quelle già pianificate (F24, stipendi, bonifici a fornitori). Vedi a colpo d'occhio come cambierà la cassa, così puoi anticipare i momenti di tensione e decidere per tempo.</p>
        </div>
        <Slot file="tesoreria-04-saldo.png" />
      </section>

      <section className="t-section t-flip">
        <div className="t-copy">
          <p className="t-eyebrow">04 — CATEGORIE</p>
          <h2>Categorizza le entrate e le uscite</h2>
          <p>L'AI di Nerva categorizza in automatico i movimenti e impara dalle tue scelte, diventando sempre più precisa. Tu resti in controllo: puoi confermare o modificare ogni categoria in qualsiasi momento.</p>
        </div>
        <Slot file="tesoreria-05-categorie.png" />
      </section>

      <section className="t-section">
        <div className="t-copy">
          <p className="t-eyebrow">05 — SCADENZARIO</p>
          <h2>Controlla le scadenze</h2>
          <p>Lo scadenzario raccoglie F24, bonifici fornitori, stipendi e contributi in un'unica lista sempre aggiornata: sai cosa esce e quando, prima che diventi un problema. Ogni scadenza è collegata al suo impatto sul flusso di cassa previsto.</p>
        </div>
        <Slot file="tesoreria-06-scadenzario.png" />
      </section>

      <section className="t-section t-collab">
        <div className="t-copy t-center">
          <h2>Migliora la collaborazione finanziaria</h2>
          <p>Invita il tuo team e condividi tutto con il tuo commercialista, con i permessi che scegli tu.</p>
        </div>
        <Slot file="tesoreria-07-collaborazione.png" />
        <div className="t-cards t-cards-3">
          <div className="t-card"><h3>Team</h3><p>Invita i membri del tuo team e scegli i permessi di ognuno: completo, solo movimenti o sola lettura.</p></div>
          <div className="t-card"><h3>Prima nota</h3><p>Condividi la prima nota in modo sicuro, senza scambi di email o fogli di lavoro da aggiornare.</p></div>
          <div className="t-card"><h3>Commercialista</h3><p>Il commercialista trova tutto già pronto e in ordine, senza richieste di aggiustamenti last minute.</p></div>
        </div>
      </section>

      <section className="t-why">
        <h2>Perché scegliere Nerva per la tesoreria aziendale</h2>
        <div className="t-cards t-cards-4">
          <div className="t-card"><h3>Tutto in un unico posto</h3><p>Saldi, movimenti, scadenzario e previsioni in un'unica vista, su web e app mobile.</p></div>
          <div className="t-card"><h3>Supporto a 360°</h3><p>Assistenza diretta con persone vere, no ticket: ti aiutiamo dall'attivazione all'uso quotidiano.</p></div>
          <div className="t-card"><h3>Semplice da usare</h3><p>Nessuna configurazione manuale: colleghi i conti e la piattaforma fa il resto.</p></div>
          <div className="t-card"><h3>Dati in tempo reale</h3><p>Aggregazione automatica su tutti i conti: la cassa che vedi è sempre quella vera.</p></div>
        </div>
      </section>

      <section className="t-audience">
        <h2>Una tesoreria per ogni realtà</h2>
        <div className="t-cards t-cards-4">
          <div className="t-card"><h3>Microimprese</h3><p>Tieni la cassa sotto controllo senza un ufficio amministrazione dedicato.</p></div>
          <div className="t-card"><h3>PMI</h3><p>Previsioni di cassa e scadenzario per gestire crescita e fornitori con serenità.</p></div>
          <div className="t-card"><h3>Commercialisti</h3><p>Movimenti già categorizzati e prima nota pronta per i tuoi clienti.</p></div>
          <div className="t-card"><h3>Partner</h3><p>Offri la tesoreria Nerva ai tuoi clienti e ampli la tua offerta di consulenza.</p></div>
        </div>
      </section>

      <section className="t-faq" id="come-funziona">
        <p className="t-eyebrow">DOMANDE FREQUENTI</p>
        <h2>Hai delle domande?</h2>
        <details open>
          <summary>Come collego i miei conti bancari alla tesoreria?</summary>
          <p>Colleghi i tuoi conti in pochi clic tramite connessione PSD2, la direttiva europea che regola l'accesso sicuro ai dati bancari. Nerva si integra con tutte le banche italiane e importa in automatico saldi e movimenti: niente CSV, nessuna configurazione manuale. Puoi collegare più conti e vederli aggregati in un'unica vista.</p>
        </details>
        <details>
          <summary>I saldi e i movimenti sono aggiornati in tempo reale?</summary>
          <p>Sì. Una volta collegati i conti, saldi e movimenti si aggiornano automaticamente, così hai sempre la fotografia reale della tua cassa. Vedi entrate, uscite e cashflow netto consolidati su tutti i conti, senza dover aprire l'home banking di ogni banca.</p>
        </details>
        <details>
          <summary>Come funzionano le previsioni di cassa?</summary>
          <p>Nerva calcola l'andamento futuro del tuo saldo in base a entrate e uscite ricorrenti e a quelle già pianificate (F24, stipendi, bonifici a fornitori). Vedi a colpo d'occhio come cambierà la cassa nelle prossime settimane, così puoi anticipare i momenti di tensione e decidere per tempo.</p>
        </details>
        <details>
          <summary>Posso tenere sotto controllo le scadenze?</summary>
          <p>Sì. Lo scadenzario raccoglie F24, bonifici fornitori, stipendi e contributi in un'unica lista sempre aggiornata: sai cosa esce e quando, prima che diventi un problema. Ogni scadenza è collegata al suo impatto sul flusso di cassa previsto.</p>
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