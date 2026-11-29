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
    <section className="p-cta">
      <h2>Libera tempo per la tua impresa <span>grazie all&apos;AI</span></h2>
      <p>Richiedi una prova gratuita senza impegno.</p>
      <div className="p-cta-trust">
        <span>★ Eccellente <strong>Trustpilot</strong></span>
        <span>+5000 aziende clienti</span>
        <span>100% Italiana</span>
      </div>
      <Link className="button primary" href="https://app.avren.it/login">Prova ora</Link>
    </section>
  );
}

export default function PaymentsPage() {
  return (
    <main className="p-page">
      <section className="p-hero">
        <div className="p-hero-copy">
          <p className="p-eyebrow p-eyebrow-light">PAGAMENTI AZIENDALI</p>
          <h1>Fai tutti i pagamenti aziendali in un unico posto</h1>
          <p>Paga fornitori, F24 e bonifici massivi direttamente da Nerva, senza cambiare conto e senza costi aggiuntivi.</p>
          <div className="p-hero-actions">
            <Link className="button primary" href="https://app.avren.it/login">Prova ora</Link>
            <a className="button p-btn-ghost" href="#come-funziona">Come funziona</a>
          </div>
        </div>
        <Slot file="pagamenti-01-hero.png" />
      </section>

      <div className="p-intro-head" id="come-funziona">
        <p className="p-eyebrow">LA PIATTAFORMA</p>
        <h2>Che tipo di pagamenti puoi fare con Nerva</h2>
      </div>

      <section className="p-section">
        <div className="p-copy">
          <p className="p-eyebrow">01 — F24</p>
          <h2>Pagamenti F24 automatici</h2>
          <p>Paga i tuoi F24 online con Nerva: l&apos;AI estrae i dati in automatico e paghi tutto in un clic. Disponibile con il conto Nerva, programmi il versamento e ci pensiamo noi alla scadenza.</p>
        </div>
        <Slot file="pagamenti-02-f24.png" />
      </section>

      <section className="p-section p-flip">
        <div className="p-copy">
          <p className="p-eyebrow">02 — DA PDF</p>
          <h2>Pagamenti da PDF</h2>
          <p>Carica un documento da pagare (fattura, cedolino, proforma, preventivo): l&apos;AI legge beneficiario, IBAN e importo e compila il bonifico al posto tuo. Tu controlli e confermi.</p>
        </div>
        <Slot file="pagamenti-03-pdf.png" />
      </section>

      <section className="p-section">
        <div className="p-copy">
          <p className="p-eyebrow">03 — BONIFICI</p>
          <h2>Bonifici singoli o massivi</h2>
          <p>Disponi un singolo bonifico oppure seleziona i pagamenti che vuoi fare e procedi con un unico invio per tutti. Ideale per pagare più fornitori insieme, senza ripetere ogni volta gli stessi passaggi.</p>
        </div>
        <Slot file="pagamenti-04-bonifici.png" />
      </section>

      <section className="p-section p-flip">
        <div className="p-copy">
          <p className="p-eyebrow">04 — SCADENZARIO</p>
          <h2>Pagamenti da scadenzario in un clic</h2>
          <p>Registri nello scadenzario F24, bonifici fornitori, stipendi e contributi, anche come ricorrenze, che tornano in lista da sole. Una sola vista con importi, date e stato: sai cosa esce e quando. Il pagamento degli F24 è incluso con il conto Nerva.</p>
        </div>
        <Slot file="pagamenti-05-scadenzario.png" />
      </section>

      <section className="p-why">
        <p className="p-eyebrow">PERCHÉ NERVA</p>
        <h2>Perché fare i pagamenti da Nerva</h2>
        <div className="p-cards p-cards-2">
          <div className="p-card p-card-dark">
            <h3>Non serve cambiare conto</h3>
            <p>Paghi dai conti che già usi, senza aprirne di nuovi. Colleghi le tue banche e disponi bonifici direttamente da Nerva.</p>
            <span className="p-badge-outline">0€ di commissioni aggiuntive</span>
          </div>
          <div className="p-card p-card-soft">
            <h3>Risparmi tempo su ogni pagamento</h3>
            <p>Paghi i fornitori più in fretta: niente IBAN e importi da ricopiare da un programma all&apos;altro o dal PDF della fattura.</p>
          </div>
          <div className="p-card">
            <h3>Transazioni sicure</h3>
            <p>Lo stesso livello di sicurezza della tua banca, con autorizzazione forte e connessione PSD2.</p>
          </div>
          <div className="p-card">
            <h3>Eviti errori</h3>
            <p>Beneficiario, IBAN e importo si compilano da soli dalla fattura, con riconciliazione automatica.</p>
          </div>
        </div>
      </section>

      <section className="p-audience">
        <p className="p-eyebrow p-eyebrow-light">A CHI CI RIVOLGIAMO</p>
        <h2>Per chi è pensata Nerva</h2>
        <div className="p-cards p-cards-4">
          <div className="p-card p-card-glass">
            <h3>Microimprese</h3>
            <p>Fatture, pagamenti, scadenze: gestisci tutto in un&apos;unica piattaforma.</p>
          </div>
          <div className="p-card p-card-glass">
            <h3>PMI</h3>
            <p>Tieni sotto controllo i numeri chiave e pianifica la crescita della tua azienda.</p>
          </div>
          <div className="p-card p-card-glass">
            <h3>Commercialisti</h3>
            <p>Ottimizza i tempi e migliora efficienza e redditività del tuo studio.</p>
          </div>
          <div className="p-card p-card-glass">
            <h3>Partner</h3>
            <p>Arricchisci la tua offerta e aggiungi una nuova fonte di ricavi.</p>
          </div>
        </div>
      </section>

      <section className="p-faq">
        <p className="p-eyebrow">DOMANDE FREQUENTI</p>
        <h2>Hai delle domande?</h2>
        <details open>
          <summary>Che tipi di pagamenti posso fare con Nerva?</summary>
          <p>Puoi pagare F24, bonifici singoli e massivi, stipendi, fornitori e contributi. Carichi un documento (fattura, cedolino, proforma, preventivo) e l&apos;AI compila il bonifico al posto tuo, oppure paghi direttamente dallo scadenzario.</p>
        </details>
        <details>
          <summary>Quanto costano i pagamenti su Nerva?</summary>
          <p>I pagamenti tramite Nerva non hanno commissioni. Serve il conto Nerva, incluso nella piattaforma, per disporre bonifici, pagare F24 e programmare i versamenti.</p>
        </details>
        <details>
          <summary>Come funziona il pagamento degli F24?</summary>
          <p>Carica il modello: l&apos;AI estrae i dati, tu controlli e confermi. Se hai un conto Nerva attivo, programmi il versamento e l&apos;F24 viene pagato in automatico alla scadenza.</p>
        </details>
        <details>
          <summary>Posso pagare più fornitori insieme?</summary>
          <p>Sì. Con il bonifico massivo selezioni i pagamenti che vuoi fare e procedi con un unico invio per tutti, senza ripetere ogni volta gli stessi passaggi.</p>
        </details>
        <details>
          <summary>I pagamenti sono sicuri?</summary>
          <p>Sì. Nerva opera tramite partner bancari autorizzati e ogni pagamento richiede la tua conferma. I dati sono protetti secondo gli standard di sicurezza del settore bancario.</p>
        </details>
      </section>

      <Cta />
    </main>
  );
}
