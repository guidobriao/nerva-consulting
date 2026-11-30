'use client';

import Link from 'next/link';

function Slot({ file, className = '' }) {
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
    <section className="t-cta p-cta-custom">
      <h2>
        Libera tempo per la tua impresa{' '}
        <span className="txt-cobalt">grazie all&apos;AI</span>
      </h2>
      <p>Richiedi una prova gratuita senza impegno.</p>
      <div className="p-cta-trust">
        <span>★ Eccellente <strong>Trustpilot</strong></span>
        <span>+5000 imprese clienti</span>
        <span>100% Italiana</span>
      </div>
      <Link className="btn btn-primary" href="https://app.avren.it/login">
        Prova ora
      </Link>
    </section>
  );
}

export default function PaymentsPage() {
  return (
    <main className="t-page p-page">
      <section className="t-hero">
        <div className="t-hero-copy">
          <div className="t-why-pill t-pill-with-icon">
            <span className="pill-icon-slot">public/assets/icons/hero-payments.svg</span>
            <span>PAGAMENTI AZIENDALI</span>
          </div>
          <h1>
            Fai tutti i pagamenti aziendali{' '}
            <span className="txt-cobalt">in un unico posto</span>
          </h1>
          <p>
            Paga fornitori, F24 e bonifici massivi direttamente da Nerva, senza cambiare conto e senza costi aggiuntivi.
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
        <Slot file="pagamenti-01-hero.png" />
      </section>

      <div className="t-platform-band p-platform-white" id="come-funziona">
        <div className="t-platform-head">
          <div className="t-why-pill">LA PIATTAFORMA</div>
          <h2>
            Che tipo di pagamenti puoi fare{' '}
            <span className="txt-cobalt">con Nerva</span>
          </h2>
        </div>

        <section className="t-section">
          <div className="t-copy">
            <div className="t-step-num">01</div>
            <p className="t-eyebrow">F24</p>
            <h3>Pagamenti F24 automatici</h3>
            <p>
              Paga i tuoi F24 online con Nerva: l&apos;AI estrae i dati in automatico e paghi tutto in un clic. Disponibile con il conto Nerva, programmi il versamento e ci pensiamo noi alla scadenza.
            </p>
          </div>
          <Slot file="pagamenti-02-f24.png" />
        </section>

        <section className="t-section t-flip">
          <div className="t-copy">
            <div className="t-step-num">02</div>
            <p className="t-eyebrow">DA PDF</p>
            <h3>Pagamenti da PDF</h3>
            <p>
              Carica un documento da pagare (fattura, cedolino, proforma, preventivo): l&apos;AI legge beneficiario, IBAN e importo e compila il bonifico al posto tuo. Tu controlli e confermi.
            </p>
          </div>
          <Slot file="pagamenti-03-pdf.png" />
        </section>

        <section className="t-section">
          <div className="t-copy">
            <div className="t-step-num">03</div>
            <p className="t-eyebrow">BONIFICI</p>
            <h3>Bonifici singoli o massivi</h3>
            <p>
              Disponi un singolo bonifico oppure seleziona i pagamenti che vuoi fare e procedi con un unico invio per tutti. Ideale per pagare più fornitori insieme, senza ripetere ogni volta gli stessi passaggi.
            </p>
          </div>
          <Slot file="pagamenti-04-bonifici.png" />
        </section>

        <section className="t-section t-flip">
          <div className="t-copy">
            <div className="t-step-num">04</div>
            <p className="t-eyebrow">SCADENZARIO</p>
            <h3>Pagamenti da scadenzario in un clic</h3>
            <p>
              Registri nello scadenzario F24, bonifici fornitori, stipendi e contributi, anche come ricorrenze, che tornano in lista da sole. Una sola vista con importi, date e stato: sai cosa esce e quando. Il pagamento degli F24 è incluso con il conto Nerva.
            </p>
          </div>
          <Slot file="pagamenti-04-scadenzario.png" />
        </section>
      </div>

      <section className="p-why-shot">
        <div className="p-why-shot-head">
          <div className="t-why-pill">PERCHÉ NERVA</div>
          <h2>
            Perché fare i{' '}
            <span className="txt-cobalt">pagamenti da Nerva</span>
          </h2>
        </div>

        <div className="p-shot-grid">
          <article className="p-shot-card p-shot-left">
            <IconSlot file="payments-why-1.svg" />
            <h3>Non serve cambiare conto</h3>
            <p>
              Paghi dai conti che già usi, senza aprirne di nuovi. Colleghi le tue banche e disponi bonifici direttamente da Nerva.
            </p>
            <span className="p-shot-pill">0€ di commissioni aggiuntive</span>
          </article>

          <div className="p-shot-right">
            <article className="p-shot-card p-shot-top">
              <IconSlot file="payments-why-2.svg" />
              <div>
                <h3>Risparmi tempo su ogni pagamento</h3>
                <p>
                  Paghi i fornitori più in fretta: niente IBAN e importi da ricopiare da un programma all&apos;altro o dal PDF della fattura.
                </p>
              </div>
            </article>

            <div className="p-shot-bottom">
              <article className="p-shot-card p-shot-white">
                <IconSlot file="payments-why-3.svg" />
                <h3>Transazioni sicure</h3>
                <p>
                  Lo stesso livello di sicurezza della tua banca, con autorizzazione forte e connessione PSD2.
                </p>
              </article>

              <article className="p-shot-card p-shot-white">
                <IconSlot file="payments-why-4.svg" />
                <h3>Eviti errori</h3>
                <p>
                  Beneficiario, IBAN e importo si compilano da soli dalla fattura, con riconciliazione automatica.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="t-audience t-audience-navy">
        <div className="t-why-pill">A CHI CI RIVOLGIAMO</div>
        <h2>Per chi è pensata Nerva</h2>
        <div className="t-cards t-cards-3">
          <Link href="/how-it-works/" className="t-card t-audience-link">
            <IconSlot file="payments-target-1.svg" />
            <h3>Microimprese</h3>
            <p>Fatture, pagamenti, scadenze: gestisci tutto in un&apos;unica piattaforma.</p>
          </Link>
          <Link href="/how-it-works/" className="t-card t-audience-link">
            <IconSlot file="payments-target-2.svg" />
            <h3>PMI</h3>
            <p>Tieni sotto controllo i numeri chiave e pianifica la crescita della tua impresa.</p>
          </Link>
          <Link href="/accountants/" className="t-card t-audience-link">
            <IconSlot file="payments-target-3.svg" />
            <h3>Commercialisti</h3>
            <p>Ottimizza i tempi e migliora efficienza e redditività del tuo studio.</p>
          </Link>
        </div>
      </section>

      <section className="t-faq">
        <p className="t-eyebrow">DOMANDE FREQUENTI</p>
        <h2>Hai delle domande?</h2>
        <details open>
          <summary>Che tipi di pagamenti posso fare con Nerva?</summary>
          <p>
            Puoi pagare F24, bonifici singoli e massivi, stipendi, fornitori e contributi. Carichi un documento (fattura, cedolino, proforma, preventivo) e l&apos;AI compila il bonifico al posto tuo, oppure paghi direttamente dallo scadenzario.
          </p>
        </details>
        <details>
          <summary>Quanto costano i pagamenti su Nerva?</summary>
          <p>
            I pagamenti tramite Nerva non hanno commissioni. Serve il conto Nerva, incluso nella piattaforma, per disporre bonifici, pagare F24 e programmare i versamenti.
          </p>
        </details>
        <details>
          <summary>Come funziona il pagamento degli F24?</summary>
          <p>
            Carica il modello: l&apos;AI estrae i dati, tu controlli e confermi. Se hai un conto Nerva attivo, programmi il versamento e l&apos;F24 viene pagato in automatico alla scadenza.
          </p>
        </details>
        <details>
          <summary>Posso pagare più fornitori insieme?</summary>
          <p>
            Sì. Con il bonifico massivo selezioni i pagamenti che vuoi fare e procedi con un unico invio per tutti, senza ripetere ogni volta gli stessi passaggi.
          </p>
        </details>
        <details>
          <summary>I pagamenti sono sicuri?</summary>
          <p>
            Sì. Nerva opera tramite partner bancari autorizzati e ogni pagamento richiede la tua conferma. I dati sono protetti secondo gli standard di sicurezza del settore bancario.
          </p>
        </details>
      </section>

      <Cta />
    </main>
  );
}
