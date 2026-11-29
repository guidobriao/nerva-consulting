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

const steps = [
  {
    n: '01',
    title: 'Compila il form',
    desc: 'Pochi dati per raccontarci la tua idea. Ci pensiamo noi a richiamarti.'
  },
  {
    n: '02',
    title: 'Consulenza gratuita',
    desc: "Una prima telefonata con il nostro team per capire le tue esigenze; quando accetti l'offerta, parli con il commercialista partner per la forma giuridica giusta."
  },
  {
    n: '03',
    title: 'Ti seguiamo passo dopo passo',
    desc: 'Costituzione con il notaio e tutta la burocrazia, gestite da noi. Tu resti aggiornato, senza pensieri.'
  },
  {
    n: '04',
    title: 'Avvio attività',
    desc: 'La tua azienda è operativa: conto e fatturazione pronti per la prima fattura.'
  }
];

export default function CompanySetupPage() {
  return (
    <main className="ap-page">
      <section className="ap-hero">
        <div className="ap-hero-copy">
          <span className="ap-hero-pill">Apertura nuove aziende in Italia</span>
          <h1>Apri la tua azienda <span>senza pensieri</span></h1>
          <p>Hai un commercialista dedicato, l&apos;assistenza di un notaio e il software Nerva per fatturare e incassare da subito. 100% supporto dedicato e zero burocrazia.</p>
          <div className="ap-hero-actions">
            <a className="button primary" href="#preventivo">Richiedi un preventivo gratuito</a>
          </div>
          <div className="ap-hero-trust">
            <span>★ Eccellente <strong>Trustpilot</strong></span>
            <span>+5000 aziende clienti</span>
            <span>100% Italiana</span>
          </div>
        </div>
        <Slot file="apertura-01-hero.png" />
      </section>

      <section className="ap-include">
        <p className="ap-eyebrow">COSA INCLUDE IL SERVIZIO</p>
        <h2>Le 3 cose che ti servono, <span>in un unico servizio completo</span></h2>
        <div className="ap-cards-3">
          <article className="ap-card">
            <h3>Commercialista partner</h3>
            <p>Non un call center: un professionista vero, dedicato alla tua apertura, che ti guida nella scelta della forma giuridica e ti segue anche nei casi particolari.</p>
          </article>
          <article className="ap-card">
            <h3>Assistenza notarile</h3>
            <p>Curiamo la costituzione con il notaio in ogni passaggio. Se hai già un notaio di fiducia, presentacelo e avvieremo la pratica insieme.</p>
          </article>
          <article className="ap-card">
            <h3>Conto aziendale e software di fatturazione</h3>
            <p>Fatturazione e conto corrente pronti dal primo giorno, in una versione mirata all&apos;avvio: quello che ti serve per fatturare e incassare subito, senza pagare per un gestionale completo che ancora non ti serve.</p>
          </article>
        </div>
      </section>

      <section className="ap-steps">
        <p className="ap-eyebrow">COME FUNZIONA</p>
        <h2>Quattro passi, <span>zero pensieri</span></h2>
        <p className="ap-sub">Un percorso chiaro dall&apos;inizio alla fine. Sai sempre a che punto sei e chi hai al tuo fianco.</p>
        <div className="ap-steps-grid">
          {steps.map((s) => (
            <article className="ap-step" key={s.n}>
              <span className="ap-step-badge">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
        <div className="ap-center-cta">
          <Link className="button dark" href="https://app.avren.it/login">Prenota una consulenza gratuita</Link>
        </div>
      </section>

      <section className="ap-better">
        <p className="ap-eyebrow ap-eyebrow-light">PERCHÉ NERVA</p>
        <h2>Il meglio dei due mondi: veloci e digitali, ma sempre attenti e disponibili</h2>
        <p className="ap-better-sub">La semplicità di un servizio online potenziato dall&apos;AI, unita a un supporto reale e su misura che i servizi standard non offrono e competenza sul contesto amministrativo, finanziario e fiscale italiano.</p>
        <div className="ap-cards-2">
          <article className="ap-glass">
            <h3>Digitale, veloce, intuitivo</h3>
            <p>Tutto online e da remoto: niente email da rincorrere, niente Excel, niente code agli sportelli. Un processo smart, contro la lentezza dei metodi tradizionali.</p>
          </article>
          <article className="ap-glass">
            <h3>Supporto concreto e su misura</h3>
            <p>Un commercialista partner vero, raggiungibile via mail, telefono e WhatsApp, che segue anche i casi particolari, cosa che i servizi digitali standard, focalizzati solo sull&apos;apertura, non offrono.</p>
          </article>
          <article className="ap-glass">
            <h3>Specificità italiana</h3>
            <p>Un processo tarato sulle regole, i tempi e le prassi notarili e fiscali italiane. Non una procedura generica adattata da un altro Paese.</p>
          </article>
          <article className="ap-glass">
            <h3>L&apos;AI al servizio del cliente</h3>
            <p>Usiamo l&apos;AI per velocizzare le pratiche e ridurre gli errori, così il commercialista ha più tempo per la parte umana e consulenziale del rapporto con te.</p>
          </article>
        </div>
      </section>

      <section className="ap-timing">
        <div className="ap-timing-copy">
          <p className="ap-eyebrow">TEMPISTICHE</p>
          <h2>Operativo prima, senza scorciatoie</h2>
          <p>Circa 10 giorni per le partite IVA e circa 30 giorni per le società, dove servono i tempi dell&apos;atto notarile. I tempi reali dipendono dalla tua situazione: te li diciamo con chiarezza fin dalla consulenza.</p>
        </div>
        <div className="ap-timing-cards">
          <div className="ap-metric">
            <span>Partite IVA, attivi in</span>
            <strong>~10 <em>giorni</em></strong>
          </div>
          <div className="ap-metric">
            <span>Società, attive in</span>
            <strong>~30 <em>giorni</em></strong>
          </div>
        </div>
      </section>

      <section className="ap-moment">
        <div className="ap-moment-copy">
          <p className="ap-eyebrow">UN MOMENTO IMPORTANTE</p>
          <h2>È normale prendersi del tempo prima di decidere</h2>
          <p>Aprire un&apos;azienda è una scelta importante, che tocca la vita e non solo i conti. Se hai dei dubbi, va bene così: siamo qui anche per quelli. Prenota una chiamata, senza impegno e raccontaci il tuo progetto imprenditoriale.</p>
          <Link className="button dark" href="https://app.avren.it/login">Prenota una consulenza gratuita</Link>
        </div>
        <Slot file="apertura-02-decisione.png" />
      </section>

      <section className="ap-quote" id="preventivo">
        <div className="ap-quote-left">
          <h2>Parliamo della tua idea, <span>senza impegno</span></h2>
          <p>Raccontaci il tuo progetto imprenditoriale: ti ricontattiamo nei prossimi giorni per capire insieme come possiamo supportarti.</p>
          <div className="ap-quote-trust">
            <span>★ Eccellente <strong>Trustpilot</strong></span>
            <span>+5000 aziende clienti</span>
            <span>100% Italiana</span>
          </div>
        </div>
        <div className="ap-quote-box">
          <h3>Richiedi il tuo preventivo</h3>
          <p>Rispondi a poche domande sul tuo progetto: ti ricontattiamo nei prossimi giorni per capire insieme come supportarti.</p>
          <Link className="button dark" href="https://app.avren.it/login">Richiedi un preventivo gratuito</Link>
        </div>
      </section>

      <section className="p-faq">
        <p className="p-eyebrow">DOMANDE FREQUENTI</p>
        <h2>Hai delle domande?</h2>
        <details open>
          <summary>Quanto costa aprire un&apos;azienda con Nerva?</summary>
          <p>Il costo dipende dalla forma giuridica che scegli e dai passaggi notarili necessari. Durante la consulenza gratuita ti diamo un preventivo chiaro, senza costi nascosti.</p>
        </details>
        <details>
          <summary>Quanto tempo serve per aprire?</summary>
          <p>Nei casi più lineari, in media entro 10 giorni dalla tua richiesta sei dal notaio per l&apos;atto, contro il quasi mese della media di mercato. I tempi reali dipendono dalla tua situazione: te li diciamo con chiarezza fin dalla consulenza.</p>
        </details>
        <details>
          <summary>Devo avere già un notaio?</summary>
          <p>No. Curiamo noi l&apos;assistenza notarile per la costituzione. Se però hai già un notaio di fiducia, va benissimo il tuo: ci coordiniamo con lui o lei.</p>
        </details>
        <details>
          <summary>Che differenza c&apos;è con i servizi di apertura online?</summary>
          <p>I servizi digitali standard sono efficienti solo sull&apos;apertura. Noi aggiungiamo un commercialista partner vero che ti segue anche nei casi particolari e dopo la costituzione, con la specificità delle regole italiane.</p>
        </details>
        <details>
          <summary>Cosa succede dopo l&apos;apertura?</summary>
          <p>Ci occupiamo della burocrazia post-atto fino alla tua prima fattura e ti diamo strumenti pratici (glossario, guida al cashflow). Con Nerva hai anche fatturazione e conto pronti dal primo giorno.</p>
        </details>
        <details>
          <summary>Quali attività si possono aprire e gestire con Nerva?</summary>
          <p>Puoi aprire e gestire tutte le principali forme di attività: partite IVA personali, ditte individuali e società.</p>
        </details>
        <details>
          <summary>Il software Nerva è un gestionale completo?</summary>
          <p>In fase di avvio ti diamo una versione mirata: fatturazione e conto corrente, quello che serve per partire senza pagare per funzioni che ancora non ti servono. Potrai estenderlo quando l&apos;attività cresce.</p>
        </details>
      </section>

      <Cta />
    </main>
  );
}
