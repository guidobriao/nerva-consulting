'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSite } from './SiteProvider';

function Slot({ file }) {
  return (
    <div className="img-slot">
      <span>public/assets/images/{file}</span>
    </div>
  );
}

const CONTENT = {
  it: {
    heroEyebrow: 'NERVA / COMMERCIALISTA',
    heroPill: 'Software di contabilità',
    heroTitlePrefix: 'Il software AI di contabilità che ',
    heroTitleHighlight: 'fa le cose per te',
    heroDesc:
      "Soffocato dall'operatività? Scegli Nerva, il software potenziato dall'AI che fa le cose per te. Così puoi dedicare più tempo a consulenza e clienti.",
    ctaInfo: 'Ottieni informazioni',
    ctaHow: 'Come funziona',
    introEyebrow: 'Cosa fa Nerva per commercialisti',
    introTitlePrefix: 'Meno operatività. ',
    introTitleHighlight: 'Più consulenza',
    features: [
      {
        num: '01',
        badgeTitle: 'Centralizzazione dati',
        title: 'Conti, fatture, scadenze: tutto in un unico posto',
        desc: 'Niente più dati sparsi o estratti conto da rincorrere. Con Nerva hai le fatture dei tuoi clienti sempre aggiornate e i conti collegati, davvero!',
        bullets: [
          '✓ Conti connessi in 2 click, aggiornati più volte al giorno',
          '✓ Cassetto fiscale e fatturazione collegati',
          '✓ Recuperiamo quietanze F24, fatture estere e prospetti paghe',
        ],
        file: 'commercialisti-02-centralizzazione.png',
        flip: false,
      },
      {
        num: '02',
        badgeTitle: 'Contabilità agentica',
        title: 'Fino al 95% di registrazioni automatizzate',
        desc: 'Nerva fa una proposta automatica per le registrazioni contabili, tu puoi accettare o fare una modifica e poi confermare.',
        bullets: [
          '✓ Proposta di registrazione per fatture, corrispettivi e movimenti bancari',
          '✓ Prima nota automatica: identificazione commissioni, rilevamento e registrazione cespiti',
          '✓ Contabilizzazione prospetto paghe automatico',
        ],
        file: 'commercialisti-03-contabilita.png',
        flip: true,
      },
      {
        num: '03',
        badgeTitle: 'Consulenza avanzata',
        title: 'Più tempo per consulenza, analisi e strategia',
        desc: "Quando l'AI Nerva ti libera dall'operatività, puoi iniziare a fare un nuovo tipo di consulenza strategica ai clienti del tuo studio.",
        bullets: [
          '✓ Predizione flussi di cassa futuri',
          '✓ Analisi acquisti e variazione prezzi',
          '✓ Offri di più ai tuoi clienti con Nerva Tesoreria',
        ],
        file: 'commercialisti-04-consulenza.png',
        flip: false,
      },
    ],
    videoEyebrow: 'Un nuovo prodotto',
    videoTitlePrefix: 'Perché abbiamo fatto ',
    videoTitleHighlight: 'un software per i commercialisti',
    videoFile: 'commercialisti-05-video.png',
    stepsEyebrow: 'Come iniziare',
    stepsTitlePrefix: 'Come inizi a lavorare ',
    stepsTitleHighlight: 'con Nerva',
    stepsSub:
      "Un percorso lineare, seguito dal nostro team: dalla prima richiesta alla demo, fino all'onboarding. Ti accompagniamo passo passo, partendo anche da un solo cliente.",
    prevAria: 'Passaggio precedente',
    nextAria: 'Passaggio successivo',
    dotsAria: 'Stato avanzamento passaggi',
    steps: [
      {
        n: '1',
        tab: 'Richiedi',
        title: 'Richiedi informazioni',
        desc: 'Compila il form: ti ricontattiamo noi, senza impegno.',
        file: 'commercialisti-step-1-richiedi.png',
      },
      {
        n: '2',
        tab: 'Demo',
        title: 'Demo con il nostro team',
        desc: "Ti mostriamo Nerva al lavoro e importiamo il tuo piano dei conti così com'è, senza riorganizzare la tua contabilità.",
        file: 'commercialisti-step-2-demo.png',
      },
      {
        n: '3',
        tab: 'Onboarding',
        title: 'Attivazione e onboarding',
        desc: "Decidi di partire? Ti accompagniamo nell'onboarding anche per un solo cliente, poi estendi agli altri se e quando vuoi.",
        file: 'commercialisti-step-3-onboarding.png',
      },
    ],
    faqEyebrow: 'Domande frequenti',
    faqTitle: 'Hai delle domande?',
    faqs: [
      {
        open: true,
        q: 'Devo cambiare il mio piano dei conti per usare Nerva?',
        a: "No. Se preferisci, importiamo il tuo piano dei conti così com'è: non devi riorganizzare nulla per iniziare. Per sfruttare Nerva al suo massimo potenziale, invece, puoi effettuare la migrazione in soli 30 minuti.",
      },
      {
        open: false,
        q: "Come usate l'AI per la contabilità?",
        a: "L'AI propone la registrazione per fatture, corrispettivi e movimenti bancari; tu confermi o fai una modifica. Il sistema impara di volta in volta e migliora a ogni utilizzo.",
      },
      {
        open: false,
        q: "Quanto controllo ho sull'accesso dei miei clienti ai dati?",
        a: 'Il controllo è sempre tuo: decidi tu quanti utenti invitare e quale livello di visibilità dare a ciascuno.',
      },
      {
        open: false,
        q: "Come funziona l'assistenza clienti?",
        a: "Nelle prime settimane programmeremo insieme delle sessioni di formazione gratuita. Poi avrai sempre l'assistenza diretta e supporto via chat e email del team di customer success di Nerva, no ticket. Per noi far sì che tu possa usare la piattaforma in modo ottimale è la nostra priorità.",
      },
      {
        open: false,
        q: 'Come avviene la migrazione delle contabilità in Nerva?',
        a: "La migrazione della contabilità in Nerva è un processo estremamente semplice e guidato che non richiede competenze tecniche. L'intera operazione si completa in circa 30 minuti, permettendoti di essere subito operativo sulla piattaforma.",
      },
    ],
    formEyebrow: 'Parliamo del tuo studio',
    formTitlePrefix: 'Scopri cosa fa Nerva per i ',
    formTitleHighlight: 'commercialisti',
    formDesc:
      'Senza impegno: ti chiamiamo e ti raccontiamo cosa facciamo per gli Studi. E cosa potremmo fare per il tuo.',
    formCardTitle: 'Compila il form',
    formCardSub: 'Ti ricontatteremo nei prossimi giorni per rispondere alle tue domande.',
    labelNome: 'Nome *',
    placeholderNome: 'Il tuo nome',
    labelCognome: 'Cognome *',
    placeholderCognome: 'Il tuo cognome',
    labelEmail: 'Email di lavoro *',
    placeholderEmail: 'nome@impresa.it',
    labelCellulare: 'Cellulare aziendale *',
    placeholderCellulare: '+39 ',
    defaultPhone: '+39 ',
    privacyBefore: 'Confermo di aver preso visione dell\'',
    privacyLinkText: 'informativa sulla Privacy',
    privacyAfter: ' di Nerva.',
    submitLabel: 'Continua →',
    successTitle: 'Richiesta inviata!',
    successDescPrefix: 'Grazie ',
    successDescMid: ', il nostro team ti ricontatterà presto all\'indirizzo ',
    successDescSuffix: '.',
    resetLabel: 'Nuova richiesta',
  },
  en: {
    heroEyebrow: 'NERVA / ACCOUNTANTS',
    heroPill: 'Accounting software',
    heroTitlePrefix: 'The AI accounting software that ',
    heroTitleHighlight: 'does the work for you',
    heroDesc:
      'Overwhelmed by manual tasks? Choose Nerva, the AI-powered software that does the work for you so you can dedicate more time to advisory and clients.',
    ctaInfo: 'Get information',
    ctaHow: 'How it works',
    introEyebrow: 'What Nerva does for accountants',
    introTitlePrefix: 'Less manual work. ',
    introTitleHighlight: 'More advisory',
    features: [
      {
        num: '01',
        badgeTitle: 'Data centralization',
        title: 'Accounts, invoices, deadlines: everything in one place',
        desc: 'No more scattered data or chasing bank statements. With Nerva, your clients’ invoices stay up to date and bank accounts stay connected!',
        bullets: [
          '✓ Bank accounts connected in 2 clicks, synced multiple times a day',
          '✓ Tax portal and e-invoicing connected',
          '✓ Automatic retrieval of tax receipts, foreign invoices, and payroll slips',
        ],
        file: 'commercialisti-02-centralizzazione.png',
        flip: false,
      },
      {
        num: '02',
        badgeTitle: 'Agentic accounting',
        title: 'Up to 95% automated entries',
        desc: 'Nerva generates automatic accounting entry proposals-you can accept, edit, and confirm.',
        bullets: [
          '✓ Entry proposals for invoices, receipts, and bank transactions',
          '✓ Automated journal entries: fee detection, asset tracking, and booking',
          '✓ Automated payroll accounting',
        ],
        file: 'commercialisti-03-contabilita.png',
        flip: true,
      },
      {
        num: '03',
        badgeTitle: 'Advanced advisory',
        title: 'More time for advisory, analysis, and strategy',
        desc: 'When Nerva AI frees you from routine operations, you can deliver a new kind of strategic advisory to your firm’s clients.',
        bullets: [
          '✓ Future cash flow forecasting',
          '✓ Purchasing analysis and price variance tracking',
          '✓ Offer more to your clients with Nerva Cash Management',
        ],
        file: 'commercialisti-04-consulenza.png',
        flip: false,
      },
    ],
    videoEyebrow: 'A new product',
    videoTitlePrefix: 'Why we built ',
    videoTitleHighlight: 'software for accountants',
    videoFile: 'commercialisti-05-video.png',
    stepsEyebrow: 'How to get started',
    stepsTitlePrefix: 'How you start working ',
    stepsTitleHighlight: 'with Nerva',
    stepsSub:
      'A clear journey guided by our team: from initial request to demo and onboarding. We support you step by step, starting with even a single client.',
    prevAria: 'Previous step',
    nextAria: 'Next step',
    dotsAria: 'Step progress',
    steps: [
      {
        n: '1',
        tab: 'Request',
        title: 'Request information',
        desc: 'Fill out the form: we will reach out with no obligation.',
        file: 'commercialisti-step-1-richiedi.png',
      },
      {
        n: '2',
        tab: 'Demo',
        title: 'Demo with our team',
        desc: 'We show you Nerva in action and import your chart of accounts as is, without reorganizing your accounting setup.',
        file: 'commercialisti-step-2-demo.png',
      },
      {
        n: '3',
        tab: 'Onboarding',
        title: 'Activation and onboarding',
        desc: 'Ready to begin? We guide your onboarding starting with even a single client, then scale to others whenever you choose.',
        file: 'commercialisti-step-3-onboarding.png',
      },
    ],
    faqEyebrow: 'Frequently asked questions',
    faqTitle: 'Have questions?',
    faqs: [
      {
        open: true,
        q: 'Do I have to change my chart of accounts to use Nerva?',
        a: 'No. If you prefer, we import your chart of accounts as is-no need to reorganize anything to get started. To unlock Nerva’s full potential, you can complete migration in just 30 minutes.',
      },
      {
        open: false,
        q: 'How do you use AI for accounting?',
        a: 'AI proposes entries for invoices, receipts, and bank movements; you confirm or make edits. The system learns over time and improves with every use.',
      },
      {
        open: false,
        q: 'How much control do I have over my clients’ access to data?',
        a: 'You always stay in control: you decide how many users to invite and what visibility level each one gets.',
      },
      {
        open: false,
        q: 'How does customer support work?',
        a: 'In the first few weeks we schedule free training sessions together. Afterward, you always have direct support via chat and email from Nerva’s customer success team-no tickets. Helping you get the most out of the platform is our priority.',
      },
      {
        open: false,
        q: 'How does accounting migration to Nerva work?',
        a: 'Migrating accounting data to Nerva is a simple, guided process that requires no technical expertise. The entire setup takes around 30 minutes so you can get started right away.',
      },
    ],
    formEyebrow: 'Let’s talk about your firm',
    formTitlePrefix: 'Discover what Nerva does for ',
    formTitleHighlight: 'accountants',
    formDesc:
      'No obligation: we call you and share how we help accounting firms-and how we can help yours.',
    formCardTitle: 'Fill out the form',
    formCardSub: 'We will get back to you in the coming days to answer your questions.',
    labelNome: 'First name *',
    placeholderNome: 'Your first name',
    labelCognome: 'Last name *',
    placeholderCognome: 'Your last name',
    labelEmail: 'Work email *',
    placeholderEmail: 'name@company.com',
    labelCellulare: 'Work mobile *',
    placeholderCellulare: '+39 ',
    defaultPhone: '+39 ',
    privacyBefore: 'I confirm I have read Nerva’s ',
    privacyLinkText: 'Privacy Policy',
    privacyAfter: '.',
    submitLabel: 'Continue →',
    successTitle: 'Request sent!',
    successDescPrefix: 'Thank you ',
    successDescMid: ', our team will contact you shortly at ',
    successDescSuffix: '.',
    resetLabel: 'New request',
  },
  pt: {
    heroEyebrow: 'NERVA / CONTABILISTAS',
    heroPill: 'Software de contabilidade',
    heroTitlePrefix: 'O software de contabilidade com IA que ',
    heroTitleHighlight: 'faz tudo por si',
    heroDesc:
      'Sobrecarregado com tarefas operacionais? Escolha a Nerva, o software com IA que faz o trabalho por si para dedicar mais tempo à consultoria e aos clientes.',
    ctaInfo: 'Obter informações',
    ctaHow: 'Como funciona',
    introEyebrow: 'O que a Nerva faz pelos contabilistas',
    introTitlePrefix: 'Menos trabalho manual. ',
    introTitleHighlight: 'Mais consultoria',
    features: [
      {
        num: '01',
        badgeTitle: 'Centralização de dados',
        title: 'Contas, faturas, prazos: tudo num só lugar',
        desc: 'Chega de dados dispersos ou extratos bancários por cobrar. Com a Nerva, as faturas dos seus clientes estão sempre atualizadas e as contas ligadas!',
        bullets: [
          '✓ Contas ligadas em 2 cliques, atualizadas várias vezes ao dia',
          '✓ Portal fiscal e faturação integrados',
          '✓ Recolha automática de comprovativos fiscais, faturas estrangeiras e recibos de vencimento',
        ],
        file: 'commercialisti-02-centralizzazione.png',
        flip: false,
      },
      {
        num: '02',
        badgeTitle: 'Contabilidade agêntica',
        title: 'Até 95% de lançamentos automatizados',
        desc: 'A Nerva gera propostas automáticas de lançamentos contabilísticos-pode aceitar, ajustar e confirmar.',
        bullets: [
          '✓ Propostas de lançamento para faturas, talões e movimentos bancários',
          '✓ Diário automático: identificação de comissões, registo e controlo de ativos',
          '✓ Contabilização automática de processamento salarial',
        ],
        file: 'commercialisti-03-contabilita.png',
        flip: true,
      },
      {
        num: '03',
        badgeTitle: 'Consultoria avançada',
        title: 'Mais tempo para consultoria, análise e estratégia',
        desc: 'Quando a IA da Nerva o liberta das tarefas rotineiras, pode prestar uma consultoria estratégica de alto valor aos clientes do seu escritório.',
        bullets: [
          '✓ Previsão de fluxos de caixa futuros',
          '✓ Análise de compras e variação de preços',
          '✓ Ofereça mais aos seus clientes com a Tesouraria Nerva',
        ],
        file: 'commercialisti-04-consulenza.png',
        flip: false,
      },
    ],
    videoEyebrow: 'Um novo produto',
    videoTitlePrefix: 'Porque criámos ',
    videoTitleHighlight: 'um software para contabilistas',
    videoFile: 'commercialisti-05-video.png',
    stepsEyebrow: 'Como começar',
    stepsTitlePrefix: 'Como começa a trabalhar ',
    stepsTitleHighlight: 'com a Nerva',
    stepsSub:
      'Um percurso simples, acompanhado pela nossa equipa: do primeiro pedido à demonstração e ao onboarding. Acompanhamos passo a passo, mesmo a partir de um único cliente.',
    prevAria: 'Passo anterior',
    nextAria: 'Passo seguinte',
    dotsAria: 'Progresso dos passos',
    steps: [
      {
        n: '1',
        tab: 'Pedir',
        title: 'Pedir informações',
        desc: 'Preencha o formulário: entramos em contacto sem compromisso.',
        file: 'commercialisti-step-1-richiedi.png',
      },
      {
        n: '2',
        tab: 'Demo',
        title: 'Demonstração com a nossa equipa',
        desc: 'Mostramos a Nerva em ação e importamos o seu plano de contas tal como está, sem reorganizar a sua contabilidade.',
        file: 'commercialisti-step-2-demo.png',
      },
      {
        n: '3',
        tab: 'Onboarding',
        title: 'Ativação e onboarding',
        desc: 'Pronto para avançar? Acompanhamos o onboarding mesmo com um único cliente e alargamos aos restantes quando quiser.',
        file: 'commercialisti-step-3-onboarding.png',
      },
    ],
    faqEyebrow: 'Perguntas frequentes',
    faqTitle: 'Tem dúvidas?',
    faqs: [
      {
        open: true,
        q: 'Tenho de alterar o meu plano de contas para usar a Nerva?',
        a: 'Não. Se preferir, importamos o seu plano de contas tal como está-não precisa de reorganizar nada para começar. Para aproveitar todo o potencial da Nerva, pode concluir a migração em apenas 30 minutos.',
      },
      {
        open: false,
        q: 'Como utilizam a IA na contabilidade?',
        a: 'A IA propõe lançamentos para faturas, talões e movimentos bancários; o contabilista confirma ou edita. O sistema aprende continuamente e melhora a cada utilização.',
      },
      {
        open: false,
        q: 'Que controlo tenho sobre o acesso dos meus clientes aos dados?',
        a: 'O controlo é sempre seu: decide quantos utilizadores convidar e que nível de visibilidade atribuir a cada um.',
      },
      {
        open: false,
        q: 'Como funciona o apoio ao cliente?',
        a: 'Nas primeiras semanas agendamos sessões de formação gratuitas. Depois tem sempre apoio direto via chat e email da equipa de customer success da Nerva, sem sistemas de tickets. Garantir o melhor uso da plataforma é a nossa prioridade.',
      },
      {
        open: false,
        q: 'Como decorre a migração da contabilidade para a Nerva?',
        a: 'Migrar a contabilidade para a Nerva é um processo simples e guiado que não exige conhecimentos técnicos. Todo o processo demora cerca de 30 minutos para começar de imediato.',
      },
    ],
    formEyebrow: 'Falemos sobre o seu escritório',
    formTitlePrefix: 'Descubra o que a Nerva faz pelos ',
    formTitleHighlight: 'contabilistas',
    formDesc:
      'Sem compromisso: ligamos e explicamos como apoiamos os escritórios de contabilidade-e o que podemos fazer pelo seu.',
    formCardTitle: 'Preencha o formulário',
    formCardSub: 'Entraremos em contacto nos próximos dias para responder às suas questões.',
    labelNome: 'Nome *',
    placeholderNome: 'O seu nome',
    labelCognome: 'Apelido *',
    placeholderCognome: 'O seu apelido',
    labelEmail: 'Email profissional *',
    placeholderEmail: 'nome@empresa.pt',
    labelCellulare: 'Telemóvel profissional *',
    placeholderCellulare: '+39 ',
    defaultPhone: '+39 ',
    privacyBefore: 'Confirmo que tomei conhecimento da ',
    privacyLinkText: 'Política de Privacidade',
    privacyAfter: ' da Nerva.',
    submitLabel: 'Continuar →',
    successTitle: 'Pedido enviado!',
    successDescPrefix: 'Obrigado ',
    successDescMid: ', a nossa equipa entrará em contacto em breve através de ',
    successDescSuffix: '.',
    resetLabel: 'Novo pedido',
  },
};

export default function AccountantsPage() {
  const { lang } = useSite();
  const d = CONTENT[lang] || CONTENT.it;

  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    nome: '',
    cognome: '',
    email: '',
    cellulare: '+39 ',
    privacy: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const current = d.steps[activeStep] || d.steps[0];

  function handleSubmit(e) {
    e.preventDefault();
    if (!formData.nome.trim() || !formData.cognome.trim() || !formData.email.trim() || !formData.privacy) {
      return;
    }
    setSubmitted(true);
  }

  return (
    <main className="acc-page">
      <section className="acc-hero">
        <div className="acc-hero-copy">
          <span className="acc-hero-pill"><span className="icon-slot">public/assets/icons/hero-accountants.svg</span> {d.heroPill}</span>
          <h1>
            {d.heroTitlePrefix}
            <span className="txt-cobalt">{d.heroTitleHighlight}</span>
          </h1>
          <p>{d.heroDesc}</p>
          <div className="acc-hero-actions">
            <a className="button primary" href="#form-commercialisti">{d.ctaInfo}</a>
            <Link className="button acc-btn-ghost" href="/how-it-works/">{d.ctaHow}</Link>
          </div>
        </div>
        <Slot file="commercialisti-01-hero.png" />
      </section>

      <div className="acc-cobalt-band">
        <div className="acc-intro-head" id="come-funziona">
          <p className="acc-eyebrow acc-eyebrow-normalcase">{d.introEyebrow}</p>
          <h2>
            {d.introTitlePrefix}
            <span className="txt-cobalt">{d.introTitleHighlight}</span>
          </h2>
        </div>

        {d.features.map((feat) => (
          <section
            key={feat.num}
            className={feat.flip ? 'acc-section acc-flip' : 'acc-section'}
          >
            <div className="acc-copy">
              <div className="acc-step-row">
                <span className="acc-step-num-card">{feat.num}</span>
                <span className="acc-step-title-outside">{feat.badgeTitle}</span>
              </div>
              <h2>{feat.title}</h2>
              <p>{feat.desc}</p>
              <ul className="acc-list">
                {feat.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <Slot file={feat.file} />
          </section>
        ))}

        <div className="acc-mid-divider" />

        <section className="acc-video-block">
          <p className="acc-eyebrow acc-eyebrow-normalcase">{d.videoEyebrow}</p>
          <h2>
            {d.videoTitlePrefix}
            <span>{d.videoTitleHighlight}</span>
          </h2>
          <Slot file={d.videoFile} />
        </section>
      </div>

      <section className="acc-steps">
        <div className="acc-steps-head">
          <p className="acc-eyebrow acc-eyebrow-normalcase">{d.stepsEyebrow}</p>
          <h2>
            {d.stepsTitlePrefix}
            <span className="txt-cobalt">{d.stepsTitleHighlight}</span>
          </h2>
          <p className="acc-sub">{d.stepsSub}</p>
        </div>

        <div className="acc-step-tabs" role="tablist">
          {d.steps.map((s, idx) => (
            <button
              key={s.n}
              type="button"
              role="tab"
              aria-selected={activeStep === idx}
              className={`acc-step-tab ${activeStep === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStep(idx)}
            >
              <span className="acc-step-num">{s.n}</span>
              <span>{s.tab}</span>
            </button>
          ))}
        </div>

        <div className="acc-step-carousel">
          <button
            type="button"
            className="acc-step-arrow acc-step-prev"
            aria-label={d.prevAria}
            onClick={() => setActiveStep((prev) => (prev - 1 + d.steps.length) % d.steps.length)}
          >
            &lsaquo;
          </button>
          <div className="acc-step-panel">
            <div className="acc-step-copy">
              <h3>{current.title}</h3>
              <p>{current.desc}</p>
            </div>
            <Slot file={current.file} />
          </div>
          <button
            type="button"
            className="acc-step-arrow acc-step-next"
            aria-label={d.nextAria}
            onClick={() => setActiveStep((prev) => (prev + 1) % d.steps.length)}
          >
            &rsaquo;
          </button>
        </div>

        <div className="acc-step-dots" role="group" aria-label={d.dotsAria}>
          {d.steps.map((s, idx) => (
            <button
              key={s.n}
              type="button"
              aria-label={`${s.n}: ${s.tab}`}
              aria-pressed={activeStep === idx}
              className={`acc-step-dot ${activeStep === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStep(idx)}
            />
          ))}
        </div>

        <div className="acc-steps-cta">
          <a className="button dark" href="#form-commercialisti">{d.ctaInfo}</a>
        </div>
      </section>

      <div className="acc-mid-divider" />

      <section className="p-faq">
        <p className="p-eyebrow acc-eyebrow-normalcase">{d.faqEyebrow}</p>
        <h2>{d.faqTitle}</h2>
        {d.faqs.map((item) => (
          <details key={item.q} open={item.open || undefined}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </section>

      <section className="acc-form-section acc-form-split-wrap" id="form-commercialisti">
        <div className="acc-form-split-card">
          <div className="acc-form-left">
            <p className="acc-eyebrow acc-eyebrow-normalcase">{d.formEyebrow}</p>
            <h2>
              {d.formTitlePrefix}
              <span className="txt-cobalt">{d.formTitleHighlight}</span>
            </h2>
            <p>{d.formDesc}</p>
          </div>

          <div className="acc-form-divider-v" aria-hidden="true" />

          <div className="acc-form-card">
            <h3>{d.formCardTitle}</h3>
            <p className="acc-form-sub">{d.formCardSub}</p>

            {submitted ? (
              <div className="acc-form-success">
                <strong>{d.successTitle}</strong>
                <p>
                  {d.successDescPrefix}
                  {formData.nome}
                  {d.successDescMid}
                  {formData.email}
                  {d.successDescSuffix}
                </p>
                <button
                  type="button"
                  className="button dark"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      nome: '',
                      cognome: '',
                      email: '',
                      cellulare: d.defaultPhone,
                      privacy: false,
                    });
                  }}
                >
                  {d.resetLabel}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="acc-form">
                <label className="acc-field">
                  <span>{d.labelNome}</span>
                  <input
                    type="text"
                    required
                    placeholder={d.placeholderNome}
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  />
                </label>

                <label className="acc-field">
                  <span>{d.labelCognome}</span>
                  <input
                    type="text"
                    required
                    placeholder={d.placeholderCognome}
                    value={formData.cognome}
                    onChange={(e) => setFormData({ ...formData, cognome: e.target.value })}
                  />
                </label>

                <label className="acc-field">
                  <span>{d.labelEmail}</span>
                  <input
                    type="email"
                    required
                    placeholder={d.placeholderEmail}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </label>

                <label className="acc-field">
                  <span>{d.labelCellulare}</span>
                  <input
                    type="tel"
                    required
                    placeholder={d.placeholderCellulare}
                    value={formData.cellulare}
                    onChange={(e) => setFormData({ ...formData, cellulare: e.target.value })}
                  />
                </label>

                <label className="acc-check">
                  <input
                    type="checkbox"
                    required
                    checked={formData.privacy}
                    onChange={(e) => setFormData({ ...formData, privacy: e.target.checked })}
                  />
                  <span>
                    {d.privacyBefore}
                    <Link href="/privacy-policy/">{d.privacyLinkText}</Link>
                    {d.privacyAfter}
                  </span>
                </label>

                <button type="submit" className="button dark acc-submit">
                  {d.submitLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
