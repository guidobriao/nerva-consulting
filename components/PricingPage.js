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

const plans = [
  {
    title: 'Imprese neo costituite',
    desc: 'Per chi vuole gestire i flussi di cassa in modo semplice ed efficiente.',
    prefix: 'A partire da',
    price: '€69',
    unit: '/mese',
    cta: 'Prova ora',
    href: 'https://app.avren.it/login'
  },
  {
    title: 'PMI sotto 1M€ di fatturato',
    desc: 'Per chi ha maggiori volumi da monitorare e più conti da gestire.',
    prefix: 'A partire da',
    price: '€129',
    unit: '/mese',
    cta: 'Prova ora',
    href: 'https://app.avren.it/login'
  },
  {
    title: 'PMI sopra 1M€ di fatturato',
    desc: 'Un piano personalizzato sulle tue esigenze.',
    prefix: null,
    price: 'Su misura',
    unit: null,
    cta: 'Parla con noi',
    href: 'https://app.avren.it/login'
  }
];

const includedFeatures = [
  {
    code: '01 — RICONCILIAZIONE',
    title: 'Riconciliazione AI',
    desc: 'Nerva abbina da solo fatture e pagamenti sui tuoi conti, senza lavoro manuale.'
  },
  {
    code: '02 — TESORERIA',
    title: 'Cashflow e previsioni',
    desc: 'Saldi, movimenti e previsioni di cassa in tempo reale, su tutti i conti.'
  },
  {
    code: '03 — CATEGORIE',
    title: 'Categorizzazione automatica',
    desc: 'Ogni movimento viene classificato in automatico, con regole che imposti una volta sola.'
  },
  {
    code: '04 — FATTURAZIONE',
    title: 'Fatturazione elettronica',
    desc: 'Emetti e invii le fatture allo SdI direttamente dalla piattaforma'
  },
  {
    code: '05 — SCADENZARIO E F24',
    title: 'Scadenzario e F24',
    desc: 'Scadenze, F24 e pagamenti sempre sotto controllo, senza dimenticanze.'
  },
  {
    code: '06 — BANKING',
    title: 'Conto e carte aziendali',
    desc: 'Conto, carte e spese del team gestiti insieme al resto dell’amministrazione.'
  }
];

const addons = [
  {
    id: 'fatturazione-massiva',
    title: 'Fatturazione elettronica massiva',
    desc: 'Emetti e invii allo SdI centinaia di fatture in un’unica operazione.',
    file: 'prezzi-01-fatturazione-massiva.png'
  },
  {
    id: 'analisi-dati',
    title: 'Analisi dei dati finanziari',
    desc: 'Report e indicatori sempre aggiornati: ricavi, margini e cassa in un colpo d’occhio.',
    file: 'prezzi-02-analisi-dati.png'
  }
];

export default function PricingPage() {
  const [selectedAddons, setSelectedAddons] = useState({});

  function toggleAddon(id) {
    setSelectedAddons((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <main className="prc-page">
      <section className="prc-top">
        <div className="prc-top-inner">
          <span className="prc-pill">Piattaforma AI per imprese e commercialisti</span>
          <h1>Prezzi software <span>gestionale per PMI</span></h1>
          <p className="prc-sub">
            Soluzioni per imprese e studi di tutte le taglie e settori. Paghi in base alla dimensione aziendale. Nessun costo nascosto.
          </p>
          <div className="prc-trust">
            <span>Eccellente <strong>★★★★★</strong> ★ Trustpilot</span>
            <span>+5000 imprese clienti</span>
            <span>🇮🇹 100% Italiana</span>
          </div>

          <div className="prc-plans">
            {plans.map((p) => (
              <article className="prc-plan" key={p.title}>
                <h2>{p.title}</h2>
                <p className="prc-plan-desc">{p.desc}</p>
                {p.prefix && <span className="prc-prefix">{p.prefix}</span>}
                <div className="prc-price">
                  <strong>{p.price}</strong>
                  {p.unit && <span>{p.unit}</span>}
                </div>
                <Link className="button dark prc-plan-btn" href={p.href}>
                  {p.cta}
                </Link>
              </article>
            ))}
          </div>

          <p className="prc-billing-note">
            Prezzi validi per abbonamenti annuali, fatturati annualmente.
          </p>
        </div>
      </section>

      <section className="prc-features">
        <p className="prc-eyebrow">COSA FA NERVA</p>
        <h2>Amministrazione, finanza e contabilità in <span>un unico posto</span></h2>
        <p className="prc-sec-sub">
          Con Nerva puoi avere tutto integrato. Scegli tu quali funzionalità includere nel tuo piano.
        </p>

        <div className="prc-feat-grid">
          {includedFeatures.map((f) => (
            <article className="prc-feat-card" key={f.code}>
              <span className="prc-feat-code">{f.code}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </article>
          ))}
        </div>

        <div className="prc-center-cta">
          <Link className="button dark" href="https://app.avren.it/login">Prova ora</Link>
        </div>
      </section>

      <section className="prc-addons">
        <p className="prc-eyebrow">MODULI AGGIUNTIVI</p>
        <h2>Cosa puoi aggiungere al tuo <span>software gestionale Nerva</span></h2>
        <p className="prc-sec-sub">
          Integra al tuo piano delle funzionalità aggiuntive e rendi la tua esperienza in piattaforma ancora più completa.
        </p>

        <div className="prc-addon-grid">
          {addons.map((a) => {
            const added = Boolean(selectedAddons[a.id]);
            return (
              <article className="prc-addon-card" key={a.id}>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
                <Slot file={a.file} />
                <div className="prc-addon-footer">
                  <button
                    type="button"
                    className={`prc-add-btn ${added ? 'is-added' : ''}`}
                    onClick={() => toggleAddon(a.id)}
                  >
                    {added ? 'Aggiunto ✓' : 'Aggiungi'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="prc-accountant-banner">
        <div className="prc-banner-copy">
          <p className="prc-eyebrow prc-eyebrow-light">PER GLI STUDI</p>
          <h2>Sei un commercialista?</h2>
          <p>
            Hai bisogno più informazioni? Richiedi dettagli su piano e prezzi del nostro software AI di contabilità per commercialisti qui sotto.
          </p>
          <Link className="button prc-banner-btn" href="/accountants/">Scopri di più</Link>
        </div>
        <Slot file="prezzi-03-commercialista.png" />
      </section>

      <section className="p-faq">
        <p className="p-eyebrow">DOMANDE FREQUENTI</p>
        <h2>Domande sui prezzi</h2>
        <details open>
          <summary>Come sono divisi i piani?</summary>
          <p>
            I piani sono in base alla dimensione della tua impresa (fatturato): Micro, PMI e grande impresa. Le funzionalità sono le stesse in tutti; cambiano la capacità (utenti, movimenti, sedi) e il livello di assistenza.
          </p>
        </details>
        <details>
          <summary>Cosa cambia tra un piano e l&apos;altro?</summary>
          <p>
            Solo capacità e supporto: numero di utenti, movimenti al mese, sedi ed entità gestite, e il livello di assistenza (da email &amp; chat fino all&apos;account manager dedicato). Tutte le funzionalità di Nerva sono incluse ovunque.
          </p>
        </details>
        <details>
          <summary>Come funziona la prova gratuita?</summary>
          <p>
            Provi Nerva senza inserire la carta. Colleghi i conti, importi lo storico e usi la piattaforma: al termine il tuo referente ti propone il piano più adatto alla tua dimensione aziendale.
          </p>
        </details>
        <details>
          <summary>Posso cambiare piano se l&apos;impresa cresce?</summary>
          <p>
            Sì. Quando superi la soglia di fatturato o ti servono più utenti/sedi passi al piano superiore quando vuoi; la differenza viene riproporzionata sul ciclo di fatturazione successivo.
          </p>
        </details>
      </section>

      <section className="prc-final-cta">
        <h2>Libera tempo per la tua <span>impresa grazie all&apos;AI</span></h2>
        <p>Richiedi una prova gratuita senza impegno.</p>
        <div className="prc-trust">
          <span>Eccellente <strong>★★★★★</strong> ★ Trustpilot</span>
          <span>+5000 imprese clienti</span>
          <span>🇮🇹 100% Italiana</span>
        </div>
        <Link className="button dark" href="https://app.avren.it/login">Prova ora</Link>
      </section>
    </main>
  );
}
