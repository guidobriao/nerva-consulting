'use client';

import { showComingSoonTools } from '@/config/tools';
import { useSite } from './SiteProvider';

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

// Condivisi tra le lingue: solo la parte testuale cambia.
const FISCAL_TOOLS = [
  { id: 'iva-trimestrale', file: 'tools-01-iva-trimestrale.png', tone: 'soft' },
  { id: 'ravvedimento-operoso', file: 'tools-02-ravvedimento-operoso.png', tone: 'violet' },
  { id: 'scadenzario-fiscale', file: 'tools-03-scadenzario-fiscale.png', tone: 'blue' },
  { id: 'interessi-moratori', file: 'tools-04-interessi-moratori.png', tone: 'violet' },
  { id: 'simulatore-ires-irap-2026', file: 'tools-05-simulatore-ires-irap.png', tone: 'soft' }
];

// Card del tool open source di replica dei paper quantitativi: è l'unica card
// senza "Coming soon", quindi viene mostrata per prima.
const X_POST = {
  id: 'alpha-assay-x-post',
  file: 'tools-06-alpha-assay-x-post.png',
  tone: 'blue',
  href: 'https://github.com/guidobriao/alpha-assay'
};

const COPY = {
  it: {
    pill: 'Strumenti fiscali',
    heroTitleLead: 'Strumenti gratuiti per la gestione ',
    heroTitleHighlight: 'fiscale e finanziaria',
    heroLead:
      'Strumenti di calcolo affidabili per IVA, scadenze e adempimenti fiscali. Gratuiti a supporto di imprese e professionisti.',
    soonBadge: 'Coming soon',
    soonNote: 'In arrivo',
    fiscalTools: [
      {
        title: 'Calcolatore Iva trimestrale',
        desc: 'Calcola la liquidazione IVA del trimestre, l’importo da versare con F24 e la scadenza.'
      },
      {
        title: 'Calcolatore ravvedimento operoso',
        desc: 'Calcola la sanzione ridotta e gli interessi per il ritardo, con i codici tributo per l’F24.'
      },
      {
        title: 'Scadenzario fiscale interattivo',
        desc: 'Calcola la liquidazione IVA del trimestre, l’importo da versare con F24 e la scadenza.'
      },
      {
        title: 'Calcolatore interessi moratori',
        desc: 'Calcola la sanzione ridotta e gli interessi per il ritardo, con i codici tributo per l’F24.'
      },
      {
        title: 'Simulatore Ires e Irap 2026',
        desc: 'Calcola la liquidazione IVA del trimestre, l’importo da versare con F24 e la scadenza.'
      }
    ],
    xPost: {
      headline: "L'AI può automatizzare la replica di paper quant? 🧪",
      title: 'Alpha-assay, la replica dei paper quant è open source',
      bullets: [
        'Riproduce i risultati del paper',
        'Controlla data leakage e robustezza',
        'Esegue validazione out-of-sample',
        'Genera repliche ed estensioni'
      ],
      desc: 'Un tool open source nato da un’idea di Ken Griffin: riproduce i risultati di un paper quantitativo, verifica data leakage e robustezza, esegue validazioni out-of-sample e genera repliche ed estensioni.'
    }
  },
  en: {
    pill: 'Tax tools',
    heroTitleLead: 'Free tools for your ',
    heroTitleHighlight: 'tax and financial management',
    heroLead:
      'Reliable calculation tools for VAT, deadlines and tax filings. Free for businesses and professionals.',
    soonBadge: 'Coming soon',
    soonNote: 'Coming soon',
    fiscalTools: [
      {
        title: 'Quarterly VAT calculator',
        desc: 'Computes the quarter VAT settlement, the amount due with the F24 form and the deadline.'
      },
      {
        title: 'Penalty relief (ravvedimento) calculator',
        desc: 'Computes the reduced penalty and late-payment interest, with the tax codes for the F24 form.'
      },
      {
        title: 'Interactive tax deadline tracker',
        desc: 'Computes the quarter VAT settlement, the amount due with the F24 form and the deadline.'
      },
      {
        title: 'Late-payment interest calculator',
        desc: 'Computes the reduced penalty and late-payment interest, with the tax codes for the F24 form.'
      },
      {
        title: 'IRES and IRAP 2026 simulator',
        desc: 'Computes the quarter VAT settlement, the amount due with the F24 form and the deadline.'
      }
    ],
    xPost: {
      headline: 'Can AI automate quant paper replication? 🧪',
      title: 'Alpha-assay, quant paper replication is open source',
      bullets: [
        'Reproduces the paper results',
        'Checks for data leakage and robustness',
        'Runs out-of-sample validation',
        'Generates replications and extensions'
      ],
      desc: 'An open-source tool born from an idea by Ken Griffin: it reproduces the results of a quant paper, checks for data leakage and robustness, runs out-of-sample validation and generates replications and extensions.'
    }
  },
  pt: {
    pill: 'Ferramentas fiscais',
    heroTitleLead: 'Ferramentas gratuitas para a gestão ',
    heroTitleHighlight: 'fiscal e financeira',
    heroLead:
      'Ferramentas de cálculo fiáveis para IVA, prazos e obrigações fiscais. Gratuitas para empresas e profissionais.',
    soonBadge: 'Em breve',
    soonNote: 'Em breve',
    fiscalTools: [
      {
        title: 'Calculadora de IVA trimestral',
        desc: 'Calcula a liquidação de IVA do trimestre, o valor a pagar com o modelo F24 e o prazo.'
      },
      {
        title: 'Calculadora de regularização (ravvedimento)',
        desc: 'Calcula a coima reduzida e os juros de mora, com os códigos de imposto para o modelo F24.'
      },
      {
        title: 'Calendário fiscal interativo',
        desc: 'Calcula a liquidação de IVA do trimestre, o valor a pagar com o modelo F24 e o prazo.'
      },
      {
        title: 'Calculadora de juros de mora',
        desc: 'Calcula a coima reduzida e os juros de mora, com os códigos de imposto para o modelo F24.'
      },
      {
        title: 'Simulador IRES e IRAP 2026',
        desc: 'Calcula a liquidação de IVA do trimestre, o valor a pagar com o modelo F24 e o prazo.'
      }
    ],
    xPost: {
      headline: 'A IA pode automatizar a replicação de papers quant? 🧪',
      title: 'Alpha-assay, a replicação de papers quant é open source',
      bullets: [
        'Reproduz os resultados do paper',
        'Verifica data leakage e robustez',
        'Executa validação out-of-sample',
        'Gera replicações e extensões'
      ],
      desc: 'Uma ferramenta open source nascida de uma ideia de Ken Griffin: reproduz os resultados de um paper quant, verifica data leakage e robustez, executa validações out-of-sample e gera replicações e extensões.'
    }
  }
};

export default function ToolsPage() {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.en;
  const visibleFiscalTools = showComingSoonTools
    ? FISCAL_TOOLS.map((tool, index) => ({ ...tool, ...d.fiscalTools[index] }))
    : [];

  return (
    <main className="tls-page">
      <section className="tls-hero">
        <div className="tls-hero-inner">
          <div className="tls-hero-badge">
            <IconSlot file="hero-tools.svg" />
            <span className="tls-pill">{d.pill}</span>
          </div>
          <h1>
            {d.heroTitleLead}
            <span>{d.heroTitleHighlight}</span>
          </h1>
          <p>{d.heroLead}</p>
        </div>
      </section>

      <section className="tls-grid-section">
        <div className="tls-grid">
          <article className="tls-card tls-card-x" key={X_POST.id}>
            <div className={`tls-card-media tls-tone-${X_POST.tone}`}>
              <Slot file={X_POST.file} />
            </div>
            <div className="tls-card-body">
              <h2>{d.xPost.headline}</h2>
              <p>{d.xPost.title}</p>
              <ul className="tls-x-list">
                {d.xPost.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>{d.xPost.desc}</p>
              <div className="tls-card-footer">
                <a
                  className="tls-try-link"
                  href={X_POST.href}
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
                <span className="tls-soon-badge">{d.soonBadge}</span>
              </div>
              <div className="tls-card-body">
                <h2>{tool.title}</h2>
                <p>{tool.desc}</p>
                <div className="tls-card-footer">
                  <span className="tls-soon-note">{d.soonNote}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
