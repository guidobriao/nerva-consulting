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

const fiscalTools = [
  {
    id: 'iva-trimestrale',
    title: 'Calcolatore Iva trimestrale',
    desc: 'Calcola la liquidazione IVA del trimestre, l’importo da versare con F24 e la scadenza.',
    file: 'tools-01-iva-trimestrale.png',
    tone: 'soft',
    href: '/demo/'
  },
  {
    id: 'ravvedimento-operoso',
    title: 'Calcolatore ravvedimento operoso',
    desc: 'Calcola la sanzione ridotta e gli interessi per il ritardo, con i codici tributo per l’F24.',
    file: 'tools-02-ravvedimento-operoso.png',
    tone: 'violet',
    href: '/demo/'
  },
  {
    id: 'scadenzario-fiscale',
    title: 'Scadenzario fiscale interattivo',
    desc: 'Calcola la liquidazione IVA del trimestre, l’importo da versare con F24 e la scadenza.',
    file: 'tools-03-scadenzario-fiscale.png',
    tone: 'blue',
    href: '/demo/'
  },
  {
    id: 'interessi-moratori',
    title: 'Calcolatore interessi moratori',
    desc: 'Calcola la sanzione ridotta e gli interessi per il ritardo, con i codici tributo per l’F24.',
    file: 'tools-04-interessi-moratori.png',
    tone: 'violet',
    href: '/demo/'
  },
  {
    id: 'simulatore-ires-irap-2026',
    title: 'Simulatore Ires e Irap 2026',
    desc: 'Calcola la liquidazione IVA del trimestre, l’importo da versare con F24 e la scadenza.',
    file: 'tools-05-simulatore-ires-irap.png',
    tone: 'soft',
    href: '/demo/'
  }
];

export default function ToolsPage() {
  const [selectedTool, setSelectedTool] = useState(null);

  return (
    <main className="tls-page">
      <section className="tls-hero">
        <div className="tls-hero-inner">
          <span className="tls-pill">Strumenti fiscali</span>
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
          {fiscalTools.map((tool) => (
            <article className="tls-card" key={tool.id}>
              <div className={`tls-card-media tls-tone-${tool.tone}`}>
                <Slot file={tool.file} />
              </div>
              <div className="tls-card-body">
                <h2>{tool.title}</h2>
                <p>{tool.desc}</p>
                <div className="tls-card-footer">
                  <button
                    type="button"
                    className="tls-try-link"
                    onClick={() => setSelectedTool(tool)}
                  >
                    Provalo →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {selectedTool && (
          <div className="tls-preview-modal" role="dialog" aria-label={selectedTool.title}>
            <div className="tls-preview-box">
              <div className="tls-preview-top">
                <span className="tls-pill">Strumento gratuito Nerva</span>
                <button
                  type="button"
                  className="tls-close-btn"
                  aria-label="Chiudi anteprima"
                  onClick={() => setSelectedTool(null)}
                >
                  ✕
                </button>
              </div>
              <h3>{selectedTool.title}</h3>
              <p>{selectedTool.desc}</p>
              <div className="tls-preview-actions">
                <Link href={selectedTool.href} className="button dark">
                  Apri in Nerva
                </Link>
                <button
                  type="button"
                  className="button"
                  onClick={() => setSelectedTool(null)}
                >
                  Chiudi
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
