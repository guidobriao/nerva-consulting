'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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

const aiSlides = [
  [
    {
      tag: 'DOCUMENTI',
      title: 'Crea preventivi e DDT',
      desc: 'Crea preventivi e trasformali in fattura con un clic, ed emetti documenti di trasporto direttamente su Nerva.',
      file: 'fatturazione-ai-preventivi-ddt.png'
    },
    {
      tag: 'SOLLECITI',
      title: 'Invia solleciti automatici',
      desc: "Fatture in ritardo? Grazie all'AI i solleciti di pagamento partono in automatico direttamente da Nerva.",
      file: 'fatturazione-ai-solleciti.png'
    },
    {
      tag: 'AI',
      title: 'Autofatture da PDF',
      desc: 'Carica un PDF di un fornitore estero e Nerva genera in automatico l’autofattura in reverse charge, pronta da inviare.',
      file: 'fatturazione-ai-autofatture.png'
    }
  ],
  [
    {
      tag: 'COMMERCIALISTA',
      title: 'Condividi con il tuo commercialista',
      desc: 'Condividi le informazioni chiave con il tuo commercialista e tienilo sempre aggiornato sulla situazione della tua azienda.',
      file: 'fatturazione-ai-commercialista.png'
    },
    {
      tag: 'CLIENTI',
      title: 'Invia la copia di cortesia in automatico',
      desc: 'Con la fatturazione di Nerva puoi impostare l’invio di una copia di cortesia della fattura in un clic.',
      file: 'fatturazione-ai-copia-cortesia.png'
    },
    {
      tag: 'ANAGRAFICHE',
      title: 'Scarica le anagrafiche dei tuoi clienti',
      desc: 'Tu inserisci i codici fiscali e le partite IVA, noi li verifichiamo automaticamente con i dati ufficiali della Camera di Commercio.',
      file: 'fatturazione-ai-anagrafiche.png'
    }
  ]
];

export default function InvoicingPage() {
  const [slideIdx, setSlideIdx] = useState(0);

  return (
    <main className="f-page">
      <section className="f-hero">
        <div className="f-hero-copy">
          <p className="f-eyebrow f-eyebrow-light">AZIENDA / FATTURAZIONE</p>
          <span className="f-hero-pill">Software di fatturazione elettronica</span>
          <h1>Tieni le fatture aziendali in ordine in un unico posto</h1>
          <p>Hai tutto quello che ti serve per la fatturazione direttamente su Nerva.</p>
          <div className="f-hero-actions">
            <Link className="button primary" href="https://app.avren.it/login">Prova ora</Link>
            <a className="button f-btn-ghost" href="#come-funziona">Come funziona</a>
          </div>
        </div>
        <Slot file="fatturazione-01-hero.png" />
      </section>

      <section className="f-why">
        <p className="f-eyebrow">PERCHÉ NERVA</p>
        <h2>Perché scegliere Nerva per la fatturazione aziendale</h2>
        <div className="f-cards f-cards-4">
          <div className="f-card">
            <h3>Tutto in un unico posto</h3>
            <p>Con Nerva non devi più saltare da uno strumento all&apos;altro: gestisci conti, fatture, scadenze e pagamenti in un&apos;unica piattaforma.</p>
          </div>
          <div className="f-card">
            <h3>Supporto e assistenza a 360°</h3>
            <p>Hai un team di supporto italiano sempre disponibile per aiutarti quando serve, davvero.</p>
          </div>
          <div className="f-card">
            <h3>Semplice e veloce da usare</h3>
            <p>Nerva è intuitivo e facile da usare per tutti: non serve il supporto di tecnici né lunghe configurazioni.</p>
          </div>
          <div className="f-card">
            <h3>Dati sempre aggiornati</h3>
            <p>Si collega direttamente ai tuoi conti e al cassetto fiscale, così hai una visione completa dei dati aziendali.</p>
          </div>
        </div>
      </section>

      <div className="f-intro-head" id="come-funziona">
        <p className="f-eyebrow">COME FUNZIONA</p>
        <h2>Fatturazione elettronica automatizzata</h2>
      </div>

      <section className="f-section">
        <div className="f-copy">
          <p className="f-eyebrow">01 — CASSETTO FISCALE</p>
          <h2>Collega il tuo cassetto fiscale</h2>
          <p>Nerva è titolare del canale accreditato ministeriale presso l&apos;Agenzia delle Entrate per l&apos;invio di fatture elettroniche.</p>
        </div>
        <Slot file="fatturazione-02-cassetto.png" />
      </section>

      <section className="f-section f-flip">
        <div className="f-copy">
          <p className="f-eyebrow">02 — RICONCILIAZIONE AUTOMATICA</p>
          <h2>Abbina movimenti a fatture</h2>
          <p>Con Nerva, l&apos;AI abbina movimenti bancari e fatture in automatico, così risparmi tempo ed eviti errori.</p>
        </div>
        <Slot file="fatturazione-03-riconciliazione.png" />
      </section>

      <section className="f-section">
        <div className="f-copy">
          <p className="f-eyebrow">03 — IMPORT</p>
          <h2>Importa fatture in formato XML</h2>
          <p>Importa lo storico dal tuo gestionale attuale su Nerva senza perdere nessun dato importante per la tua azienda.</p>
        </div>
        <Slot file="fatturazione-04-xml.png" />
      </section>

      <section className="f-ai-block">
        <div className="f-ai-header">
          <div>
            <p className="f-eyebrow">PIATTAFORMA AI</p>
            <h2>Fai tutto dentro Nerva</h2>
          </div>
          <div className="f-carousel-controls">
            <button
              type="button"
              aria-label="Schede precedenti"
              className="f-icon-btn"
              onClick={() => setSlideIdx((prev) => (prev === 0 ? aiSlides.length - 1 : prev - 1))}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Schede successive"
              className="f-icon-btn"
              onClick={() => setSlideIdx((prev) => (prev + 1) % aiSlides.length)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="f-cards f-cards-3">
          {aiSlides[slideIdx].map((card) => (
            <article className="f-ai-card" key={card.title}>
              <p className="f-eyebrow">{card.tag}</p>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <Slot file={card.file} />
            </article>
          ))}
        </div>
      </section>

      <section className="f-audience">
        <p className="f-eyebrow f-eyebrow-light">A CHI CI RIVOLGIAMO</p>
        <h2>Una tesoreria per ogni realtà</h2>
        <div className="f-cards f-cards-4">
          <div className="f-card f-card-glass">
            <h3>Microimprese</h3>
            <p>Fatture, pagamenti, scadenze: gestisci tutto in un&apos;unica piattaforma.</p>
          </div>
          <div className="f-card f-card-glass">
            <h3>PMI</h3>
            <p>Tieni sotto controllo i numeri chiave e pianifica la crescita della tua azienda.</p>
          </div>
          <div className="f-card f-card-glass">
            <h3>Commercialisti</h3>
            <p>Ottimizza i tempi e migliora efficienza e redditività del tuo studio.</p>
          </div>
          <div className="f-card f-card-glass">
            <h3>Partner</h3>
            <p>Arricchisci la tua offerta e aggiungi una nuova fonte di ricavi.</p>
          </div>
        </div>
      </section>

      <section className="p-faq">
        <p className="p-eyebrow">DOMANDE FREQUENTI</p>
        <h2>Hai delle domande?</h2>
        <details open>
          <summary>Come collego il cassetto fiscale a Nerva?</summary>
          <p>Colleghi il cassetto fiscale dell&apos;Agenzia delle Entrate in pochi clic tramite delega: da quel momento le fatture emesse e ricevute arrivano in automatico in Nerva, senza dover scaricare o caricare nulla manualmente.</p>
        </details>
        <details>
          <summary>Posso importare fatture da file XML?</summary>
          <p>Sì. Puoi trascinare in Nerva i file XML (anche firmati P7M): la piattaforma li legge, estrae imponibile, IVA e totale e registra la fattura correttamente. Vale sia per le fatture emesse che per quelle ricevute.</p>
        </details>
        <details>
          <summary>Come funziona la riconciliazione tra fatture e movimenti?</summary>
          <p>Nerva abbina in automatico ogni fattura al pagamento corrispondente sui conti collegati, grazie all&apos;AI. Vedi subito cosa è stato incassato, cosa è ancora aperto e cosa va sollecitato, senza controlli manuali.</p>
        </details>
        <details>
          <summary>Nerva invia le fatture allo SdI?</summary>
          <p>Sì. Crei la fattura, Nerva calcola imponibile e IVA e la invia allo SdI (Sistema di Interscambio) per te. Ricevi gli aggiornamenti sullo stato di consegna direttamente in piattaforma.</p>
        </details>
        <details>
          <summary>Le fatture sono conservate a norma?</summary>
          <p>Sì. La conservazione sostitutiva a norma per 10 anni è inclusa: le tue fatture elettroniche sono archiviate in modo sicuro e sempre recuperabili, e il commercialista trova tutto già pronto.</p>
        </details>
      </section>

      <Cta />
    </main>
  );
}
