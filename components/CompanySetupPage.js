'use client';

import Link from 'next/link';
import { useSite } from './SiteProvider';

function Slot({ file, className = '' }) {
  return (
    <div className={`img-slot ${className}`.trim()}>
      <span>public/assets/images/{file}</span>
    </div>
  );
}

function IconSlot({ file, className = '' }) {
  return (
    <div className={`t-card-icon-slot ${className}`.trim()}>
      <span>public/assets/icons/{file}</span>
    </div>
  );
}

const COPY = {
  it: {
    pill: 'Apertura nuove imprese',
    heroLead: 'Apri la tua impresa ',
    heroHighlight: 'senza pensieri',
    heroDesc:
      "Hai un commercialista dedicato, l'assistenza di un notaio e il software Nerva per fatturare e incassare da subito. 100% supporto dedicato e zero burocrazia.",
    quoteCta: 'Richiedi un preventivo gratuito',
    tryNow: 'Get started',
    includePill: 'Cosa include il servizio',
    includeLead: 'Le 3 cose che ti servono, ',
    includeHighlight: 'in un unico servizio completo',
    includeCards: [
      {
        icon: 'setup-include-1.svg',
        title: 'Commercialista partner',
        desc: 'Non un call center: un professionista vero, dedicato alla tua apertura, che ti guida nella scelta della forma giuridica e ti segue anche nei casi particolari.',
      },
      {
        icon: 'setup-include-2.svg',
        title: 'Assistenza notarile',
        desc: 'Curiamo la costituzione con il notaio in ogni passaggio. Se hai già un notaio di fiducia, presentacelo e avvieremo la pratica insieme.',
      },
      {
        icon: 'setup-include-3.svg',
        title: 'Conto aziendale e software di fatturazione',
        desc: "Fatturazione e conto corrente pronti dal primo giorno, in una versione mirata all'avvio: quello che ti serve per fatturare e incassare subito, senza pagare per un gestionale completo che ancora non ti serve.",
      },
    ],
    stepsPill: 'Come funziona',
    stepsLead: 'Quattro passi, ',
    stepsHighlight: 'zero pensieri',
    stepsSub:
      'Un percorso chiaro dall’inizio alla fine. Sai sempre a che punto sei e chi hai al tuo fianco.',
    steps: [
      {
        n: '01',
        icon: 'setup-step-1.svg',
        title: 'Compila il form',
        desc: 'Pochi dati per raccontarci la tua idea. Ci pensiamo noi a richiamarti.',
      },
      {
        n: '02',
        icon: 'setup-step-2.svg',
        title: 'Consulenza gratuita',
        desc: "Una prima telefonata con il nostro team per capire le tue esigenze; quando accetti l'offerta, parli con il commercialista partner per la forma giuridica giusta.",
      },
      {
        n: '03',
        icon: 'setup-step-3.svg',
        title: 'Ti seguiamo passo dopo passo',
        desc: 'Costituzione con il notaio e tutta la burocrazia, gestite da noi. Tu resti aggiornato, senza pensieri.',
      },
      {
        n: '04',
        icon: 'setup-step-4.svg',
        title: 'Avvio attività',
        desc: 'La tua azienda è operativa: conto e fatturazione pronti per la prima fattura.',
      },
    ],
    consultCta: 'Prenota una consulenza gratuita',
    betterPill: 'Perché Nerva',
    betterTitle: 'Il meglio dei due mondi: veloci e digitali, ma sempre attenti e disponibili',
    betterSub:
      "La semplicità di un servizio online potenziato dall'AI, unita a un supporto reale e su misura che i servizi standard non offrono e competenza sul contesto amministrativo, finanziario e fiscale italiano.",
    betterCards: [
      {
        icon: 'setup-better-1.svg',
        title: 'Digitale, veloce, intuitivo',
        desc: 'Tutto online e da remoto: niente email da rincorrere, niente Excel, niente code agli sportelli. Un processo smart, contro la lentezza dei metodi tradizionali.',
      },
      {
        icon: 'setup-better-2.svg',
        title: 'Supporto concreto e su misura',
        desc: "Un commercialista partner vero, raggiungibile via mail, telefono e WhatsApp, che segue anche i casi particolari, cosa che i servizi digitali standard, focalizzati solo sull'apertura, non offrono.",
      },
      {
        icon: 'setup-better-3.svg',
        title: 'Specificità italiana',
        desc: 'Un processo tarato sulle regole, i tempi e le prassi notarili e fiscali italiane. Non una procedura generica adattata da un altro Paese.',
      },
      {
        icon: 'setup-better-4.svg',
        title: "L'AI al servizio del cliente",
        desc: "Usiamo l'AI per velocizzare le pratiche e ridurre gli errori, così il commercialista ha più tempo per la parte umana e consulenziale del rapporto con te.",
      },
    ],
    timingPill: 'Tempistiche',
    timingTitle: 'Operativo prima, senza scorciatoie',
    timingDesc:
      "Circa 10 giorni per le partite IVA e circa 30 giorni per le società, dove servono i tempi dell'atto notarile. I tempi reali dipendono dalla tua situazione: te li diciamo con chiarezza fin dalla consulenza.",
    metric1Label: 'Partite IVA, attivi in',
    metric1Val: '~10',
    metric1Unit: 'giorni',
    metric2Label: 'Società, attive in',
    metric2Val: '~30',
    metric2Unit: 'giorni',
    momentPill: 'Un momento importante',
    momentTitle: 'È normale prendersi del tempo prima di decidere',
    momentDesc:
      "Aprire un'impresa è una scelta importante, che tocca la vita e non solo i conti. Se hai dei dubbi, va bene così: siamo qui anche per quelli. Prenota una chiamata, senza impegno e raccontaci il tuo progetto imprenditoriale.",
    quoteLeftLead: 'Parliamo della tua idea, ',
    quoteLeftHighlight: 'senza impegno',
    quoteLeftDesc:
      'Raccontaci il tuo progetto imprenditoriale: ti ricontattiamo nei prossimi giorni per capire insieme come possiamo supportarti.',
    quoteBoxTitle: 'Richiedi il tuo preventivo',
    quoteBoxDesc:
      'Rispondi a poche domande sul tuo progetto: ti ricontattiamo nei prossimi giorni per capire insieme come supportarti.',
    faqEyebrow: 'Domande frequenti',
    faqTitle: 'Hai delle domande?',
    faqs: [
      {
        open: true,
        q: "Quanto costa aprire un'impresa con Nerva?",
        a: 'Il costo dipende dalla forma giuridica che scegli e dai passaggi notarili necessari. Durante la consulenza gratuita ti diamo un preventivo chiaro, senza costi nascosti.',
      },
      {
        open: false,
        q: 'Quanto tempo serve per aprire?',
        a: "Nei casi più lineari, in media entro 10 giorni dalla tua richiesta sei dal notaio per l'atto, contro il quasi mese della media di mercato. I tempi reali dipendono dalla tua situazione: te li diciamo con chiarezza fin dalla consulenza.",
      },
      {
        open: false,
        q: 'Devo avere già un notaio?',
        a: 'No. Curiamo noi l’assistenza notarile per la costituzione. Se però hai già un notaio di fiducia, va benissimo il tuo: ci coordiniamo con lui o lei.',
      },
      {
        open: false,
        q: "Che differenza c'è con i servizi di apertura online?",
        a: "I servizi digitali standard sono efficienti solo sull'apertura. Noi aggiungiamo un commercialista partner vero che ti segue anche nei casi particolari e dopo la costituzione, con la specificità delle regole italiane.",
      },
      {
        open: false,
        q: "Cosa succede dopo l'apertura?",
        a: 'Ci occupiamo della burocrazia post-atto fino alla tua prima fattura e ti diamo strumenti pratici (glossario, guida al cashflow). Con Nerva hai anche fatturazione e conto pronti dal primo giorno.',
      },
      {
        open: false,
        q: 'Quali atividades si possono aprire e gestire con Nerva?'.replace('atividades', 'attività'),
        a: 'Puoi aprire e gestire tutte le principali forme di attività: partite IVA personali, ditte individuali e società.',
      },
      {
        open: false,
        q: 'Il software Nerva è un gestionale completo?',
        a: 'In fase di avvio ti diamo una versione mirata: fatturazione e conto corrente, quello che serve per partire senza pagare per funzioni che ancora non ti servono. Potrai estenderlo quando l’attività cresce.',
      },
    ],
    ctaLead: 'Libera tempo per la tua impresa ',
    ctaHighlight: "grazie all'AI",
    ctaDesc: 'Richiedi una prova gratuita senza impegno.',
  },
  en: {
    pill: 'New business setup',
    heroLead: 'Launch your business ',
    heroHighlight: 'without the hassle',
    heroDesc:
      'Get a dedicated accountant, notary support, and Nerva software to invoice and collect payments from day one. Dedicated support and zero red tape.',
    quoteCta: 'Request a free quote',
    tryNow: 'Get started',
    includePill: 'What the service includes',
    includeLead: 'The 3 things you need, ',
    includeHighlight: 'in one complete service',
    includeCards: [
      {
        icon: 'setup-include-1.svg',
        title: 'Partner accountant',
        desc: 'Not a call center: a real dedicated professional guiding your legal structure choice and supporting special cases.',
      },
      {
        icon: 'setup-include-2.svg',
        title: 'Notary assistance',
        desc: 'We handle incorporation steps with the notary. Already have a trusted notary? Introduce us and we will coordinate together.',
      },
      {
        icon: 'setup-include-3.svg',
        title: 'Business account & invoicing software',
        desc: 'Invoicing and account ready from day one in a focused setup version-what you need to bill and get paid right away without paying for bloated features yet.',
      },
    ],
    stepsPill: 'How it works',
    stepsLead: 'Four steps, ',
    stepsHighlight: 'zero stress',
    stepsSub:
      'A clear journey from start to finish. You always know where things stand and who is in your corner.',
    steps: [
      {
        n: '01',
        icon: 'setup-step-1.svg',
        title: 'Fill out the form',
        desc: 'Share a few details about your idea and we will reach out to you.',
      },
      {
        n: '02',
        icon: 'setup-step-2.svg',
        title: 'Free consultation',
        desc: 'An initial call with our team to understand your needs; once you accept the proposal, you speak with your partner accountant to pick the right legal form.',
      },
      {
        n: '03',
        icon: 'setup-step-3.svg',
        title: 'Step-by-step guidance',
        desc: 'Incorporation with the notary and setup paperwork handled for you while you stay informed.',
      },
      {
        n: '04',
        icon: 'setup-step-4.svg',
        title: 'Go live',
        desc: 'Your business is up and running with account and invoicing ready for your first invoice.',
      },
    ],
    consultCta: 'Book a free consultation',
    betterPill: 'Why Nerva',
    betterTitle: 'The best of both worlds: fast and digital, yet attentive and responsive',
    betterSub:
      'The simplicity of an AI-enabled online service combined with real, tailored support that standard setup tools do not provide.',
    betterCards: [
      {
        icon: 'setup-better-1.svg',
        title: 'Digital, fast, intuitive',
        desc: 'Everything online and remote: no chasing emails, no spreadsheets, no branch queues.',
      },
      {
        icon: 'setup-better-2.svg',
        title: 'Practical, tailored support',
        desc: 'A real partner accountant reachable by email, phone, and WhatsApp who follows through beyond initial registration.',
      },
      {
        icon: 'setup-better-3.svg',
        title: 'Local regulatory fit',
        desc: 'Built around local legal, tax, and filing rules-never a generic template copied from abroad.',
      },
      {
        icon: 'setup-better-4.svg',
        title: 'AI serving the client',
        desc: 'We use AI to speed up filings and reduce errors so your accountant can spend more time advising you.',
      },
    ],
    timingPill: 'Timelines',
    timingTitle: 'Up and running sooner, without shortcuts',
    timingDesc:
      'Around 10 days for sole registrations and around 30 days for incorporated companies depending on notary schedules. Exact timelines are shared clearly during consultation.',
    metric1Label: 'Sole / individual setup in',
    metric1Val: '~10',
    metric1Unit: 'days',
    metric2Label: 'Companies, active in',
    metric2Val: '~30',
    metric2Unit: 'days',
    momentPill: 'An important milestone',
    momentTitle: 'It is normal to take your time before deciding',
    momentDesc:
      'Starting a business is a big step. If you have questions or doubts, that is completely fine-book a no-obligation call and tell us about your project.',
    quoteLeftLead: 'Let’s talk about your idea, ',
    quoteLeftHighlight: 'with no commitment',
    quoteLeftDesc:
      'Tell us about your entrepreneurial project and we will follow up within a few days to see how we can support you.',
    quoteBoxTitle: 'Request your quote',
    quoteBoxDesc:
      'Answer a few questions about your project and we will get back to you shortly.',
    faqEyebrow: 'Frequently asked questions',
    faqTitle: 'Have questions?',
    faqs: [
      {
        open: true,
        q: 'How much does it cost to set up a business with Nerva?',
        a: 'Costs depend on the legal structure you choose and required notary steps. During the free consultation we give you a clear quote with no hidden fees.',
      },
      {
        open: false,
        q: 'How long does setup take?',
        a: 'In straightforward cases, onboarding moves quickly toward incorporation within ~10–30 days depending on legal structure and notary availability.',
      },
      {
        open: false,
        q: 'Do I need to bring my own notary?',
        a: 'No. We coordinate notary assistance for incorporation, or work alongside your existing notary if you already have one.',
      },
      {
        open: false,
        q: 'What happens after launch?',
        a: 'We help with post-incorporation steps up to your first invoice, with invoicing and account ready from day one.',
      },
    ],
    ctaLead: 'Free up time for your business ',
    ctaHighlight: 'with AI',
    ctaDesc: 'Request a free trial with no commitment.',
  },
  pt: {
    pill: 'Abertura de novas empresas',
    heroLead: 'Abra a sua empresa ',
    heroHighlight: 'sem complicações',
    heroDesc:
      'Tenha um contabilista dedicado, apoio notarial e o software Nerva para faturar e receber desde o primeiro dia. Apoio dedicado e zero burocracia.',
    quoteCta: 'Pedir orçamento gratuito',
    tryNow: 'Experimentar agora',
    includePill: 'O que inclui o serviço',
    includeLead: 'As 3 coisas de que precisa, ',
    includeHighlight: 'num serviço completo',
    includeCards: [
      {
        icon: 'setup-include-1.svg',
        title: 'Contabilista parceiro',
        desc: 'Não é um call center: um profissional dedicado que orienta na escolha da forma jurídica e acompanha casos específicos.',
      },
      {
        icon: 'setup-include-2.svg',
        title: 'Assistência notarial',
        desc: 'Acompanhamos a constituição com o notário em cada etapa. Se já tem notário de confiança, apresente-nos e avançamos em conjunto.',
      },
      {
        icon: 'setup-include-3.svg',
        title: 'Conta empresarial e software de faturação',
        desc: 'Faturação e conta prontas desde o primeiro dia numa versão focada no arranque: o essencial para faturar e receber logo sem pagar por extras desnecessários.',
      },
    ],
    stepsPill: 'Como funciona',
    stepsLead: 'Quatro passos, ',
    stepsHighlight: 'sem preocupações',
    stepsSub:
      'Um percurso claro do início ao fim. Sabe sempre em que ponto está e quem o acompanha.',
    steps: [
      {
        n: '01',
        icon: 'setup-step-1.svg',
        title: 'Preencha o formulário',
        desc: 'Poucos dados para nos contar a sua ideia. Nós ligamos de volta.',
      },
      {
        n: '02',
        icon: 'setup-step-2.svg',
        title: 'Consultoria gratuita',
        desc: 'Uma primeira conversa com a nossa equipa para perceber as suas necessidades; ao aceitar a proposta, fala com o contabilista parceiro sobre a forma jurídica adequada.',
      },
      {
        n: '03',
        icon: 'setup-step-3.svg',
        title: 'Acompanhamento passo a passo',
        desc: 'Constituição com o notário e trâmites de abertura acompanhados por nós, mantendo-o sempre informado.',
      },
      {
        n: '04',
        icon: 'setup-step-4.svg',
        title: 'Início de atividade',
        desc: 'A sua empresa fica operacional com conta e faturação prontas para a primeira fatura.',
      },
    ],
    consultCta: 'Agendar consultoria gratuita',
    betterPill: 'Porquê a Nerva',
    betterTitle: 'O melhor dos dois mundos: rápidos e digitais, mas sempre atentos e disponíveis',
    betterSub:
      'A simplicidade de um serviço online potenciado por IA, aliada a um apoio real e à medida que os serviços genéricos não oferecem.',
    betterCards: [
      {
        icon: 'setup-better-1.svg',
        title: 'Digital, rápido, intuitivo',
        desc: 'Tudo online e à distância: sem e-mails em atraso, sem folhas de cálculo nem filas ao balcão.',
      },
      {
        icon: 'setup-better-2.svg',
        title: 'Apoio concreto e à medida',
        desc: 'Um contabilista parceiro acessível por e-mail, telefone e WhatsApp, que acompanha também após a abertura.',
      },
      {
        icon: 'setup-better-3.svg',
        title: 'Adequação local',
        desc: 'Processo ajustado às regras, prazos e práticas fiscais e notariais locais, sem modelos genéricos.',
      },
      {
        icon: 'setup-better-4.svg',
        title: 'IA ao serviço do cliente',
        desc: 'Utilizamos IA para acelerar processos e reduzir erros, dando mais espaço à componente consultiva.',
      },
    ],
    timingPill: 'Prazos',
    timingTitle: 'Operacional mais cedo, sem atalhos',
    timingDesc:
      'Cerca de 10 dias para atividades individuais e cerca de 30 dias para sociedades consoante os atos notariais. Os prazos reais são explicados claramente na consultoria.',
    metric1Label: 'Atividade individual em',
    metric1Val: '~10',
    metric1Unit: 'dias',
    metric2Label: 'Sociedades, ativas em',
    metric2Val: '~30',
    metric2Unit: 'dias',
    momentPill: 'Um momento importante',
    momentTitle: 'É normal reservar tempo antes de decidir',
    momentDesc:
      'Abrir uma empresa é uma decisão relevante. Se tiver dúvidas, fale connosco: agende uma conversa sem compromisso e partilhe o seu projeto.',
    quoteLeftLead: 'Falemos sobre a sua ideia, ',
    quoteLeftHighlight: 'sem compromisso',
    quoteLeftDesc:
      'Conte-nos o seu projeto empresarial e contactamos nos próximos dias para ver como podemos apoiar.',
    quoteBoxTitle: 'Peça o seu orçamento',
    quoteBoxDesc:
      'Responda a algumas perguntas sobre o seu projeto e regressamos em breve.',
    faqEyebrow: 'Perguntas frequentes',
    faqTitle: 'Tem dúvidas?',
    faqs: [
      {
        open: true,
        q: 'Quanto custa abrir uma empresa com a Nerva?',
        a: 'O custo depende da forma jurídica escolhida e dos passos notariais necessários. Na consultoria gratuita apresentamos um orçamento claro, sem custos ocultos.',
      },
      {
        open: false,
        q: 'Quanto tempo demora a abertura?',
        a: 'Nos casos mais diretos, avançamos rapidamente rumo à constituição dentro de ~10–30 dias consoante a estrutura jurídica e a disponibilidade notarial.',
      },
      {
        open: false,
        q: 'Tenho de ter já um notário?',
        a: 'Não. Tratamos da assistência notarial para a constituição, ou coordenamos com o notário da sua confiança caso já tenha um.',
      },
      {
        open: false,
        q: 'O que acontece após a abertura?',
        a: 'Acompanhamos os passos pós-constituição até à primeira fatura, com faturação e conta prontas desde o primeiro dia.',
      },
    ],
    ctaLead: 'Liberte tempo para a sua empresa ',
    ctaHighlight: 'com IA',
    ctaDesc: 'Peça uma demonstração gratuita sem compromisso.',
  },
};

function Cta({ d }) {
  return (
    <section className="p-cta">
      <h2>
        {d.ctaLead}
        <span className="txt-cobalt">{d.ctaHighlight}</span>
      </h2>
      <p>{d.ctaDesc}</p>
      <Link className="button cta-btn-navy" href="https://app.avren.it/login">
        {d.tryNow}
      </Link>
    </section>
  );
}




function formatStepTitle(raw) {
  const str = String(raw || "").trim();
  if (!str) return "";
  const lower = str.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export default function CompanySetupPage() {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.it;

  return (
    <main className="ap-page">
      <section className="ap-hero">
        <div className="ap-hero-copy">
          <div className="t-why-pill">{d.pill}</div>
          <h1>
            {d.heroLead}
            <span className="txt-cobalt">{d.heroHighlight}</span>
          </h1>
          <p>{d.heroDesc}</p>
          <div className="ap-hero-actions">
            <Link className="button primary" href="/how-it-works">
              {d.quoteCta}
            </Link>
          </div>
        </div>
        <Slot file="apertura-01-hero.png" />
      </section>

      <section className="ap-include">
        <div className="t-why-pill">{d.includePill}</div>
        <h2>
          {d.includeLead}
          <span className="txt-cobalt">{d.includeHighlight}</span>
        </h2>
        <div className="ap-cards-3">
          {d.includeCards.map((card) => (
            <article className="ap-card" key={card.title}>
              <IconSlot file={card.icon} />
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ap-steps">
        <div className="t-why-pill">{d.stepsPill}</div>
        <h2>
          {d.stepsLead}
          <span className="txt-cobalt">{d.stepsHighlight}</span>
        </h2>
        <p className="ap-sub">{d.stepsSub}</p>
        <div className="ap-steps-grid">
          {d.steps.map((s) => (
            <article className="ap-step" key={s.n}>
              <div className="ap-step-top">
                <div className="ap-step-badge">
                  <IconSlot file={s.icon} className="ap-step-icon" />
                </div>
              </div>
              <div className="ap-step-meta-row">
                <span className="ap-step-num-card">{s.n}</span>
                <span className="ap-step-label-side">{formatStepTitle(s.title)}</span>
              </div>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
        <div className="ap-center-cta">
          <Link className="button dark" href="/how-it-works">
            {d.consultCta}
          </Link>
        </div>
      </section>

      <section className="ap-better">
        <div className="ap-better-inner">
          <div className="t-why-pill">{d.betterPill}</div>
          <h2>{d.betterTitle}</h2>
          <p className="ap-better-sub">{d.betterSub}</p>
          <div className="ap-cards-2">
            {d.betterCards.map((card) => (
              <article className="ap-glass" key={card.title}>
                <div className="ap-glass-head">
                  <IconSlot file={card.icon} className="ap-glass-icon" />
                  <h3>{card.title}</h3>
                </div>
                <p>{card.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ap-timing-moment-wrap">
        <div className="ap-timing-moment-gigacard">
          <div className="ap-timing">
            <div className="ap-timing-copy">
              <div className="t-why-pill">{d.timingPill}</div>
              <h2>{d.timingTitle}</h2>
              <p>{d.timingDesc}</p>
            </div>
            <div className="ap-timing-cards">
              <div className="ap-metric">
                <span>{d.metric1Label}</span>
                <strong>
                  {d.metric1Val} <em>{d.metric1Unit}</em>
                </strong>
              </div>
              <div className="ap-metric">
                <span>{d.metric2Label}</span>
                <strong>
                  {d.metric2Val} <em>{d.metric2Unit}</em>
                </strong>
              </div>
            </div>
          </div>

          <div className="ap-moment">
            <div className="ap-moment-copy">
              <div className="t-why-pill">{d.momentPill}</div>
              <h2>{d.momentTitle}</h2>
              <p>{d.momentDesc}</p>
              <Link className="button dark" href="/how-it-works/">
                {d.consultCta}
              </Link>
            </div>
            <Slot file="apertura-02-decisione.png" />
          </div>
        </div>
      </section>

      <section className="ap-quote" id="preventivo">
        <div className="ap-quote-left">
          <h2>
            {d.quoteLeftLead}
            <span className="txt-cobalt">{d.quoteLeftHighlight}</span>
          </h2>
          <p>{d.quoteLeftDesc}</p>
        </div>
        <div className="ap-quote-box">
          <h3>{d.quoteBoxTitle}</h3>
          <p>{d.quoteBoxDesc}</p>
          <Link className="button dark" href="/how-it-works/">
            {d.quoteCta}
          </Link>
        </div>
      </section>

      <section className="p-faq">
        <p className="p-eyebrow">{d.faqEyebrow}</p>
        <h2>{d.faqTitle}</h2>
        {d.faqs.map((item) => (
          <details open={item.open || undefined} key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </section>

      <Cta d={d} />
    </main>
  );
}
