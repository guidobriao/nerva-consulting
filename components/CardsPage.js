'use client';

import { useState } from 'react';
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
    pillIcon: 'hero-cards.svg',
    pill: 'Carte aziendali per PMI',
    heroLead: 'Carte aziendali fisiche e virtuali ',
    heroHighlight: 'per il tuo team',
    heroDesc:
      'Carte fisiche e virtuali per te e per il tuo team, con limiti di spesa, controllo in tempo reale e riconciliazione automatica. Tutto dalla piattaforma Nerva.',
    ctaPrimary: 'Prova ora',
    howItWorks: 'Come funziona',
    whyPill: 'Perché Nerva',
    whyLead: 'Perché scegliere le carte ',
    whyHighlight: 'Nerva',
    whyCards: [
      {
        icon: 'cards-why-1.svg',
        title: 'Fisiche e virtuali',
        desc: 'Carte di debito fisiche per trasferte e pagamenti in negozio e carte virtuali pronte subito per gli acquisti online.',
      },
      {
        icon: 'cards-why-2.svg',
        title: 'Limiti e regole su misura',
        desc: 'Imposta limiti di spesa, prelievi, pagamenti online ed esteri per ogni carta e blocca o riattiva in un click.',
      },
      {
        icon: 'cards-why-3.svg',
        title: 'Controllo in tempo reale',
        desc: 'Ogni transazione compare subito in piattaforma con categoria e nota spesa, senza raccogliere ricevute a fine mese.',
      },
      {
        icon: 'cards-why-4.svg',
        title: 'Fino al 3% di cashback',
        desc: 'Ricevi fino al 3% di cashback sui pagamenti con carta per i primi 6 mesi dall\x27attivazione.',
      },
    ],
    platformPill: 'Le carte',
    platformLead: 'Cosa puoi fare con le ',
    platformHighlight: 'carte di Nerva',
    steps: [
      {
        num: '01',
        eyebrow: 'Gestione spese',
        title: 'Controlla ogni spesa in tempo reale',
        desc: 'Ogni pagamento con carta compare subito in piattaforma, già categorizzato. Monitori quanto spende ogni persona e liberi tempo per concentrarti su ciò che conta davvero.',
        file: 'carte-03-spese.png',
        flip: false,
      },
      {
        num: '02',
        eyebrow: 'Personalizzazione',
        title: 'Imposta limiti di spesa e regole per il team',
        desc: 'Assegna limiti di spesa e regole chiare per ogni carta: prelievi, pagamenti online e all\x27estero. Con regole chiare, ogni team diventa più autonomo e tu mantieni il controllo.',
        file: 'carte-04-limiti.png',
        flip: true,
      },
      {
        num: '03',
        eyebrow: 'Fisica o virtuale',
        title: 'Emetti carte fisiche o virtuali in autonomia',
        desc: 'Ordini una carta fisica per pagamenti in negozio e trasferte, oppure crei una carta virtuale pronta all\x27istante per gli acquisti online. Quante ne vuoi, per tutto il team.',
        file: 'carte-05-fisica-virtuale.png',
        slotClass: 'c-slot-contained',
        flip: false,
      },
    ],
    flowPill: 'In 4 passaggi',
    flowLead: 'Come richiedere le ',
    flowHighlight: 'carte aziendali di Nerva',
    prevStepLabel: 'Passaggio precedente',
    nextStepLabel: 'Passaggio successivo',
    progressLabel: 'Stato avanzamento passaggi',
    goToStepLabel: (n, tab) => `Vai al passaggio ${n}: ${tab}`,
    cardSteps: [
      {
        n: '1',
        icon: 'card-step-1.svg',
        tab: 'Apri il conto',
        title: 'Apri il conto Nerva online',
        desc: "L'apertura del conto è 100% online e richiede pochi minuti, senza carta e senza code.",
      },
      {
        n: '2',
        icon: 'card-step-2.svg',
        tab: 'Scegli le carte',
        title: 'Scegli tipo e quantità',
        desc: 'Scegli quante carte ti servono e se le vuoi fisiche o virtuali: le attivi in autonomia, quando vuoi.',
      },
      {
        n: '3',
        icon: 'card-step-3.svg',
        tab: 'Ricevile a casa',
        title: 'Ricevi le carte a casa',
        desc: "Le carte fisiche arrivano direttamente all'indirizzo che indichi; quelle virtuali sono subito pronte all'uso.",
      },
      {
        n: '4',
        icon: 'card-step-4.svg',
        tab: 'Gestiscile',
        title: 'Gestisci tutto dalla piattaforma',
        desc: 'Imposti limiti di spesa, blocchi e sblocchi le carte e monitori ogni transazione in tempo reale, con riconciliazione automatica.',
      },
    ],
    beyondPill: 'Non solo carte',
    beyondLead: 'Cosa ottieni oltre alle ',
    beyondHighlight: 'carte aziendali',
    beyondPayments: {
      icon: 'cards-beyond-1.svg',
      title: 'Pagamenti aziendali',
      desc: 'Bonifici singoli e massivi, F24 e pagamenti strutturati direttamente dalla piattaforma.',
      cta: 'Scopri i pagamenti →',
    },
    beyondBudget: {
      icon: 'cards-beyond-2.svg',
      title: 'Budgeting e previsionale',
      desc: "Assegna budget al team e monitora i flussi di cassa in tempo reale con l'AI.",
    },
    beyondAccount: {
      icon: 'cards-beyond-3.svg',
      title: 'Conto online aziendale',
      desc: 'Un conto integrato con carte fisiche e virtuali e controllo centralizzato.',
    },
    beyondExpenses: {
      icon: 'cards-beyond-4.svg',
      title: 'Controllo delle spese',
      desc: 'Ogni spesa categorizzata e riconciliata in automatico, senza fogli di calcolo.',
    },
    audiencePill: 'A chi ci rivolgiamo',
    audienceTitle: 'Una tesoreria per ogni realtà',
    audienceCards: [
      {
        icon: 'cards-target-1.svg',
        title: 'Microimprese',
        desc: 'Spese sotto controllo e carte per te e i collaboratori senza burocrazia.',
        href: '/how-it-works/',
      },
      {
        icon: 'cards-target-2.svg',
        title: 'PMI',
        desc: 'Autonomia per i team con budget, limiti di spesa e riconciliazione automatica.',
        href: '/how-it-works/',
      },
      {
        icon: 'cards-target-3.svg',
        title: 'Commercialisti',
        desc: 'Note spese e movimenti già ordinati e riconciliati per la contabilità.',
        href: '/accountants/',
      },
    ],
    faqEyebrow: 'Domande frequenti',
    faqTitle: 'Hai delle domande?',
    faqs: [
      {
        open: true,
        q: 'Che tipo di carte sono disponibili?',
        a: 'Con Nerva hai carte di debito fisiche e virtuali, incluse per te e per il tuo team. Le carte fisiche sono pensate per pagamenti in negozio, prelievi e trasferte; le virtuali sono ideali per acquisti e abbonamenti online e sono attive all\x27istante.',
      },
      {
        open: false,
        q: 'Come si richiede una carta?',
        a: 'Apri il conto Nerva online in pochi minuti, scegli quante carte vuoi e di che tipo, e conferma. Le carte fisiche arrivano a casa in pochi giorni, mentre le virtuali sono subito pronte all\x27uso nella piattaforma.',
      },
      {
        open: false,
        q: 'Come controllo le spese fatte con le carte?',
        a: 'Ogni pagamento con carta compare in tempo reale in piattaforma, già categorizzato. Puoi impostare limiti di spesa per ogni carta, vedere quanto spende ciascuna persona e bloccare o riattivare una carta in qualsiasi momento.',
      },
      {
        open: false,
        q: 'Che differenza c\x27è tra carte fisiche e virtuali?',
        a: 'La carta fisica è una tessera che ricevi a casa e usi per pagamenti contactless, prelievi e trasferte. La carta virtuale esiste solo in formato digitale, è disponibile subito ed è perfetta per gli acquisti online: puoi crearla e disattivarla quando vuoi.',
      },
      {
        open: false,
        q: 'La richiesta del conto Nerva corrisponde all\x27apertura del conto?',
        a: 'La richiesta avvia la procedura di apertura: verifichiamo i dati e l\x27identità e, una volta approvata, il conto viene attivato con IBAN italiano e carte incluse. Da quel momento puoi ordinare e gestire tutte le carte dalla piattaforma.',
      },
    ],
    ctaLead: 'Libera tempo per la tua impresa ',
    ctaHighlight: 'grazie all\x27AI',
    ctaDesc: 'Richiedi una prova gratuita senza impegno.',
  },
  en: {
    pillIcon: 'hero-cards.svg',
    pill: 'Company cards for SMEs',
    heroLead: 'Physical and virtual company cards ',
    heroHighlight: 'for your team',
    heroDesc:
      'Physical and virtual cards for you and your team, with spending limits, real-time control, and automatic reconciliation—all inside Nerva.',
    ctaPrimary: 'Get started',
    howItWorks: 'How it works',
    whyPill: 'Why Nerva',
    whyLead: 'Why choose Nerva ',
    whyHighlight: 'company cards',
    whyCards: [
      {
        icon: 'cards-why-1.svg',
        title: 'Physical and virtual',
        desc: 'Physical debit cards for travel and in-store payments, plus virtual cards ready immediately for online spend.',
      },
      {
        icon: 'cards-why-2.svg',
        title: 'Custom limits and rules',
        desc: 'Set spending limits, ATM, online, and international rules per card and freeze or unfreeze in one click.',
      },
      {
        icon: 'cards-why-3.svg',
        title: 'Real-time visibility',
        desc: 'Every card transaction appears right away in Nerva with categories and notes—no end-of-month chasing.',
      },
      {
        icon: 'cards-why-4.svg',
        title: 'Up to 3% cashback',
        desc: 'Get up to 3% cashback on card spend during your first 6 months.',
      },
    ],
    platformPill: 'The cards',
    platformLead: 'What you can do with ',
    platformHighlight: 'Nerva cards',
    steps: [
      {
        num: '01',
        eyebrow: 'Expense tracking',
        title: 'Track every expense in real time',
        desc: 'Every card payment shows up immediately inside the platform, already categorized, so you see who spends what.',
        file: 'carte-03-spese.png',
        flip: false,
      },
      {
        num: '02',
        eyebrow: 'Customization',
        title: 'Set spending limits and team rules',
        desc: 'Assign clear limits and rules for each card—ATMs, online checkouts, and foreign spend—so teams stay autonomous under your control.',
        file: 'carte-04-limiti.png',
        flip: true,
      },
      {
        num: '03',
        eyebrow: 'Physical or virtual',
        title: 'Issue physical or virtual cards on demand',
        desc: 'Order physical cards for trips and shops or spin up virtual cards instantly for subscriptions and online purchases.',
        file: 'carte-05-fisica-virtuale.png',
        slotClass: 'c-slot-contained',
        flip: false,
      },
    ],
    flowPill: 'In 4 steps',
    flowLead: 'How to get ',
    flowHighlight: 'Nerva company cards',
    prevStepLabel: 'Previous step',
    nextStepLabel: 'Next step',
    progressLabel: 'Step progress',
    goToStepLabel: (n, tab) => `Go to step ${n}: ${tab}`,
    cardSteps: [
      {
        n: '1',
        icon: 'card-step-1.svg',
        tab: 'Open the account',
        title: 'Open your Nerva account online',
        desc: 'Account opening is 100% online and takes just a few minutes, with zero paperwork or queues.',
      },
      {
        n: '2',
        icon: 'card-step-2.svg',
        tab: 'Choose cards',
        title: 'Choose card types and count',
        desc: 'Pick how many physical and virtual cards you need and activate them independently whenever you want.',
      },
      {
        n: '3',
        icon: 'card-step-3.svg',
        tab: 'Receive at home',
        title: 'Receive cards at your address',
        desc: 'Physical cards ship to your chosen address while virtual cards are ready to use right away.',
      },
      {
        n: '4',
        icon: 'card-step-4.svg',
        tab: 'Manage them',
        title: 'Manage everything in the platform',
        desc: 'Set spending limits, freeze or unfreeze cards, and track every transaction in real time with automatic reconciliation.',
      },
    ],
    beyondPill: 'More than cards',
    beyondLead: 'What you get beyond ',
    beyondHighlight: 'company cards',
    beyondPayments: {
      icon: 'cards-beyond-1.svg',
      title: 'Business payments',
      desc: 'Single and batch transfers, tax payments, and structured payouts directly from the platform.',
      cta: 'Explore payments →',
    },
    beyondBudget: {
      icon: 'cards-beyond-2.svg',
      title: 'Budgeting and forecasting',
      desc: 'Assign team budgets and monitor cash flows in real time with AI.',
    },
    beyondAccount: {
      icon: 'cards-beyond-3.svg',
      title: 'Online business account',
      desc: 'An integrated account with physical and virtual cards and centralized control.',
    },
    beyondExpenses: {
      icon: 'cards-beyond-4.svg',
      title: 'Expense control',
      desc: 'Every expense categorized and reconciled automatically, without spreadsheets.',
    },
    audiencePill: 'Who it is for',
    audienceTitle: 'Built for every business',
    audienceCards: [
      {
        icon: 'cards-target-1.svg',
        title: 'Micro-enterprises',
        desc: 'Keep expenses under control and issue cards for you and collaborators with zero red tape.',
        href: '/how-it-works/',
      },
      {
        icon: 'cards-target-2.svg',
        title: 'SMEs',
        desc: 'Team autonomy with budgets, card limits, and automatic reconciliation.',
        href: '/how-it-works/',
      },
      {
        icon: 'cards-target-3.svg',
        title: 'Accountants',
        desc: 'Expenses and transactions already organized and reconciled for accounting.',
        href: '/accountants/',
      },
    ],
    faqEyebrow: 'Frequently asked questions',
    faqTitle: 'Have questions?',
    faqs: [
      {
        open: true,
        q: 'What types of cards are available?',
        a: 'With Nerva you get physical and virtual debit cards included for you and your team. Physical cards fit travel, ATMs, and in-store payments; virtual cards are ready immediately for online purchases and subscriptions.',
      },
      {
        open: false,
        q: 'How do I request a card?',
        a: 'Open your Nerva account online in a few minutes, choose how many physical and virtual cards you want, and confirm.',
      },
      {
        open: false,
        q: 'How do I monitor card expenses?',
        a: 'Every card payment appears in real time inside Nerva, already categorized, with per-card limits and instant freeze/unfreeze controls.',
      },
      {
        open: false,
        q: 'What is the difference between physical and virtual cards?',
        a: 'Physical cards arrive by post for contactless, ATM, and travel spend; virtual cards are digital-only and available right away for online payments.',
      },
      {
        open: false,
        q: 'Does requesting the Nerva account open it immediately?',
        a: 'Submitting the request starts verification of your company and identity; once approved, your account is active with an Italian IBAN and cards included.',
      },
    ],
    ctaLead: 'Free up time for your business ',
    ctaHighlight: 'with AI',
    ctaDesc: 'Request a free trial with no commitment.',
  },
  pt: {
    pillIcon: 'hero-cards.svg',
    pill: 'Cartões empresariais para PME',
    heroLead: 'Cartões empresariais físicos e virtuais ',
    heroHighlight: 'para a sua equipa',
    heroDesc:
      'Cartões físicos e virtuais para si e para a sua equipa, com limites de gastos, controlo em tempo real e reconciliação automática na Nerva.',
    ctaPrimary: 'Experimentar agora',
    howItWorks: 'Como funciona',
    whyPill: 'Porquê a Nerva',
    whyLead: 'Porquê escolher os cartões ',
    whyHighlight: 'Nerva',
    whyCards: [
      {
        icon: 'cards-why-1.svg',
        title: 'Físicos e virtuais',
        desc: 'Cartões de débito físicos para viagens e compras presenciais e cartões virtuais prontos de imediato para compras online.',
      },
      {
        icon: 'cards-why-2.svg',
        title: 'Limites e regras à medida',
        desc: 'Defina limites de gastos, levantamentos, compras online e no estrangeiro por cartão e bloqueie ou reative num clique.',
      },
      {
        icon: 'cards-why-3.svg',
        title: 'Controlo em tempo real',
        desc: 'Cada pagamento com cartão surge logo na plataforma com categoria e nota, sem correr atrás de talões no fim do mês.',
      },
      {
        icon: 'cards-why-4.svg',
        title: 'Até 3% de cashback',
        desc: 'Receba até 3% de cashback nos pagamentos com cartão durante os primeiros 6 meses.',
      },
    ],
    platformPill: 'Os cartões',
    platformLead: 'O que pode fazer com os ',
    platformHighlight: 'cartões Nerva',
    steps: [
      {
        num: '01',
        eyebrow: 'Gestão de despesas',
        title: 'Controle cada despesa em tempo real',
        desc: 'Cada pagamento com cartão surge logo na plataforma, já categorizado, para acompanhar quanto cada pessoa gasta.',
        file: 'carte-03-spese.png',
        flip: false,
      },
      {
        num: '02',
        eyebrow: 'Personalização',
        title: 'Defina limites de gastos e regras para a equipa',
        desc: 'Atribua limites e regras claras para cada cartão—levantamentos, compras online e estrangeiro—com controlo total.',
        file: 'carte-04-limiti.png',
        flip: true,
      },
      {
        num: '03',
        eyebrow: 'Físico ou virtual',
        title: 'Emita cartões físicos ou virtuais em autonomia',
        desc: 'Peça cartões físicos para deslocações e lojas ou crie cartões virtuais imediatos para compras online e subscrições.',
        file: 'carte-05-fisica-virtuale.png',
        slotClass: 'c-slot-contained',
        flip: false,
      },
    ],
    flowPill: 'Em 4 passos',
    flowLead: 'Como pedir os ',
    flowHighlight: 'cartões empresariais Nerva',
    prevStepLabel: 'Passo anterior',
    nextStepLabel: 'Passo seguinte',
    progressLabel: 'Progresso dos passos',
    goToStepLabel: (n, tab) => `Ir para o passo ${n}: ${tab}`,
    cardSteps: [
      {
        n: '1',
        icon: 'card-step-1.svg',
        tab: 'Abra a conta',
        title: 'Abra a sua conta Nerva online',
        desc: 'A abertura da conta é 100% online e demora poucos minutos, sem papelada nem filas.',
      },
      {
        n: '2',
        icon: 'card-step-2.svg',
        tab: 'Escolha os cartões',
        title: 'Escolha tipo e quantidade',
        desc: 'Escolha quantos cartões físicos e virtuais precisa e ative-os em autonomia quando quiser.',
      },
      {
        n: '3',
        icon: 'card-step-3.svg',
        tab: 'Receba em casa',
        title: 'Receba os cartões na morada indicada',
        desc: 'Os cartões físicos chegam à morada que indicar e os virtuais ficam prontos de imediato.',
      },
      {
        n: '4',
        icon: 'card-step-4.svg',
        tab: 'Gira tudo',
        title: 'Gira tudo na plataforma',
        desc: 'Defina limites de gastos, bloqueie ou desbloqueie cartões e acompanhe cada transação em tempo real com reconciliação automática.',
      },
    ],
    beyondPill: 'Mais do que cartões',
    beyondLead: 'O que obtém além dos ',
    beyondHighlight: 'cartões empresariais',
    beyondPayments: {
      icon: 'cards-beyond-1.svg',
      title: 'Pagamentos empresariais',
      desc: 'Transferências pontuais e em lote, impostos e pagamentos estruturados diretamente na plataforma.',
      cta: 'Explorar pagamentos →',
    },
    beyondBudget: {
      icon: 'cards-beyond-2.svg',
      title: 'Orçamento e previsão',
      desc: 'Defina orçamentos para a equipa e acompanhe os fluxos de caixa em tempo real com IA.',
    },
    beyondAccount: {
      icon: 'cards-beyond-3.svg',
      title: 'Conta empresarial online',
      desc: 'Uma conta integrada com cartões físicos e virtuais e controlo centralizado.',
    },
    beyondExpenses: {
      icon: 'cards-beyond-4.svg',
      title: 'Controlo de despesas',
      desc: 'Cada despesa categorizada e reconciliada automaticamente, sem folhas de cálculo.',
    },
    audiencePill: 'A quem se destina',
    audienceTitle: 'Uma solução para cada empresa',
    audienceCards: [
      {
        icon: 'cards-target-1.svg',
        title: 'Microempresas',
        desc: 'Despesas sob controlo e cartões para si e colaboradores sem burocracia.',
        href: '/how-it-works/',
      },
      {
        icon: 'cards-target-2.svg',
        title: 'PME',
        desc: 'Autonomia para as equipas com orçamentos, limites por cartão e reconciliação automática.',
        href: '/how-it-works/',
      },
      {
        icon: 'cards-target-3.svg',
        title: 'Contabilistas',
        desc: 'Despesas e movimentos já organizados e reconciliados para a contabilidade.',
        href: '/accountants/',
      },
    ],
    faqEyebrow: 'Perguntas frequentes',
    faqTitle: 'Tem dúvidas?',
    faqs: [
      {
        open: true,
        q: 'Que tipos de cartões estão disponíveis?',
        a: 'Com a Nerva tem cartões de débito físicos e virtuais incluídos para si e para a sua equipa.',
      },
      {
        open: false,
        q: 'Como se pede um cartão?',
        a: 'Abra a conta Nerva online em poucos minutos, escolha a quantidade e o tipo de cartão e confirme.',
      },
      {
        open: false,
        q: 'Como controlo as despesas feitas com os cartões?',
        a: 'Cada pagamento surge em tempo real na plataforma, já categorizado, com limites e bloqueio/desbloqueio imediato.',
      },
      {
        open: false,
        q: 'Qual é a diferença entre cartões físicos e virtuais?',
        a: 'O cartão físico chega por correio para pagamentos presenciais, levantamentos e viagens; o virtual é digital e imediato para compras online.',
      },
      {
        open: false,
        q: 'O pedido da conta Nerva corresponde à abertura da conta?',
        a: 'O pedido inicia a verificação da empresa e da identidade; após aprovação, a conta fica ativa com IBAN e cartões incluídos.',
      },
    ],
    ctaLead: 'Liberte tempo para a sua empresa ',
    ctaHighlight: 'com a IA',
    ctaDesc: 'Peça um teste gratuito sem compromisso.',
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

export default function CardsPage() {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.it;
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = d.cardSteps[activeStep];

  return (
    <main className="t-page c-page" data-cards-lang={lang}>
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
        <Slot file="carte-01-hero.png" />
      </section>

      <div className="t-platform-band">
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
            <Slot file={step.file} className={step.slotClass || ''} />
          </section>
        ))}
      </div>

      <div className="c-steps-divider" aria-hidden="true" />

      <section className="c-steps">
        <div className="c-steps-head">
          <div className="t-why-pill">{d.flowPill}</div>
          <h2>
            {d.flowLead}
            <span className="txt-cobalt">{d.flowHighlight}</span>
          </h2>
        </div>

        <div className="c-step-tabs" role="tablist">
          {d.cardSteps.map((s, idx) => (
            <button
              key={s.n}
              type="button"
              role="tab"
              aria-selected={activeStep === idx}
              className={`c-step-tab ${activeStep === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStep(idx)}
            >
              <span className="c-step-num">{s.n}</span>
              <span>{s.tab}</span>
            </button>
          ))}
        </div>

        <div className="c-step-carousel">
          <button
            type="button"
            className="c-step-arrow c-step-prev"
            aria-label={d.prevStepLabel}
            onClick={() => setActiveStep((prev) => (prev - 1 + d.cardSteps.length) % d.cardSteps.length)}
          >
            &lsaquo;
          </button>
          <div className="c-step-panel">
            <div className="c-step-copy">
              <IconSlot file={currentStep.icon} className="c-step-icon-slot" />
              <h3>{currentStep.title}</h3>
              <p>{currentStep.desc}</p>
            </div>
            <Slot file={`carte-06-step-${currentStep.n}.png`} />
          </div>
          <button
            type="button"
            className="c-step-arrow c-step-next"
            aria-label={d.nextStepLabel}
            onClick={() => setActiveStep((prev) => (prev + 1) % d.cardSteps.length)}
          >
            &rsaquo;
          </button>
        </div>

        <div className="c-step-dots" role="group" aria-label={d.progressLabel}>
          {d.cardSteps.map((s, idx) => (
            <button
              key={s.n}
              type="button"
              aria-label={d.goToStepLabel(s.n, s.tab)}
              aria-pressed={activeStep === idx}
              className={`c-step-dot ${activeStep === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStep(idx)}
            />
          ))}
        </div>
      </section>

      <section className="c-beyond">
        <div className="t-why-pill">{d.beyondPill}</div>
        <h2 className="c-beyond-title">
          {d.beyondLead} <span className="txt-cobalt">{d.beyondHighlight}</span>
        </h2>
        <div className="c-bento-grid">
          <Link href="/payments/" className="c-bento-card c-bento-main">
            <IconSlot file={d.beyondPayments.icon} className="c-bento-icon-slot" />
            <div>
              <h3>{d.beyondPayments.title}</h3>
              <p>{d.beyondPayments.desc}</p>
            </div>
            <span className="c-bento-link">{d.beyondPayments.cta}</span>
          </Link>

          <div className="c-bento-side">
            <div className="c-bento-card c-bento-wide">
              <IconSlot file={d.beyondBudget.icon} className="c-bento-icon-slot" />
              <div>
                <h3>{d.beyondBudget.title}</h3>
                <p>{d.beyondBudget.desc}</p>
              </div>
            </div>

            <div className="c-bento-bottom-row">
              <div className="c-bento-card">
                <IconSlot file={d.beyondAccount.icon} className="c-bento-icon-slot" />
                <div>
                  <h3>{d.beyondAccount.title}</h3>
                  <p>{d.beyondAccount.desc}</p>
                </div>
              </div>

              <div className="c-bento-card">
                <IconSlot file={d.beyondExpenses.icon} className="c-bento-icon-slot" />
                <div>
                  <h3>{d.beyondExpenses.title}</h3>
                  <p>{d.beyondExpenses.desc}</p>
                </div>
              </div>
            </div>
          </div>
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
