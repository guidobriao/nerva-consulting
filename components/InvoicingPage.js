'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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
    pillIcon: 'hero-invoicing.svg',
    pill: 'Software di fatturazione elettronica',
    heroLead: 'Tieni le fatture aziendali in ordine ',
    heroHighlight: 'in un unico posto',
    heroDesc:
      'Hai tutto quello che ti serve per la fatturazione direttamente su Nerva.',
    ctaPrimary: 'Prova ora',
    howItWorks: 'Come funziona',
    whyPill: 'Perché Nerva',
    whyLead: 'Perché scegliere Nerva per la ',
    whyHighlight: 'fatturazione aziendale',
    whyCards: [
      {
        icon: 'invoicing-why-1.svg',
        title: 'Tutto in un unico posto',
        desc: 'Con Nerva non devi più saltare da uno strumento all\x27altro: gestisci conti, fatture, scadenze e pagamenti in un\x27unica piattaforma.',
      },
      {
        icon: 'invoicing-why-2.svg',
        title: 'Supporto e assistenza a 360°',
        desc: 'Hai un team di supporto sempre disponibile per aiutarti quando serve, davvero.',
      },
      {
        icon: 'invoicing-why-3.svg',
        title: 'Semplice e veloce da usare',
        desc: 'Nerva è intuitivo e facile da usare per tutti: non serve il supporto di tecnici né lunghe configurazioni.',
      },
      {
        icon: 'invoicing-why-4.svg',
        title: 'Dati sempre aggiornati',
        desc: 'Si collega direttamente ai tuoi conti e ai dati fiscali, così hai una visione completa dei dati aziendali.',
      },
    ],
    platformPill: 'La piattaforma',
    platformLead: 'Fatturazione elettronica ',
    platformHighlight: 'automatizzata',
    steps: [
      {
        num: '01',
        eyebrow: 'Cassetto fiscale',
        title: 'Collega il tuo cassetto fiscale',
        desc: 'Colleghi il cassetto fiscale in pochi click tramite delega: da quel momento le fatture emesse e ricevute arrivano in automatico in Nerva, senza dover scaricare o caricare nulla manualmente.',
        file: 'fatturazione-02-cassetto.png',
        flip: false,
      },
      {
        num: '02',
        eyebrow: 'Riconciliazione automatica',
        title: 'Abbina movimenti a fatture',
        desc: 'Con Nerva, l\x27AI abbina movimenti bancari e fatture in automatico, così risparmi tempo ed eviti errori.',
        file: 'fatturazione-03-riconciliazione.png',
        flip: true,
      },
      {
        num: '03',
        eyebrow: 'Import',
        title: 'Importa fatture in formato XML',
        desc: 'Importa lo storico dal tuo gestionale attuale su Nerva senza perdere nessun dato importante per la tua azienda.',
        file: 'fatturazione-04-xml.png',
        flip: false,
      },
    ],
    aiPill: 'Piattaforma AI',
    aiLead: 'Fai tutto ',
    aiHighlight: 'dentro Nerva',
    prevLabel: 'Schede precedenti',
    nextLabel: 'Schede successive',
    aiSlides: [
      [
        {
          icon: 'invoicing-ai-1.svg',
          tag: 'Documenti',
          title: 'Crea preventivi e DDT',
          desc: 'Crea preventivi e trasformali in fattura con un click, ed emetti documenti di trasporto direttamente su Nerva.',
          file: 'fatturazione-ai-preventivi-ddt.png',
        },
        {
          icon: 'invoicing-ai-2.svg',
          tag: 'Solleciti',
          title: 'Invia solleciti automatici',
          desc: 'Fatture in ritardo? Grazie all\x27AI i solleciti di pagamento partono in automatico direttamente da Nerva.',
          file: 'fatturazione-ai-solleciti.png',
        },
        {
          icon: 'invoicing-ai-3.svg',
          tag: 'AI',
          title: 'Autofatture da PDF',
          desc: 'Carica un PDF di un fornitore estero e Nerva genera in automatico l\x27autofattura in reverse charge, pronta da inviare.',
          file: 'fatturazione-ai-autofatture.png',
        },
      ],
      [
        {
          icon: 'invoicing-ai-4.svg',
          tag: 'Commercialista',
          title: 'Condividi con il tuo commercialista',
          desc: 'Condividi le informazioni chiave con il tuo commercialista e tienilo sempre aggiornato sulla situazione della tua azienda.',
          file: 'fatturazione-ai-commercialista.png',
        },
        {
          icon: 'invoicing-ai-5.svg',
          tag: 'Clienti',
          title: 'Invia la copia di cortesia in automatico',
          desc: 'Con la fatturazione di Nerva puoi impostare l\x27invio di una copia di cortesia della fattura in un click.',
          file: 'fatturazione-ai-copia-cortesia.png',
        },
        {
          icon: 'invoicing-ai-6.svg',
          tag: 'Anagrafiche',
          title: 'Scarica le anagrafiche dei tuoi clienti',
          desc: 'Tu inserisci i codici fiscali e le partite IVA, noi li verifichiamo automaticamente con i dati ufficiali.',
          file: 'fatturazione-ai-anagrafiche.png',
        },
      ],
    ],
    audiencePill: 'A chi ci rivolgiamo',
    audienceTitle: 'Una tesoreria per ogni realtà',
    audienceCards: [
      {
        icon: 'invoicing-target-1.svg',
        title: 'Microimprese',
        desc: 'Fatture, pagamenti, scadenze: gestisci tutto in un\x27unica piattaforma.',
        href: '/how-it-works/',
      },
      {
        icon: 'invoicing-target-2.svg',
        title: 'PMI',
        desc: 'Tieni sotto controllo i numeri chiave e pianifica la crescita della tua azienda.',
        href: '/how-it-works/',
      },
      {
        icon: 'invoicing-target-3.svg',
        title: 'Commercialisti',
        desc: 'Ottimizza i tempi e migliora efficienza e redditività del tuo studio.',
        href: '/accountants/',
      },
    ],
    faqEyebrow: 'Domande frequenti',
    faqTitle: 'Hai delle domande?',
    faqs: [
      {
        open: true,
        q: 'Come collego il cassetto fiscale a Nerva?',
        a: 'Colleghi il cassetto fiscale in pochi click tramite delega: da quel momento le fatture emesse e ricevute arrivano in automatico in Nerva, senza dover scaricare o caricare nulla manualmente.',
      },
      {
        open: false,
        q: 'Posso importare fatture da file XML?',
        a: 'Sì. Puoi trascinare in Nerva i file XML (anche firmati P7M): la piattaforma li legge, estrae imponibile, IVA e totale e registra la fattura correttamente, sia per le fatture emesse che per quelle ricevute.',
      },
      {
        open: false,
        q: 'Come funziona la riconciliazione tra fatture e movimenti?',
        a: 'Nerva abbina in automatico ogni fattura al pagamento corrispondente sui conti collegati, grazie all\x27AI. Vedi subito cosa è stato incassato, cosa è ancora aperto e cosa va sollecitato, senza controlli manuali.',
      },
      {
        open: false,
        q: 'Nerva invia le fatture elettronicamente?',
        a: 'Sì. Crei la fattura, Nerva calcola imponibile e IVA e gestisce l\x27invio e gli aggiornamenti sullo stato di consegna direttamente in piattaforma.',
      },
      {
        open: false,
        q: 'Le fatture sono conservate a norma?',
        a: 'Sì. La conservazione a norma è inclusa: le tue fatture sono archiviate in modo sicuro e sempre recuperabili, e il commercialista trova tutto già pronto.',
      },
    ],
    ctaLead: 'Libera tempo per la tua impresa ',
    ctaHighlight: 'grazie all\x27AI',
    ctaDesc: 'Richiedi una prova gratuita senza impegno.',
  },
  en: {
    pillIcon: 'hero-invoicing.svg',
    pill: 'Electronic invoicing software',
    heroLead: 'Keep company invoices organized ',
    heroHighlight: 'in one place',
    heroDesc:
      'Everything you need for invoicing is available directly in Nerva: issuing, tax portal sync, automatic reconciliation, and payment reminders.',
    ctaPrimary: 'Prova ora',
    howItWorks: 'Come funziona',
    whyPill: 'Perché Nerva',
    whyLead: 'Why choose Nerva for ',
    whyHighlight: 'business invoicing',
    whyCards: [
      {
        icon: 'invoicing-why-1.svg',
        title: 'Everything in one place',
        desc: 'No more jumping between tools: manage accounts, invoices, deadlines, and payments in one platform.',
      },
      {
        icon: 'invoicing-why-2.svg',
        title: '360° support and care',
        desc: 'A responsive support team ready to help whenever you need it.',
      },
      {
        icon: 'invoicing-why-3.svg',
        title: 'Simple and fast to use',
        desc: 'Intuitive for everyone: no technical specialists or long setups required.',
      },
      {
        icon: 'invoicing-why-4.svg',
        title: 'Always up-to-date data',
        desc: 'Connects directly to your accounts and tax records for a complete view of company data.',
      },
    ],
    platformPill: 'La piattaforma',
    platformLead: 'Automated electronic ',
    platformHighlight: 'invoicing',
    steps: [
      {
        num: '01',
        eyebrow: 'Tax records',
        title: 'Connect your tax portal',
        desc: 'Connect your tax records in a few clicks: issued and received invoices arrive automatically in Nerva without manual downloads or uploads.',
        file: 'fatturazione-02-cassetto.png',
        flip: false,
      },
      {
        num: '02',
        eyebrow: 'Auto reconciliation',
        title: 'Match transactions to invoices',
        desc: 'With Nerva, AI matches bank transactions and invoices automatically, saving time and preventing errors.',
        file: 'fatturazione-03-riconciliazione.png',
        flip: true,
      },
      {
        num: '03',
        eyebrow: 'Import',
        title: 'Import XML invoices',
        desc: 'Import historical data from your current software into Nerva without losing important business records.',
        file: 'fatturazione-04-xml.png',
        flip: false,
      },
    ],
    aiPill: 'Piattaforma AI',
    aiLead: 'Do everything ',
    aiHighlight: 'inside Nerva',
    prevLabel: 'Schede precedenti',
    nextLabel: 'Schede successive',
    aiSlides: [
      [
        {
          icon: 'invoicing-ai-1.svg',
          tag: 'Documents',
          title: 'Create quotes and delivery notes',
          desc: 'Create quotes and convert them into invoices in one click, and issue delivery notes directly in Nerva.',
          file: 'fatturazione-ai-preventivi-ddt.png',
        },
        {
          icon: 'invoicing-ai-2.svg',
          tag: 'Reminders',
          title: 'Send automatic payment reminders',
          desc: 'Overdue invoices? With AI, payment reminders go out automatically right from Nerva.',
          file: 'fatturazione-ai-solleciti.png',
        },
        {
          icon: 'invoicing-ai-3.svg',
          tag: 'AI',
          title: 'Self-invoices from PDF',
          desc: 'Upload a foreign supplier PDF and Nerva automatically generates the reverse-charge self-invoice ready to send.',
          file: 'fatturazione-ai-autofatture.png',
        },
      ],
      [
        {
          icon: 'invoicing-ai-4.svg',
          tag: 'Accountant',
          title: 'Share with your accountant',
          desc: 'Share key information with your accountant and keep them up to date on your company status.',
          file: 'fatturazione-ai-commercialista.png',
        },
        {
          icon: 'invoicing-ai-5.svg',
          tag: 'Customers',
          title: 'Send courtesy copies automatically',
          desc: 'With Nerva invoicing, set up automatic delivery of a courtesy invoice copy in one click.',
          file: 'fatturazione-ai-copia-cortesia.png',
        },
        {
          icon: 'invoicing-ai-6.svg',
          tag: 'Contacts',
          title: 'Fetch customer records',
          desc: 'Enter tax IDs and VAT numbers and Nerva verifies them automatically against official registries.',
          file: 'fatturazione-ai-anagrafiche.png',
        },
      ],
    ],
    audiencePill: 'A chi ci rivolgiamo',
    audienceTitle: 'Invoicing built for every business',
    audienceCards: [
      {
        icon: 'invoicing-target-1.svg',
        title: 'Micro-enterprises',
        desc: 'Invoices, payments, and deadlines: manage everything in one platform.',
        href: '/how-it-works/',
      },
      {
        icon: 'invoicing-target-2.svg',
        title: 'SMEs',
        desc: 'Keep key numbers under control and plan your company growth.',
        href: '/how-it-works/',
      },
      {
        icon: 'invoicing-target-3.svg',
        title: 'Accountants',
        desc: 'Streamline workflows and improve firm efficiency and profitability.',
        href: '/accountants/',
      },
    ],
    faqEyebrow: 'Domande frequenti',
    faqTitle: 'Hai delle domande?',
    faqs: [
      {
        open: true,
        q: 'How do I connect my tax records to Nerva?',
        a: 'Connect your tax portal in a few clicks: issued and received invoices sync automatically in Nerva with no manual downloads or uploads.',
      },
      {
        open: false,
        q: 'Can I import invoices from XML files?',
        a: 'Yes. Drop XML files (including signed ones) into Nerva: the platform reads them, extracts taxable amounts, VAT, and totals, and records both issued and received invoices.',
      },
      {
        open: false,
        q: 'How does reconciliation between invoices and transactions work?',
        a: 'Nerva uses AI to match each invoice to its corresponding payment on connected accounts so you see what is paid, open, or overdue without manual checks.',
      },
      {
        open: false,
        q: 'Does Nerva send electronic invoices?',
        a: 'Yes. Create the invoice, let Nerva calculate totals and taxes, and track submission and delivery updates directly inside the platform.',
      },
      {
        open: false,
        q: 'Are invoices archived compliantly?',
        a: 'Yes. Compliant archival is included so invoices are stored safely, easy to retrieve, and ready for your accountant.',
      },
    ],
    ctaLead: 'Free up time for your business ',
    ctaHighlight: 'grazie all\x27AI',
    ctaDesc: 'Richiedi una prova gratuita senza impegno.',
  },
  pt: {
    pillIcon: 'hero-invoicing.svg',
    pill: 'Software de faturação eletrónica',
    heroLead: 'Mantenha as faturas da empresa organizadas ',
    heroHighlight: 'num único lugar',
    heroDesc:
      'Tudo o que precisa para a faturação está disponível diretamente na Nerva: emissão, dados fiscais, reconciliação automática e lembretes.',
    ctaPrimary: 'Prova ora',
    howItWorks: 'Come funziona',
    whyPill: 'Perché Nerva',
    whyLead: 'Porquê escolher a Nerva para a ',
    whyHighlight: 'faturação empresarial',
    whyCards: [
      {
        icon: 'invoicing-why-1.svg',
        title: 'Tudo num único lugar',
        desc: 'Sem alternar entre ferramentas: gira contas, faturas, prazos e pagamentos numa única plataforma.',
      },
      {
        icon: 'invoicing-why-2.svg',
        title: 'Apoio e assistência 360°',
        desc: 'Uma equipa de apoio sempre disponível para ajudar quando precisa.',
      },
      {
        icon: 'invoicing-why-3.svg',
        title: 'Simples e rápido de usar',
        desc: 'Intuitivo para todos: sem necessidade de técnicos nem configurações longas.',
      },
      {
        icon: 'invoicing-why-4.svg',
        title: 'Dados sempre atualizados',
        desc: 'Liga-se diretamente às suas contas e dados fiscais para uma visão completa da empresa.',
      },
    ],
    platformPill: 'La piattaforma',
    platformLead: 'Faturação eletrónica ',
    platformHighlight: 'automatizada',
    steps: [
      {
        num: '01',
        eyebrow: 'Dados fiscais',
        title: 'Ligue os seus dados fiscais',
        desc: 'Ligue os dados fiscais em poucos cliques: as faturas emitidas e recebidas chegam automaticamente à Nerva, sem descargas ou carregamentos manuais.',
        file: 'fatturazione-02-cassetto.png',
        flip: false,
      },
      {
        num: '02',
        eyebrow: 'Reconciliação automática',
        title: 'Associe movimentos a faturas',
        desc: 'Com a Nerva, a IA associa movimentos bancários e faturas automaticamente, poupando tempo e evitando erros.',
        file: 'fatturazione-03-riconciliazione.png',
        flip: true,
      },
      {
        num: '03',
        eyebrow: 'Importação',
        title: 'Importe faturas em formato XML',
        desc: 'Importe o histórico do seu software atual para a Nerva sem perder dados importantes da empresa.',
        file: 'fatturazione-04-xml.png',
        flip: false,
      },
    ],
    aiPill: 'Piattaforma AI',
    aiLead: 'Faça tudo ',
    aiHighlight: 'dentro da Nerva',
    prevLabel: 'Schede precedenti',
    nextLabel: 'Schede successive',
    aiSlides: [
      [
        {
          icon: 'invoicing-ai-1.svg',
          tag: 'Documentos',
          title: 'Crie orçamentos e guias',
          desc: 'Crie orçamentos e converta-os em fatura num clique, e emita guias de transporte diretamente na Nerva.',
          file: 'fatturazione-ai-preventivi-ddt.png',
        },
        {
          icon: 'invoicing-ai-2.svg',
          tag: 'Lembretes',
          title: 'Envie lembretes automáticos',
          desc: 'Faturas em atraso? Com IA, os lembretes de pagamento partem automaticamente a partir da Nerva.',
          file: 'fatturazione-ai-solleciti.png',
        },
        {
          icon: 'invoicing-ai-3.svg',
          tag: 'IA',
          title: 'Autofaturas a partir de PDF',
          desc: 'Carregue um PDF de fornecedor externo e a Nerva gera automaticamente a autofatura pronta a enviar.',
          file: 'fatturazione-ai-autofatture.png',
        },
      ],
      [
        {
          icon: 'invoicing-ai-4.svg',
          tag: 'Contabilista',
          title: 'Partilhe com o seu contabilista',
          desc: 'Partilhe informações essenciais com o contabilista e mantenha-o atualizado sobre a empresa.',
          file: 'fatturazione-ai-commercialista.png',
        },
        {
          icon: 'invoicing-ai-5.svg',
          tag: 'Clientes',
          title: 'Envie cópia de cortesia automaticamente',
          desc: 'Com a faturação da Nerva, configure o envio automático da cópia da fatura num clique.',
          file: 'fatturazione-ai-copia-cortesia.png',
        },
        {
          icon: 'invoicing-ai-6.svg',
          tag: 'Clientes',
          title: 'Obtenha dados de clientes',
          desc: 'Insira NIFs e identificadores fiscais e a Nerva verifica-os automaticamente com dados oficiais.',
          file: 'fatturazione-ai-anagrafiche.png',
        },
      ],
    ],
    audiencePill: 'A chi ci rivolgiamo',
    audienceTitle: 'Uma faturação para cada realidade',
    audienceCards: [
      {
        icon: 'invoicing-target-1.svg',
        title: 'Microempresas',
        desc: 'Faturas, pagamentos, prazos: gira tudo numa única plataforma.',
        href: '/how-it-works/',
      },
      {
        icon: 'invoicing-target-2.svg',
        title: 'PME',
        desc: 'Tieni sotto controllo i numeri chiave e pianifica la crescita della tua azienda.',
        href: '/how-it-works/',
      },
      {
        icon: 'invoicing-target-3.svg',
        title: 'Contabilistas',
        desc: 'Ottimizza i tempi e migliora efficienza e redditività del tuo studio.',
        href: '/accountants/',
      },
    ],
    faqEyebrow: 'Domande frequenti',
    faqTitle: 'Hai delle domande?',
    faqs: [
      {
        open: true,
        q: 'Como ligo os meus dados fiscais à Nerva?',
        a: 'Liga os dados fiscais em poucos cliques: as faturas emitidas e recebidas passam a entrar automaticamente na Nerva, sem descargas ou carregamentos manuais.',
      },
      {
        open: false,
        q: 'Posso importar faturas a partir de ficheiros XML?',
        a: 'Sim. Pode arrastar ficheiros XML (incluindo assinados) para a Nerva: a plataforma lê os dados, extrai base tributável, IVA e total e regista faturas emitidas e recebidas.',
      },
      {
        open: false,
        q: 'Como funciona a reconciliação entre faturas e movimentos?',
        a: 'A Nerva associa automaticamente cada fatura ao respetivo pagamento nas contas ligadas, com IA. Vê logo o que foi recebido, o que está em aberto ou em atraso.',
      },
      {
        open: false,
        q: 'A Nerva envia as faturas eletrónicas?',
        a: 'Sim. Cria a fatura, a Nerva calcula valores e impostos e acompanha o estado de envio e entrega diretamente na plataforma.',
      },
      {
        open: false,
        q: 'As faturas ficam arquivadas em conformidade?',
        a: 'Sim. O arquivo em conformidade está incluído, com acesso seguro e pronto para o contabilista.',
      },
    ],
    ctaLead: 'Libera tempo per la tua impresa ',
    ctaHighlight: 'grazie all\x27AI',
    ctaDesc: 'Richiedi una prova gratuita senza impegno.',
  },
};

function Cta({ d }) {
  return (
    <section className="t-cta">
      <h2>
        {d.ctaLead}
        <span className="txt-cobalt">{d.ctaHighlight}</span>
      </h2>
      <p>{d.ctaDesc}</p>
      <Link className="btn btn-primary" href="https://app.avren.it/login">
        {d.ctaPrimary}
      </Link>
    </section>
  );
}



export default function InvoicingPage() {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.it;
  const [slideIdx, setSlideIdx] = useState(0);

  return (
    <main className="t-page f-page" data-invoicing-lang={lang}>
      <section className="t-hero">
        <div className="t-hero-copy">
          <div className="t-why-pill t-pill-with-icon">
            <span className="pill-icon-slot">public/assets/icons/{d.pillIcon}</span>
            <span>{d.pill}</span>
          </div>
          <h1>
            {d.heroLead}
            <span className="txt-cobalt">{d.heroHighlight}</span>
          </h1>
          <p>{d.heroDesc}</p>
          <div className="t-hero-actions">
            <Link className="btn btn-primary" href="https://app.avren.it/login">
              {d.ctaPrimary}
            </Link>
          </div>
        </div>
        <Slot file="fatturazione-01-hero.png" />
      </section>

      <section className="t-why">
        <div className="t-why-pill">{d.whyPill}</div>
        <h2>
          {d.whyLead}
          <span className="txt-cobalt">{d.whyHighlight}</span>
        </h2>
        <div className="t-cards t-cards-4">
          {d.whyCards.map((card) => (
            <div className="t-card" key={card.title}>
              <IconSlot file={card.icon} />
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="t-platform-band" id="come-funziona">
        <div className="t-platform-head">
          <div className="t-why-pill">{d.platformPill}</div>
          <h2>
            {d.platformLead}
            <span className="txt-cobalt">{d.platformHighlight}</span>
          </h2>
        </div>

        {d.steps.map((step) => (
          <section
            className={`t-section${step.flip ? ' t-flip' : ''}`}
            key={step.num}
          >
            <div className="t-copy">
              <div className="t-step-kicker-row">
            <span className="t-step-num">{step.num}</span>
            <span className="t-eyebrow">{step.eyebrow}</span>
          </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
            <Slot file={step.file} />
          </section>
        ))}
      </div>

      <section className="f-ai-block">
        <div className="f-ai-header-center">
          <div className="t-why-pill">{d.aiPill}</div>
          <h2>
            {d.aiLead}
            <span className="txt-cobalt">{d.aiHighlight}</span>
          </h2>
        </div>

        <div className="f-ai-stage">
          <button
            type="button"
            aria-label={d.prevLabel}
            className="f-icon-btn f-side-arrow"
            onClick={() =>
              setSlideIdx((prev) => (prev === 0 ? d.aiSlides.length - 1 : prev - 1))
            }
          >
            <ChevronLeft size={18} />
          </button>

          <div className="t-cards t-cards-3 f-ai-cards-grid">
            {d.aiSlides[slideIdx].map((card) => (
              <article className="t-card f-ai-card f-ai-card-nohover" key={card.title}>
                <div className="f-ai-badge-wrap">
                  <span className="f-ai-badge-card">{card.tag}</span>
                </div>
                <h3 className="f-ai-card-title">{card.title}</h3>
                <p className="f-ai-card-desc">{card.desc}</p>
                <Slot file={card.file} className="t-card-img-slot f-ai-card-img" />
              </article>
            ))}
          </div>

          <button
            type="button"
            aria-label={d.nextLabel}
            className="f-icon-btn f-side-arrow"
            onClick={() => setSlideIdx((prev) => (prev + 1) % d.aiSlides.length)}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="f-step-dots" role="group" aria-label="Stato avanzamento schede AI">
          {d.aiSlides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Vai alla scheda ${idx + 1}`}
              aria-pressed={slideIdx === idx}
              className={`f-step-dot ${slideIdx === idx ? "is-active" : ""}`}
              onClick={() => setSlideIdx(idx)}
            />
          ))}
        </div>
      </section>

      <section className="t-audience t-audience-navy">
        <div className="t-why-pill">{d.audiencePill}</div>
        <h2>{d.audienceTitle}</h2>
        <div className="t-cards t-cards-3">
          {d.audienceCards.map((card) => (
            <Link href={card.href} className="t-card t-audience-link" key={card.title}>
              <IconSlot file={card.icon} />
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="t-faq">
        <p className="t-eyebrow">{d.faqEyebrow}</p>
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
