'use client';

import { showComingSoonTools } from '@/config/tools';

function IconSlot({ file }) {
  return (
    <span className="tls-icon-slot" aria-hidden="true">
      <span>public/assets/icons/{file}</span>
    </span>
  );
}

function Slot({ file }) {
  return (
    <div className="img-slot">
      <span>public/assets/images/{file}</span>
    </div>
  );
}

const fiscalTools = [
  {
    id: 'iva-trimestrale',
    title: 'Calcolatore Iva trimestrale',
    desc: 'Calcola la liquidazione IVA del trimestre, l’importo da versare con F24 e la scadenza.',
    file: 'tools-01-iva-trimestrale.png',
    tone: 'soft'
  },
  {
    id: 'ravvedimento-operoso',
    title: 'Calcolatore ravvedimento operoso',
    desc: 'Calcola la sanzione ridotta e gli interessi per il ritardo, con i codici tributo per l’F24.',
    file: 'tools-02-ravvedimento-operoso.png',
    tone: 'violet'
  },
  {
    id: 'scadenzario-fiscale',
    title: 'Scadenzario fiscale interattivo',
    desc: 'Calcola la liquidazione IVA del trimestre, l’importo da versare con F24 e la scadenza.',
    file: 'tools-03-scadenzario-fiscale.png',
    tone: 'blue'
  },
  {
    id: 'interessi-moratori',
    title: 'Calcolatore interessi moratori',
    desc: 'Calcola la sanzione ridotta e gli interessi per il ritardo, con i codici tributo per l’F24.',
    file: 'tools-04-interessi-moratori.png',
    tone: 'violet'
  },
  {
    id: 'simulatore-ires-irap-2026',
    title: 'Simulatore Ires e Irap 2026',
    desc: 'Calcola la liquidazione IVA del trimestre, l’importo da versare con F24 e la scadenza.',
    file: 'tools-05-simulatore-ires-irap.png',
    tone: 'soft'
  }
];

// Card del tool open source di replica dei paper quantitativi: è l'unica card
// senza "Coming soon", quindi viene mostrata per prima.
const xPost = {
  id: 'alpha-assay-x-post',
  title: 'Alpha-assay, la replica dei paper quant è open source',
  headline: "L'AI può automatizzare la replica di paper quant? 🧪",
  desc: 'Un tool open source nato da un’idea di Ken Griffin: riproduce i risultati di un paper quantitativo, verifica data leakage e robustezza, esegue validazioni out-of-sample e genera repliche ed estensioni.',
  file: 'tools-06-alpha-assay-x-post.png',
  tone: 'blue',
  href: 'https://github.com/guidobriao/alpha-assay'
};

const xPostBullets = [
  'Riproduce i risultati del paper',
  'Controlla data leakage e robustezza',
  'Esegue validazione out-of-sample',
  'Genera repliche ed estensioni'
];

export default function ToolsPage() {
  const visibleFiscalTools = showComingSoonTools ? fiscalTools : [];

  return (
    <main className="tls-page">
      <section className="tls-hero">
        <div className="tls-hero-inner">
          <div className="tls-hero-badge">
            <IconSlot file="hero-tools.svg" />
            <span className="tls-pill">Strumenti fiscali</span>
          </div>
          <h1>
            Strumenti gratuiti per la gestione <span>fiscale e finanziaria</span>
          </h1>
          <p>
            Strumenti di calcolo affidabili per IVA, scadenze e adempimenti fiscali. Gratuiti a supporto di imprese e professionisti.
          </p>
        </div>
      </section>

      <section className="tls-grid-section">
        <div className="tls-grid">
          <article className="tls-card tls-card-x" key={xPost.id}>
            <div className={`tls-card-media tls-tone-${xPost.tone}`}>
              <Slot file={xPost.file} />
            </div>
            <div className="tls-card-body">
              <h2>{xPost.headline}</h2>
              <p>{xPost.title}</p>
              <ul className="tls-x-list">
                {xPostBullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>{xPost.desc}</p>
              <div className="tls-card-footer">
                <a
                  className="tls-try-link"
                  href={xPost.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
          </article>

          {visibleFiscalTools.map((tool) => (
            <article className="tls-card tls-card-soon" key={tool.id}>
              <div className={`tls-card-media tls-tone-${tool.tone}`}>
                <Slot file={tool.file} />
                <span className="tls-soon-badge">Coming soon</span>
              </div>
              <div className="tls-card-body">
                <h2>{tool.title}</h2>
                <p>{tool.desc}</p>
                <div className="tls-card-footer">
                  <span className="tls-soon-note">In arrivo</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
