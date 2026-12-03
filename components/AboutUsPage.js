'use client';

import Link from 'next/link';
import React from 'react';
import { useSite } from './SiteProvider';

const basePrefix = process.env.NODE_ENV === "production" ? "/nerva-consulting" : "";

function Slot({ file, className = '', alt = '', loading = 'lazy' }) {
  const [failed, setFailed] = React.useState(false);
  if (failed) {
    return (
      <div className={`img-slot ${className}`.trim()}>
        <span>public/assets/images/{file}</span>
      </div>
    );
  }
  return (
    <img
      src={`${basePrefix}/assets/images/${file}`}
      alt={alt || file}
      className={`abt-team-img ${className}`.trim()}
      loading={loading}
      onError={() => setFailed(true)}
    />
  );
}

function IconSlot({ file, className = '' }) {
  return (
    <span className={`abt-icon-slot ${className}`.trim()} aria-hidden="true">
      <img src={`${basePrefix}/assets/icons/${file}`} alt="" />
    </span>
  );
}

const COPY = {
  it: {
    heroBadge: 'Chi siamo',
    heroTitleLead: 'Vogliamo rendere semplice la gestione amministrativa, finanziaria e contabile di imprese e commercialisti grazie ',
    heroTitleHighlight: "all'AI",
    heroDesc:
      'Lo facciamo misurando quello che imprese e commercialisti non devono più fare, o fanno meglio, grazie a Nerva.',
    heroCta: 'Scopri le posizioni aperte',
    missionEyebrow: 'La nostra missione',
    missionTitleLead: 'Perché ',
    missionTitleBrand: 'Nerva',
    missionTitleEnd: '?',
    missionParagraphs: [
      'Nerva nasce per aiutare le piccole e medie imprese e gli studi commercialisti a semplificare la gestione amministrativa e finanziaria con la tecnologia.',
      "Il nome Nerva richiama Minerva, dea della sapienza e della strategia nella mitologia greco-romana, e il sistema nervoso dell'impresa, dove i segnali operativi e finanziari vengono raccolti e trasformati in azione.",
      'Allo stesso modo, Nerva aiuta chi fa impresa ad avere una visione chiara e a prendere decisioni consapevoli.'
    ],
    valuesEyebrow: 'La nostra cultura',
    valuesTitleLead: 'I nostri ',
    valuesTitleHighlight: 'valori',
    values: [
      {
        icon: 'about-value-1.svg',
        title: 'Ambizione',
        desc: 'Non ci fermiamo mai: ci poniamo sempre obiettivi molto sfidanti.'
      },
      {
        icon: 'about-value-2.svg',
        title: 'Pragmatismo',
        desc: 'Le nostre azioni sono concrete, misurabili, orientate ai risultati, efficaci e coerenti.'
      },
      {
        icon: 'about-value-3.svg',
        title: 'Efficienza',
        desc: 'Vogliamo avere i risultati migliori con lo stretto necessario.'
      },
      {
        icon: 'about-value-4.svg',
        title: 'Integrità',
        desc: 'Prendiamo decisioni restando fedeli a chi siamo, senza secondi fini.'
      }
    ],
    linkedinAria: (name) => `Profilo LinkedIn di ${name}`,
    teamMembers: [
      { name: 'Gabriele Guidotti', role: 'Data Scientist & AI Engineer', file: 'about-team-gabriele.webp', linkedin: 'https://www.linkedin.com/', bio: 'Laurea triennale in Ingegneria Gestionale presso l’Università di Pisa e laurea magistrale in Ingegneria e Scienza dei Dati e Ingegneria Gestionale tra Politecnico di Milano, RWTH Aachen e Instituto Superior Técnico. Anni di esperienza come Data Scientist, avendo realizzato sistemi in produzione in ambiti quali workflow AI/LLM, riconciliazione finanziaria automatizzata e forecasting.' },
      { name: 'Davide Guariniello', role: 'Product Manager & Business Operations', file: 'about-team-davide.webp', linkedin: 'https://www.linkedin.com/in/dguariniello', bio: 'Laurea triennale in Ingegneria Aerospaziale presso l’Università di Pisa e laurea magistrale in Ingegneria Gestionale al Politecnico di Torino, con esperienza pratica in sviluppo prodotto, operazioni aziendali e delivery ai clienti. Ha contribuito a far crescere una startup dalle fasi iniziali fino a una crescita strutturata e a un’acquisizione di successo, lavorando a stretto contatto con i clienti e allineando team commerciali, tecnici e operativi tra automazione dei processi, reportistica KPI ed esecuzione commerciale.' },
      { name: 'Andrea Incerti', role: 'Corporate Finance & Business Advisory', file: 'about-team-andrea.webp', linkedin: 'https://www.linkedin.com/', bio: 'Andrea ha studiato Ingegneria Gestionale all’Università degli Studi di Modena e Reggio Emilia e si è focalizzato sulla finanza al Politecnico di Milano. Unisce analisi finanziaria e conoscenza del funzionamento delle imprese, aiutando le aziende a individuare ciò che determina la redditività, prevedere il fabbisogno di liquidità e valutare le opportunità di investimento. Il suo lavoro offre ai team di management una visione più chiara della performance finanziaria e una base solida per decidere dove investire e come crescere.' }
    ],
    joinTitleLead: 'Vuoi entrare in ',
    joinTitleHighlight: 'Nerva',
    joinDesc: "Cerchiamo persone motivate e desiderose di fare la differenza per le PMI e per il futuro dell'Italia.",
    joinCta: 'Scopri le posizioni aperte'
  },
  en: { heroBadge: 'About us', heroTitleLead: 'We want to simplify administrative, financial, and accounting management for businesses and accountants ', heroTitleHighlight: 'with AI', heroDesc: 'We do this by measuring what businesses and accountants no longer have to do manually, or can do better, thanks to Nerva.', heroCta: 'Explore open positions', missionEyebrow: 'Our mission', missionTitleLead: 'Why ', missionTitleBrand: 'Nerva', missionTitleEnd: '?', missionParagraphs: [ 'Nerva was created to help SMEs and accounting firms simplify administrative and financial management through technology.', 'The name Nerva draws on Minerva, the Greco-Roman goddess of wisdom and strategy, and the nervous system of a business, where operational and financial signals are gathered and turned into action.', 'In the same way, Nerva helps business leaders gain clear visibility and make informed decisions.' ], valuesEyebrow: 'Our culture', valuesTitleLead: 'Our ', valuesTitleHighlight: 'values', values: [ { icon: 'about-value-1.svg', title: 'Ambition', desc: 'We never stand still: we consistently set bold, challenging goals.' }, { icon: 'about-value-2.svg', title: 'Pragmatism', desc: 'Our actions are concrete, measurable, results-driven, effective, and consistent.' }, { icon: 'about-value-3.svg', title: 'Efficiency', desc: 'We aim for the best outcomes using only what is truly needed.' }, { icon: 'about-value-4.svg', title: 'Integrity', desc: 'We make decisions staying true to who we are, without hidden agendas.' } ], linkedinAria: (name) => `${name} LinkedIn profile`,
    teamMembers: [
      {
        name: 'Gabriele Guidotti',
        role: 'Data Scientist & AI Engineer',
        file: 'about-team-gabriele.webp',
        linkedin: 'https://www.linkedin.com/',
        bio: 'BSc in Industrial Engineering from the University of Pisa, MSc in Data Science & Engineering and Engineering Management across Politecnico di Milano, RWTH Aachen, and Instituto Superior Técnico. Years of experience as a Data Scientist, having built production systems across AI/LLM workflows, automated financial reconciliation and forecasting.'
      },
      {
        name: 'Davide Guariniello',
        role: 'Product Manager & Business Operations',
        file: 'about-team-davide.webp',
        linkedin: 'https://www.linkedin.com/in/dguariniello',
        bio: 'BSc in Aerospace Engineering from the University of Pisa and MSc in Management Engineering at Politecnico di Torino, with hands-on experience in product development, business operations, and client delivery. Contributed to scaling a startup from early-stage operations to structured growth and a successful acquisition, working closely with customers and aligning commercial, technical, and operations teams across process automation, KPI reporting and commercial execution.'
      },
      {
        name: 'Andrea Incerti',
        role: 'Corporate Finance & Business Advisory',
        file: 'about-team-andrea.webp',
        linkedin: 'https://www.linkedin.com/',
        bio: 'Andrea studied Management Engineering at the University of Modena and Reggio Emilia and focused on finance at Politecnico di Milano. He combines financial analysis with an understanding of how businesses operate, helping companies identify what drives profitability, forecast cash needs, and assess investment opportunities. His work gives management teams a clearer picture of financial performance and a basis for deciding where to invest and how to grow.'
      }
    ],
    joinTitleLead: 'Want to join ',
    joinTitleHighlight: 'Nerva',
    joinDesc:
      'We are looking for motivated people eager to make a real difference for SMEs and the future of European business.',
    joinCta: 'Explore open positions'
  },
  pt: {
    heroBadge: 'Sobre nós',
    heroTitleLead: 'Queremos simplificar a gestão administrativa, financeira e contabilística de empresas e contabilistas ',
    heroTitleHighlight: 'com a IA',
    heroDesc:
      'Fazemo-lo medindo aquilo que empresas e contabilistas deixam de ter de fazer manualmente - ou passam a fazer melhor - graças à Nerva.',
    heroCta: 'Ver vagas abertas',
    missionEyebrow: 'A nossa missão',
    missionTitleLead: 'Porque ',
    missionTitleBrand: 'Nerva',
    missionTitleEnd: '?',
    missionParagraphs: [
      'A Nerva nasceu para ajudar as PME e os gabinetes de contabilidade a simplificar a gestão administrativa e financeira com a tecnologia.',
      'O nome Nerva inspira-se em Minerva, deusa da sabedoria e da estratégia na mitologia greco-romana, e no sistema nervoso da empresa, onde os sinais operacionais e financeiros são recolhidos e transformados em ação.',
      'Do mesmo modo, a Nerva ajuda quem faz empresa a ter uma visão clara e a tomar decisões conscientes.'
    ],
    valuesEyebrow: 'A nossa cultura',
    valuesTitleLead: 'Os nossos ',
    valuesTitleHighlight: 'valores',
    values: [
      {
        icon: 'about-value-1.svg',
        title: 'Ambição',
        desc: 'Nunca paramos: definimos sempre objetivos exigentes e ambiciosos.'
      },
      {
        icon: 'about-value-2.svg',
        title: 'Pragmatismo',
        desc: 'As nossas ações são concretas, mensuráveis, orientadas para resultados, eficazes e coerentes.'
      },
      {
        icon: 'about-value-3.svg',
        title: 'Eficiência',
        desc: 'Procuramos alcançar os melhores resultados com o estritamente necessário.'
      },
      {
        icon: 'about-value-4.svg',
        title: 'Integridade',
        desc: 'Tomamos decisões mantendo-nos fiéis a quem somos, sem segundas intenções.'
      }
    ],
    linkedinAria: (name) => `Perfil LinkedIn de ${name}`,
    teamMembers: [
      {
        name: 'Gabriele Guidotti',
        role: 'Data Scientist & AI Engineer',
        file: 'about-team-gabriele.webp',
        linkedin: 'https://www.linkedin.com/',
        bio: 'Licenciatura em Engenharia Industrial pela Universidade de Pisa e mestrado em Engenharia e Ciência de Dados e Engenharia Industrial entre o Politecnico di Milano, a RWTH Aachen e o Instituto Superior Técnico. Anos de experiência como Data Scientist, tendo construído sistemas em produção em áreas como fluxos de IA/LLM, reconciliação financeira automatizada e forecasting.'
      },
      {
        name: 'Davide Guariniello',
        role: 'Product Manager & Business Operations',
        file: 'about-team-davide.webp',
        linkedin: 'https://www.linkedin.com/in/dguariniello',
        bio: 'Licenciatura em Engenharia Aeroespacial pela Universidade de Pisa e mestrado em Engenharia Industrial no Politecnico di Torino, com experiência prática em desenvolvimento de produto, operações empresariais e entrega a clientes. Contribuiu para o crescimento de uma startup desde as fases iniciais até um crescimento estruturado e uma aquisição bem-sucedida, trabalhando em estreita colaboração com clientes e alinhando equipas comerciais, técnicas e operacionais entre automação de processos, reporte de KPI e execução comercial.'
      },
      {
        name: 'Andrea Incerti',
        role: 'Corporate Finance & Business Advisory',
        file: 'about-team-andrea.webp',
        linkedin: 'https://www.linkedin.com/',
        bio: 'Andrea estudou Engenharia Industrial na Universidade de Modena e Reggio Emilia e especializou-se em finanças no Politecnico di Milano. Combina análise financeira com uma compreensão de como as empresas operam, ajudando organizações a identificar os fatores que impulsionam a rentabilidade, prever necessidades de liquidez e avaliar oportunidades de investimento. O seu trabalho oferece às equipas de gestão uma visão mais clara do desempenho financeiro e uma base para decidir onde investir e como crescer.'
      }
    ],
    joinTitleLead: 'Quer juntar-se à ',
    joinTitleHighlight: 'Nerva',
    joinDesc:
      'Procuramos pessoas motivadas e com vontade de fazer a diferença para as PME e para o futuro das empresas.',
    joinCta: 'Ver vagas abertas'
  }
};

export default function AboutUsPage() {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.it;

  return (
    <main className="abt-page">
      <section className="abt-hero">
        <div className="abt-hero-inner">
          <div className="abt-hero-badge-card">
            <IconSlot file="about-hero.svg" className="abt-hero-badge-icon" />
            <span className="abt-hero-badge-label">{d.heroBadge}</span>
          </div>
          <h1>
            {d.heroTitleLead}
            <span className="abt-cobalt">{d.heroTitleHighlight}</span>
          </h1>
          <p>{d.heroDesc}</p>
          <div className="abt-hero-actions">
            <Link className="button dark" href="/open-positions/">{d.heroCta}</Link>
          </div>
        </div>
      </section>

      <section className="abt-mission">
        <div className="abt-mission-copy">
          <p className="abt-eyebrow">{d.missionEyebrow}</p>
          <h2>
            <span className="abt-navy">{d.missionTitleLead}</span>
            <span className="abt-cobalt">{d.missionTitleBrand}</span>
            <span className="abt-navy">{d.missionTitleEnd}</span>
          </h2>
          {d.missionParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Slot
          file="about-01-missione.webp"
          alt={d.missionEyebrow}
          className="abt-mission-image"
        />
      </section>

      <section className="abt-values">
        <p className="abt-eyebrow abt-center">{d.valuesEyebrow}</p>
        <h2 className="abt-center">
          <span className="abt-navy">{d.valuesTitleLead}</span>
          <span className="abt-cobalt">{d.valuesTitleHighlight}</span>
        </h2>

        <div className="abt-values-grid">
          {d.values.map((v) => (
            <article className="abt-value-card" key={v.title}>
              <IconSlot file={v.icon} className="abt-value-icon-slot" />
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="abt-quote-band">
        <div className="abt-team-row">
          {d.teamMembers.map((member) => (
            <article className="abt-member-card" key={member.name} tabIndex={0}>
              <div className="abt-member-main">
                <div className="abt-member-photo">
                  <Slot file={member.file} alt={member.name} className="abt-member-slot" />
                </div>
                <div className="abt-member-footer">
                  <div className="abt-member-meta">
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </div>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="abt-member-in"
                    aria-label={d.linkedinAria(member.name)}
                  >
                    in
                  </a>
                </div>
              </div>

              <div className="abt-member-bio-panel">
                <div className="abt-member-bio-inner">
                  <p>{member.bio}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="abt-join">
        <div className="abt-join-inner">
          <h2>
            <span className="abt-navy">{d.joinTitleLead}</span>
            <span className="abt-cobalt">{d.joinTitleHighlight}</span>
          </h2>
          <p>{d.joinDesc}</p>
          <Link className="button dark" href="/open-positions/">{d.joinCta}</Link>
        </div>
      </section>
    </main>
  );
}
