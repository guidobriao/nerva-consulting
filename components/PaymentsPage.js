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

function IconSlot({ file }) {
  return (
    <div className="t-card-icon-slot">
      <span>public/assets/icons/{file}</span>
    </div>
  );
}

const COPY = {
  it: {
    pill: 'Pagamenti aziendali',
    heroLead: 'Fai tutti i pagamenti aziendali ',
    heroHighlight: 'in un unico posto',
    heroDesc:
      'Paga fornitori, F24 e bonifici massivi direttamente da Nerva, senza cambiare conto e senza costi aggiuntivi.',
    ctaPrimary: 'Get started',
    howItWorks: 'How it works',
    platformPill: 'La piattaforma',
    platformLead: 'Che tipo di pagamenti puoi fare ',
    platformHighlight: 'con Nerva',
    steps: [
      {
        num: '01',
        eyebrow: 'F24',
        title: 'Pagamenti F24 automatici',
        desc: "Paga i tuoi F24 online con Nerva: l'AI estrae i dati in automatico e paghi tutto in un click. Disponibile con il conto Nerva, programmi il versamento e ci pensiamo noi alla scadenza.",
        file: 'pagamenti-02-f24.png',
        flip: false,
      },
      {
        num: '02',
        eyebrow: 'Da PDF',
        title: 'Pagamenti da PDF',
        desc: "Carica un documento da pagare (fattura, cedolino, proforma, preventivo): l'AI legge beneficiario, IBAN e importo e compila il bonifico al posto tuo. Tu controlli e confermi.",
        file: 'pagamenti-03-pdf.png',
        flip: true,
      },
      {
        num: '03',
        eyebrow: 'Bonifici',
        title: 'Bonifici singoli o massivi',
        desc: 'Disponi un singolo bonifico oppure seleziona i pagamenti che vuoi fare e procedi con un unico invio per tutti. Ideale per pagare più fornitori insieme, senza ripetere ogni volta gli stessi passaggi.',
        file: 'pagamenti-04-bonifici.png',
        flip: false,
      },
      {
        num: '04',
        eyebrow: 'Scadenzario',
        title: 'Pagamenti da scadenzario in un click',
        desc: 'Registri nello scadenzario F24, bonifici fornitori, stipendi e contributi, anche come ricorrenze, che tornano in lista da sole. Una sola vista con importi, date e stato: sai cosa esce e quando. Il pagamento degli F24 è incluso con il conto Nerva.',
        file: 'pagamenti-04-scadenzario.png',
        flip: true,
      },
    ],
    whyPill: 'Perché Nerva',
    whyLead: 'Perché fare i ',
    whyHighlight: 'pagamenti da Nerva',
    why1Title: 'Non serve cambiare conto',
    why1Desc:
      'Paghi dai conti che già usi, senza aprirne di nuovi. Colleghi le tue banche e disponi bonifici direttamente da Nerva.',
    why1Badge: '0€ di commissioni aggiuntive',
    why2Title: 'Risparmi tempo su ogni pagamento',
    why2Desc:
      "Paghi i fornitori più in fretta: niente IBAN e importi da ricopiare da un programma all'altro o dal PDF della fattura.",
    why3Title: 'Transazioni sicure',
    why3Desc:
      'Lo stesso livello di sicurezza della tua banca, con autorizzazione forte e connessione PSD2.',
    why4Title: 'Eviti errori',
    why4Desc:
      'Beneficiario, IBAN e importo si compilano da soli dalla fattura, con riconciliazione automatica.',
    audiencePill: 'A chi ci rivolgiamo',
    audienceTitle: 'Per chi è pensata Nerva',
    audienceCards: [
      {
        icon: 'invoicing-target-1.svg',
        title: 'Microimprese',
        desc: "Fatture, pagamenti, scadenze: gestisci tutto in un'unica piattaforma.",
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
        q: 'Che tipi di pagamenti posso fare con Nerva?',
        a: "Puoi pagare F24, bonifici singoli e massivi, stipendi, fornitori e contributi. Carichi un documento (fattura, cedolino, proforma, preventivo) e l'AI compila il bonifico al posto tuo, oppure paghi direttamente dallo scadenzario.",
      },
      {
        open: false,
        q: 'Quanto costano i pagamenti su Nerva?',
        a: 'I pagamenti tramite Nerva non hanno commissioni. Serve il conto Nerva, incluso nella piattaforma, per disporre bonifici, pagare F24 e programmare i versamenti.',
      },
      {
        open: false,
        q: 'Come funziona il pagamento degli F24?',
        a: "Carica il modello: l'AI estrae i dati, tu controlli e confermi. Se hai un conto Nerva attivo, programmi il versamento e l'F24 viene pagato in automatico alla scadenza.",
      },
      {
        open: false,
        q: 'Posso pagare più fornitori insieme?',
        a: 'Sì. Con il bonifico massivo selezioni i pagamenti che vuoi fare e procedi con un unico invio per tutti, senza ripetere ogni volta gli stessi passaggi.',
      },
      {
        open: false,
        q: 'I pagamenti sono sicuri?',
        a: 'Sì. Nerva opera tramite partner bancari autorizzati e ogni pagamento richiede la tua conferma. I dati sono protetti secondo gli standard di sicurezza del settore bancario.',
      },
    ],
    ctaLead: 'Libera tempo per la tua impresa ',
    ctaHighlight: "grazie all'AI",
    ctaDesc: 'Richiedi una prova gratuita senza impegno.'
  },
  en: {
    pill: 'Business payments',
    heroLead: 'Make all your business payments ',
    heroHighlight: 'in one place',
    heroDesc:
      'Pay suppliers, tax filings, and batch transfers directly from Nerva without changing bank accounts or paying extra fees.',
    ctaPrimary: 'Get started',
    howItWorks: 'How it works',
    platformPill: 'The platform',
    platformLead: 'What types of payments you can make ',
    platformHighlight: 'with Nerva',
    steps: [
      {
        num: '01',
        eyebrow: 'Tax payments',
        title: 'Automated tax form payments',
        desc: 'Pay tax forms online with Nerva: AI extracts the details automatically and you pay in one click. Available with your Nerva account, schedule the payment and we take care of it on the due date.',
        file: 'pagamenti-02-f24.png',
        flip: false,
      },
      {
        num: '02',
        eyebrow: 'From PDF',
        title: 'Payments from PDF',
        desc: 'Upload a document to pay (invoice, payslip, proforma, quote): AI reads beneficiary, IBAN, and amount and fills out the transfer for you. You review and confirm.',
        file: 'pagamenti-03-pdf.png',
        flip: true,
      },
      {
        num: '03',
        eyebrow: 'Transfers',
        title: 'Single or batch transfers',
        desc: 'Initiate a single transfer or select the payments you want to make and submit them all in one batch. Ideal for paying multiple suppliers at once without repeating the same steps.',
        file: 'pagamenti-04-bonifici.png',
        flip: false,
      },
      {
        num: '04',
        eyebrow: 'Payment schedule',
        title: 'One-click payments from your schedule',
        desc: 'Record tax filings, supplier transfers, payroll, and contributions in your schedule-including recurring items that reappear automatically. One view with amounts, dates, and status so you know what goes out and when.',
        file: 'pagamenti-04-scadenzario.png',
        flip: true,
      },
    ],
    whyPill: 'Why Nerva',
    whyLead: 'Why make ',
    whyHighlight: 'payments from Nerva',
    why1Title: 'No need to switch bank accounts',
    why1Desc:
      'Pay from the accounts you already use without opening new ones. Connect your banks and initiate transfers directly from Nerva.',
    why1Badge: '€0 additional fees',
    why2Title: 'Save time on every payment',
    why2Desc:
      'Pay suppliers faster: no IBANs or amounts to retype between tools or from invoice PDFs.',
    why3Title: 'Secure transactions',
    why3Desc:
      'The same security level as your bank, with strong customer authentication and PSD2 connection.',
    why4Title: 'Avoid mistakes',
    why4Desc:
      'Beneficiary, IBAN, and amount fill in automatically from the invoice, with automatic reconciliation.',
    audiencePill: 'Who we serve',
    audienceTitle: 'Who Nerva is built for',
    audienceCards: [
      {
        icon: 'invoicing-target-1.svg',
        title: 'Micro-enterprises',
        desc: 'Invoices, payments, deadlines: manage everything in one platform.',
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
        desc: 'Optimize turnaround times and improve your firm’s efficiency and profitability.',
        href: '/accountants/',
      },
    ],
    faqEyebrow: 'Frequently asked questions',
    faqTitle: 'Have questions?',
    faqs: [
      {
        open: true,
        q: 'What types of payments can I make with Nerva?',
        a: 'You can pay tax forms, single and batch transfers, payroll, suppliers, and contributions. Upload a document (invoice, payslip, proforma, quote) and AI fills out the transfer for you, or pay directly from the payment schedule.',
      },
      {
        open: false,
        q: 'How much do payments on Nerva cost?',
        a: 'Payments through Nerva have no extra fees. A Nerva account, included in the platform, is used to initiate transfers, pay tax forms, and schedule payments.',
      },
      {
        open: false,
        q: 'How do tax form payments work?',
        a: 'Upload the form: AI extracts the data, you review and confirm. With an active Nerva account, you schedule the payment and it is executed automatically on the due date.',
      },
      {
        open: false,
        q: 'Can I pay multiple suppliers at once?',
        a: 'Yes. With batch transfers you select the payments you want to make and send them all in a single submission without repeating the same steps.',
      },
      {
        open: false,
        q: 'Are payments secure?',
        a: 'Yes. Nerva operates through authorized banking partners and every payment requires your confirmation. Data is protected according to banking security standards.',
      },
    ],
    ctaLead: 'Free up time for your business ',
    ctaHighlight: 'with AI',
    ctaDesc: 'Request a free trial with no commitment.',
    trust: ['★ Excellent Trustpilot', '+5000 client companies', '100% Dedicated'],
  },
  pt: {
    pill: 'Pagamentos empresariais',
    heroLead: 'Faça todos os pagamentos da empresa ',
    heroHighlight: 'num único lugar',
    heroDesc:
      'Pague fornecedores, impostos e transferências em lote diretamente na Nerva, sem mudar de banco e sem comissões adicionais.',
    ctaPrimary: 'Experimentar agora',
    howItWorks: 'Como funciona',
    platformPill: 'A plataforma',
    platformLead: 'Que tipos de pagamentos pode fazer ',
    platformHighlight: 'com a Nerva',
    steps: [
      {
        num: '01',
        eyebrow: 'Impostos',
        title: 'Pagamentos de guias e impostos automáticos',
        desc: 'Pague impostos online com a Nerva: a IA extrai os dados automaticamente e paga tudo num clique. Disponível com a conta Nerva, agenda o pagamento e nós tratamos no vencimento.',
        file: 'pagamenti-02-f24.png',
        flip: false,
      },
      {
        num: '02',
        eyebrow: 'A partir de PDF',
        title: 'Pagamentos a partir de PDF',
        desc: 'Carregue um documento a pagar (fatura, recibo, proforma, orçamento): a IA lê beneficiário, IBAN e valor e preenche a transferência por si. Você revê e confirma.',
        file: 'pagamenti-03-pdf.png',
        flip: true,
      },
      {
        num: '03',
        eyebrow: 'Transferências',
        title: 'Transferências simples ou em lote',
        desc: 'Ordene uma transferência individual ou selecione os pagamentos que pretende fazer e avance num único envio. Ideal para pagar vários fornecedores em conjunto sem repetir passos.',
        file: 'pagamenti-04-bonifici.png',
        flip: false,
      },
      {
        num: '04',
        eyebrow: 'Vencimentos',
        title: 'Pagamentos a partir da agenda num clique',
        desc: 'Registe na agenda impostos, transferências a fornecedores, salários e contribuições-incluindo recorrências que voltam automaticamente à lista. Uma vista única com valores, datas e estado.',
        file: 'pagamenti-04-scadenzario.png',
        flip: true,
      },
    ],
    whyPill: 'Porquê a Nerva',
    whyLead: 'Porquê fazer os ',
    whyHighlight: 'pagamentos na Nerva',
    why1Title: 'Não precisa de mudar de conta',
    why1Desc:
      'Paga a partir das contas que já utiliza, sem abrir novas. Liga os seus bancos e ordena transferências diretamente na Nerva.',
    why1Badge: '0€ de comissões adicionais',
    why2Title: 'Poupa tempo em cada pagamento',
    why2Desc:
      'Paga a fornecedores mais depressa: sem IBANs nem valores para recopiar entre programas ou a partir do PDF da fatura.',
    why3Title: 'Transações seguras',
    why3Desc:
      'O mesmo nível de segurança do seu banco, com autenticação forte e ligação PSD2.',
    why4Title: 'Evita erros',
    why4Desc:
      'Beneficiário, IBAN e valor preenchem-se automaticamente a partir da fatura, com reconciliação automática.',
    audiencePill: 'A quem nos dirigimos',
    audienceTitle: 'Para quem foi pensada a Nerva',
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
        desc: 'Mantenha os números-chave sob controlo e planeie o crescimento da sua empresa.',
        href: '/how-it-works/',
      },
      {
        icon: 'invoicing-target-3.svg',
        title: 'Contabilistas',
        desc: 'Otimize tempos e melhore a eficiência e rentabilidade do seu escritório.',
        href: '/accountants/',
      },
    ],
    faqEyebrow: 'Perguntas frequentes',
    faqTitle: 'Tem dúvidas?',
    faqs: [
      {
        open: true,
        q: 'Que tipos de pagamentos posso fazer com a Nerva?',
        a: 'Pode pagar guias e impostos, transferências simples e em lote, salários, fornecedores e contribuições. Carrega um documento (fatura, recibo, proforma, orçamento) e a IA preenche a transferência por si, ou paga diretamente pela agenda.',
      },
      {
        open: false,
        q: 'Quanto custam os pagamentos na Nerva?',
        a: 'Os pagamentos através da Nerva não têm comissões adicionais. A conta Nerva, incluída na plataforma, permite ordenar transferências, pagar impostos e agendar pagamentos.',
      },
      {
        open: false,
        q: 'Como funciona o pagamento de guias e impostos?',
        a: 'Carrega o documento: a IA extrai os dados, você revê e confirma. Com uma conta Nerva ativa, agenda o pagamento e este é executado automaticamente no vencimento.',
      },
      {
        open: false,
        q: 'Posso pagar a vários fornecedores em simultâneo?',
        a: 'Sim. Com as transferências em lote seleciona os pagamentos a realizar e avança num único envio para todos, sem repetir os mesmos passos.',
      },
      {
        open: false,
        q: 'Os pagamentos são seguros?',
        a: 'Sim. A Nerva opera através de parceiros bancários autorizados e cada pagamento exige a sua confirmação. Os dados são protegidos segundo as normas de segurança bancária.',
      },
    ],
    ctaLead: 'Liberte tempo para a sua empresa ',
    ctaHighlight: 'com IA',
    ctaDesc: 'Peça uma demonstração gratuita sem compromisso.',
    trust: ['★ Excelente Trustpilot', '+5000 empresas clientes', 'Apoio dedicado'],
  },
};

function Cta({ d }) {
  return (
    <section className="t-cta p-cta-custom">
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



export default function PaymentsPage() {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.it;

  return (
    <main className="t-page p-page">
      <section className="t-hero">
        <div className="t-hero-copy">
          <div className="t-why-pill t-pill-with-icon">
            <span className="pill-icon-slot">public/assets/icons/hero-payments.svg</span>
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
            <Link className="btn btn-ghost" href="/how-it-works/">
              {d.howItWorks}
            </Link>
          </div>
        </div>
        <Slot file="pagamenti-01-hero.png" />
      </section>

      <div className="t-platform-band p-platform-white" id="come-funziona">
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

      <section className="p-why-shot">
        <div className="p-why-shot-head">
          <div className="t-why-pill">{d.whyPill}</div>
          <h2>
            {d.whyLead}
            <span className="txt-cobalt">{d.whyHighlight}</span>
          </h2>
        </div>

        <div className="p-shot-grid">
          <article className="p-shot-card p-shot-left">
            <IconSlot file="payments-why-1.svg" />
            <h3>{d.why1Title}</h3>
            <p>{d.why1Desc}</p>
            <span className="p-shot-pill">{d.why1Badge}</span>
          </article>

          <div className="p-shot-right">
            <article className="p-shot-card p-shot-top">
              <IconSlot file="payments-why-2.svg" />
              <div>
                <h3>{d.why2Title}</h3>
                <p>{d.why2Desc}</p>
              </div>
            </article>

            <div className="p-shot-bottom">
              <article className="p-shot-card p-shot-white">
                <IconSlot file="payments-why-3.svg" />
                <h3>{d.why3Title}</h3>
                <p>{d.why3Desc}</p>
              </article>

              <article className="p-shot-card p-shot-white">
                <IconSlot file="payments-why-4.svg" />
                <h3>{d.why4Title}</h3>
                <p>{d.why4Desc}</p>
              </article>
            </div>
          </div>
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
