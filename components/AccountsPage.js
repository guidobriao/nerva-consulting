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
    pill: 'Conto aziendale',
    heroLead: 'Apri il conto online per la tua ',
    heroHighlight: 'impresa',
    heroDesc:
      'Gestisci fatture, scadenze, pagamenti di fornitori, dipendenti, tasse e F24 da un unico posto con il conto Nerva.',
    ctaPrimary: 'Get started',
    whyPill: 'Perché Nerva',
    whyLead: 'Perché scegliere il ',
    whyHighlight: 'conto Nerva',
    whyCards: [
      {
        icon: 'accounts-why-1.svg',
        title: 'Lo apri in pochi minuti',
        desc: 'Procedura di apertura 100% digitale: nessuna carta, nessuna fila, nessuna attesa.',
        soft: false,
      },
      {
        icon: 'accounts-why-2.svg',
        title: 'IBAN e team italiani',
        desc: 'Un conto con IBAN italiano e l’assistenza di un team di supporto italiano sempre disponibile.',
        soft: false,
      },
      {
        icon: 'accounts-why-3.svg',
        title: 'Carte incluse',
        desc: 'Hai carte di debito fisiche e virtuali incluse, per te e per il tuo team in tutti i piani.',
        soft: false,
      },
      {
        icon: 'accounts-why-4.svg',
        title: 'Più di un conto',
        desc: 'Nerva integra tesoreria, fatturazione, scadenze e analisi dei dati in un’unica piattaforma.',
        soft: false,
      },
      {
        icon: 'accounts-why-5.svg',
        title: 'Dati in tempo reale',
        desc: 'Saldi movimenti e previsioni sempre aggiornati, così hai il controllo completo della tua cassa.',
        soft: false,
      },
      {
        icon: 'accounts-why-6.svg',
        title: '3% di cashback',
        desc: "Ricevi il 3% di cashback sulle spese con carta per i primi 6 mesi dall'apertura del conto.",
        soft: true,
      },
    ],
    platformPill: 'Il conto',
    platformLead: 'Cosa puoi fare con ',
    platformHighlight: 'il conto Nerva',
    features: [
      {
        num: '01',
        eyebrow: 'Bonifici',
        title: 'Bonifici nazionali e internazionali',
        desc: "Paga fornitori e stipendi in un click, in Italia e all'estero. Bonifici SEPA e internazionali direttamente dal conto, senza cambiare piattaforma.",
        file: 'conti-02-bonifici.png',
        flip: false,
      },
      {
        num: '02',
        eyebrow: 'Da PDF',
        title: 'Pagamenti singoli e massivi',
        desc: 'Esegui pagamenti singoli o massivi, anche importando i dati direttamente da un PDF: Nerva legge IBAN, importo e causale e compila tutto per te.',
        file: 'conti-03-pdf.png',
        flip: true,
      },
      {
        num: '03',
        eyebrow: 'Programmati',
        title: 'Programma i pagamenti',
        desc: "Programma i tuoi bonifici in anticipo: scegli data e importo e Nerva li esegue per te al momento giusto, dagli stipendi all'F24 fino ai pagamenti dei fornitori.",
        file: 'conti-04-programmati.png',
        flip: false,
      },
      {
        num: '04',
        eyebrow: 'Carte',
        title: 'Gestione carte e limiti di spesa',
        desc: 'Emetti carte fisiche e virtuali per il team, imposta limiti di spesa per ciascuno e blocca o riattiva una carta in qualsiasi momento.',
        file: 'conti-05-carte.png',
        flip: true,
      },
      {
        num: '05',
        eyebrow: 'Budget',
        title: 'Assegna budget al team',
        desc: "Assegna un budget per persona o per reparto e monitora l'andamento delle spese in tempo reale, così non ci sono più sorprese a fine mese.",
        file: 'conti-06-budget.png',
        flip: false,
      },
    ],
    secEyebrow: 'Sicurezza',
    secTitle: 'La tua attività merita una protezione eccellente',
    secLead: 'Fai tutto con serenità. La tua impresa è al sicuro.',
    secItems: [
      {
        icon: 'security-psd2.svg',
        title: 'PSD2',
        desc: "La PSD2 (Payment Services Directive 2) è una direttiva europea che obbliga le banche a consentire l'accesso ai dati dei conti correnti a terze parti autorizzate.",
      },
      {
        icon: 'security-gdpr.svg',
        title: 'GDPR',
        desc: 'Dati trattati nel rispetto del GDPR e con i massimi standard di sicurezza.',
      },
    ],
    stepsEyebrow: 'In 3 passaggi',
    stepsTitle: 'Come aprire il conto aziendale Nerva',
    prevLabel: 'Passaggio precedente',
    nextLabel: 'Passaggio successivo',
    dotsLabel: 'Stato avanzamento passaggi',
    stepsData: [
      {
        n: '1',
        icon: 'account-step-1.svg',
        tab: 'Richiedi il conto',
        title: "Richiedi l'apertura del conto",
        desc: "L'apertura del conto è 100% online. Senza carta e senza code.",
      },
      {
        n: '2',
        icon: 'account-step-2.svg',
        tab: 'Verifica identità',
        title: 'Verifica la tua identità',
        desc: 'Verifica la tua identità direttamente dallo smartphone, in modo semplice e sicuro: nessun appuntamento in filiale.',
      },
      {
        n: '3',
        icon: 'account-step-3.svg',
        tab: 'Inizia a usarlo',
        title: 'Inizia ad usare il conto',
        desc: 'Il conto è attivo con IBAN italiano: inizia subito a incassare, pagare e tenere sotto controllo la liquidità da un unico posto.',
      },
    ],
    faqEyebrow: 'Domande frequenti',
    faqTitle: 'Hai delle domande?',
    faqs: [
      {
        open: true,
        q: 'Quanto tempo serve per aprire il conto Nerva?',
        a: "L'apertura è 100% digitale e richiede pochi minuti: inserisci i dati della tua impresa, carichi i documenti necessari e verifichiamo la tua identità. Appena il conto è attivo ricevi una notifica e puoi iniziare subito a operare, con IBAN italiano e carte incluse.",
      },
      {
        open: false,
        q: 'Il conto ha un IBAN italiano?',
        a: 'Sì. Il conto Nerva ha un IBAN italiano ed è pensato per le imprese che operano in Italia: puoi ricevere e inviare bonifici SEPA, pagare F24, RiBa e PagoPA senza cambiare strumento.',
      },
      {
        open: false,
        q: 'Quali carte sono incluse?',
        a: 'Con il conto Nerva hai carte di debito fisiche e virtuali incluse in tutti i piani, per te e per il tuo team. Puoi impostare limiti di spesa per ciascuna carta e bloccarle o riattivarle in qualsiasi momento.',
      },
      {
        open: false,
        q: 'I miei soldi sono al sicuro?',
        a: 'Sì. Il conto è emesso in partnership con Swan, istituto di moneta elettronica europeo, e le connessioni seguono la direttiva PSD2. I dati sono trattati nel rispetto del GDPR e con elevati standard di sicurezza.',
      },
      {
        open: false,
        q: 'Posso gestire fatture e scadenze dallo stesso conto?',
        a: 'Sì. Il conto Nerva non è solo un conto: integra tesoreria, fatturazione, scadenzario e analisi dei dati nella stessa piattaforma, così gestisci pagamenti, fatture e tasse da un unico posto.',
      },
    ],
    ctaLead: 'Libera tempo per la tua impresa ',
    ctaHighlight: "grazie all'AI",
    ctaDesc: 'Richiedi una prova gratuita senza impegno.',
  },
  en: {
    pill: 'Business account',
    heroLead: 'Open an online account for your ',
    heroHighlight: 'business',
    heroDesc:
      'Manage invoices, due dates, supplier payments, payroll, and taxes from one place with your Nerva business account.',
    ctaPrimary: 'Get started',
    whyPill: 'Why Nerva',
    whyLead: 'Why choose the ',
    whyHighlight: 'Nerva account',
    whyCards: [
      {
        icon: 'accounts-why-1.svg',
        title: 'Open in minutes',
        desc: '100% digital onboarding: no paperwork, no queues, no waiting.',
        soft: false,
      },
      {
        icon: 'accounts-why-2.svg',
        title: 'Local IBAN & dedicated support',
        desc: 'A business IBAN and responsive support from a dedicated team whenever you need it.',
        soft: false,
      },
      {
        icon: 'accounts-why-3.svg',
        title: 'Cards included',
        desc: 'Physical and virtual debit cards included for you and your team across all plans.',
        soft: false,
      },
      {
        icon: 'accounts-why-4.svg',
        title: 'More than an account',
        desc: 'Nerva combines treasury, invoicing, payment schedules, and analytics in one platform.',
        soft: false,
      },
      {
        icon: 'accounts-why-5.svg',
        title: 'Real-time data',
        desc: 'Balances, transactions, and forecasts always up to date so you stay in full control of cash.',
        soft: false,
      },
      {
        icon: 'accounts-why-6.svg',
        title: '3% cashback',
        desc: 'Earn 3% cashback on card spend during your first 6 months after opening your account.',
        soft: true,
      },
    ],
    platformPill: 'The account',
    platformLead: 'What you can do with ',
    platformHighlight: 'the Nerva account',
    features: [
      {
        num: '01',
        eyebrow: 'Transfers',
        title: 'Domestic and international transfers',
        desc: 'Pay suppliers and salaries in one click, locally and abroad. SEPA and international transfers directly from your account without switching tools.',
        file: 'conti-02-bonifici.png',
        flip: false,
      },
      {
        num: '02',
        eyebrow: 'From PDF',
        title: 'Single and batch payments',
        desc: 'Run single or batch payments, including importing details straight from a PDF: Nerva reads IBAN, amount, and reference and fills it out for you.',
        file: 'conti-03-pdf.png',
        flip: true,
      },
      {
        num: '03',
        eyebrow: 'Scheduled',
        title: 'Schedule payments in advance',
        desc: 'Schedule transfers ahead of time: choose date and amount and Nerva executes them at the right moment, from payroll and taxes to supplier bills.',
        file: 'conti-04-programmati.png',
        flip: false,
      },
      {
        num: '04',
        eyebrow: 'Cards',
        title: 'Card management and spending limits',
        desc: 'Issue physical and virtual cards for your team, set per-card spending limits, and freeze or unfreeze any card anytime.',
        file: 'conti-05-carte.png',
        flip: true,
      },
      {
        num: '05',
        eyebrow: 'Budgets',
        title: 'Assign budgets to your team',
        desc: 'Assign a budget per person or department and track spending in real time so there are no surprises at month-end.',
        file: 'conti-06-budget.png',
        flip: false,
      },
    ],
    secEyebrow: 'Security',
    secTitle: 'Your business deserves strong protection',
    secLead: 'Operate with peace of mind. Your company is protected.',
    secItems: [
      {
        icon: 'security-psd2.svg',
        title: 'PSD2',
        desc: 'PSD2 (Payment Services Directive 2) is the European framework regulating secure access to bank account data for authorized providers.',
      },
      {
        icon: 'security-gdpr.svg',
        title: 'GDPR',
        desc: 'Data processed in compliance with GDPR and high security standards.',
      },
    ],
    stepsEyebrow: 'In 3 steps',
    stepsTitle: 'How to open your Nerva business account',
    prevLabel: 'Previous step',
    nextLabel: 'Next step',
    dotsLabel: 'Step progress',
    stepsData: [
      {
        n: '1',
        icon: 'account-step-1.svg',
        tab: 'Request account',
        title: 'Request your account',
        desc: 'Opening an account is 100% online. No paperwork and no queues.',
      },
      {
        n: '2',
        icon: 'account-step-2.svg',
        tab: 'Verify identity',
        title: 'Verify your identity',
        desc: 'Verify your identity right from your smartphone simply and securely—no branch appointments.',
      },
      {
        n: '3',
        icon: 'account-step-3.svg',
        tab: 'Start using it',
        title: 'Start using your account',
        desc: 'Once active, start collecting payments, paying bills, and monitoring liquidity from one place.',
      },
    ],
    faqEyebrow: 'Frequently asked questions',
    faqTitle: 'Have questions?',
    faqs: [
      {
        open: true,
        q: 'How long does it take to open a Nerva account?',
        a: 'Onboarding is 100% digital and takes just a few minutes: enter your company details, upload required documents, and verify your identity. As soon as the account is active you get notified and can start right away.',
      },
      {
        open: false,
        q: 'Which cards are included?',
        a: 'With your Nerva account you get physical and virtual debit cards included on all plans for you and your team, with customizable limits and instant freeze/unfreeze controls.',
      },
      {
        open: false,
        q: 'Are my funds safe?',
        a: 'Yes. Accounts are issued in partnership with Swan, a European electronic money institution, with PSD2 connections and GDPR-compliant data handling.',
      },
      {
        open: false,
        q: 'Can I manage invoices and due dates from the same account?',
        a: 'Yes. Nerva integrates treasury, invoicing, payment schedules, and analytics in a single platform so you manage payments, invoices, and deadlines in one place.',
      },
    ],
    ctaLead: 'Free up time for your business ',
    ctaHighlight: 'with AI',
    ctaDesc: 'Request a free trial with no commitment.',
  },
  pt: {
    pill: 'Conta empresarial',
    heroLead: 'Abra a conta online para a sua ',
    heroHighlight: 'empresa',
    heroDesc:
      'Gira faturas, vencimentos, pagamentos a fornecedores, salários e impostos num único lugar com a conta Nerva.',
    ctaPrimary: 'Experimentar agora',
    whyPill: 'Porquê a Nerva',
    whyLead: 'Porquê escolher a ',
    whyHighlight: 'conta Nerva',
    whyCards: [
      {
        icon: 'accounts-why-1.svg',
        title: 'Abre em poucos minutos',
        desc: 'Processo de abertura 100% digital: sem papelada, sem filas, sem esperas.',
        soft: false,
      },
      {
        icon: 'accounts-why-2.svg',
        title: 'IBAN e equipa de apoio dedicada',
        desc: 'IBAN empresarial e apoio próximo de uma equipa disponível sempre que precisar.',
        soft: false,
      },
      {
        icon: 'accounts-why-3.svg',
        title: 'Cartões incluídos',
        desc: 'Cartões de débito físicos e virtuais incluídos para si e para a sua equipa em todos os planos.',
        soft: false,
      },
      {
        icon: 'accounts-why-4.svg',
        title: 'Mais do que uma conta',
        desc: 'A Nerva integra tesouraria, faturação, vencimentos e análise de dados numa única plataforma.',
        soft: false,
      },
      {
        icon: 'accounts-why-5.svg',
        title: 'Dados em tempo real',
        desc: 'Saldos, movimentos e previsões sempre atualizados para ter controlo total da liquidez.',
        soft: false,
      },
      {
        icon: 'accounts-why-6.svg',
        title: '3% de cashback',
        desc: 'Receba 3% de cashback nas compras com cartão nos primeiros 6 meses após abrir a conta.',
        soft: true,
      },
    ],
    platformPill: 'A conta',
    platformLead: 'O que pode fazer com ',
    platformHighlight: 'a conta Nerva',
    features: [
      {
        num: '01',
        eyebrow: 'Transferências',
        title: 'Transferências nacionais e internacionais',
        desc: 'Pague a fornecedores e salários num clique, no país e no estrangeiro. Transferências SEPA e internacionais diretamente a partir da conta, sem mudar de plataforma.',
        file: 'conti-02-bonifici.png',
        flip: false,
      },
      {
        num: '02',
        eyebrow: 'A partir de PDF',
        title: 'Pagamentos simples e em lote',
        desc: 'Execute pagamentos individuais ou em lote, incluindo importar dados diretamente de um PDF: a Nerva lê IBAN, valor e descritivo e preenche tudo por si.',
        file: 'conti-03-pdf.png',
        flip: true,
      },
      {
        num: '03',
        eyebrow: 'Agendados',
        title: 'Agende pagamentos com antecedência',
        desc: 'Agende transferências com antecedência: escolha data e valor e a Nerva executa no momento certo, de salários e impostos a pagamentos a fornecedores.',
        file: 'conti-04-programmati.png',
        flip: false,
      },
      {
        num: '04',
        eyebrow: 'Cartões',
        title: 'Gestão de cartões e limites de gastos',
        desc: 'Emita cartões físicos e virtuais para a equipa, defina limites de gastos para cada um e bloqueie ou reative um cartão a qualquer momento.',
        file: 'conti-05-carte.png',
        flip: true,
      },
      {
        num: '05',
        eyebrow: 'Orçamentos',
        title: 'Atribua orçamentos à equipa',
        desc: 'Atribua um orçamento por pessoa ou departamento e acompanhe os gastos em tempo real, sem surpresas no fim do mês.',
        file: 'conti-06-budget.png',
        flip: false,
      },
    ],
    secEyebrow: 'Segurança',
    secTitle: 'A sua atividade merece proteção de excelência',
    secLead: 'Faça tudo com tranquilidade. A sua empresa está segura.',
    secItems: [
      {
        icon: 'security-psd2.svg',
        title: 'PSD2',
        desc: 'A PSD2 (Payment Services Directive 2) é a diretiva europeia que regula o acesso seguro aos dados de contas por terceiros autorizados.',
      },
      {
        icon: 'security-gdpr.svg',
        title: 'GDPR',
        desc: 'Dados tratados em conformidade com o RGPD e com elevados padrões de segurança.',
      },
    ],
    stepsEyebrow: 'Em 3 passos',
    stepsTitle: 'Como abrir a conta empresarial Nerva',
    prevLabel: 'Passo anterior',
    nextLabel: 'Passo seguinte',
    dotsLabel: 'Progresso dos passos',
    stepsData: [
      {
        n: '1',
        icon: 'account-step-1.svg',
        tab: 'Pedir a conta',
        title: 'Peça a abertura da conta',
        desc: 'A abertura da conta é 100% online. Sem papelada e sem filas.',
      },
      {
        n: '2',
        icon: 'account-step-2.svg',
        tab: 'Verificar identidade',
        title: 'Verifique a sua identidade',
        desc: 'Verifique a identidade diretamente no telemóvel, de forma simples e segura, sem idas ao balcão.',
      },
      {
        n: '3',
        icon: 'account-step-3.svg',
        tab: 'Começar a usar',
        title: 'Comece a utilizar a conta',
        desc: 'Com a conta ativa, comece já a receber, pagar e controlar a liquidez num único lugar.',
      },
    ],
    faqEyebrow: 'Perguntas frequentes',
    faqTitle: 'Tem dúvidas?',
    faqs: [
      {
        open: true,
        q: 'Quanto tempo demora a abrir a conta Nerva?',
        a: 'A abertura é 100% digital e leva poucos minutos: insere os dados da empresa, carrega os documentos necessários e verificamos a identidade. Assim que estiver ativa, recebe notificação para começar.',
      },
      {
        open: false,
        q: 'Que cartões estão incluídos?',
        a: 'Com a conta Nerva tem cartões de débito físicos e virtuais incluídos em todos os planos, para si e para a equipa, com limites configuráveis e bloqueio/desbloqueio imediato.',
      },
      {
        open: false,
        q: 'O meu dinheiro está seguro?',
        a: 'Sim. As contas são emitidas em parceria com a Swan, instituição de moeda eletrónica europeia, com ligações PSD2 e tratamento de dados conforme o RGPD.',
      },
      {
        open: false,
        q: 'Posso gerir faturas e vencimentos na mesma conta?',
        a: 'Sim. A conta Nerva integra tesouraria, faturação, agenda de vencimentos e análise de dados na mesma plataforma, para gerir pagamentos, faturas e prazos num só lugar.',
      },
    ],
    ctaLead: 'Liberte tempo para a sua empresa ',
    ctaHighlight: 'com IA',
    ctaDesc: 'Peça uma demonstração gratuita sem compromisso.',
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



export default function AccountsPage() {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.it;
  const [activeStep, setActiveStep] = useState(0);

  return (
    <main className="t-page a-page">
      <section className="t-hero">
        <div className="t-hero-copy">
          <div className="t-why-pill t-pill-with-icon">
            <span className="pill-icon-slot">public/assets/icons/hero-accounts.svg</span>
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
        <Slot file="conti-01-hero.png" />
      </section>

      <section className="a-why a-why-static">
        <div className="t-why-pill">{d.whyPill}</div>
        <h2>
          {d.whyLead}
          <span className="txt-cobalt">{d.whyHighlight}</span>
        </h2>
        <div className="a-cards a-cards-3">
          {d.whyCards.map((card) => (
            <div
              className={`a-card${card.soft ? ' a-card-soft' : ''} a-card-nohover`}
              key={card.title}
            >
              <IconSlot file={card.icon} />
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="t-platform-band a-platform-cobalt" id="cosa-puoi-fare">
        <div className="t-platform-head">
          <div className="t-why-pill">{d.platformPill}</div>
          <h2>
            {d.platformLead}
            <span className="txt-cobalt">{d.platformHighlight}</span>
          </h2>
        </div>

        {d.features.map((feat) => (
          <section
            className={`t-section${feat.flip ? ' t-flip' : ''}`}
            key={feat.num}
          >
            <div className="t-copy">
              <div className="t-step-kicker-row">
            <span className="t-step-num">{feat.num}</span>
            <span className="t-eyebrow">{feat.eyebrow}</span>
          </div>
              <h3>{feat.title}</h3>
              <p>{feat.desc}</p>
            </div>
            <Slot file={feat.file} />
          </section>
        ))}
      </div>

      <section className="a-security-navy">
        <div className="a-security-navy-inner">
          <div className="a-security-navy-left">
            <p className="a-eyebrow a-eyebrow-light">{d.secEyebrow}</p>
            <h2>{d.secTitle}</h2>
            <p>{d.secLead}</p>
          </div>
          <div className="a-security-navy-panel">
            {d.secItems.map((item) => (
              <div className="a-security-navy-item" key={item.title}>
                <IconSlot file={item.icon} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="a-steps">
        <div className="a-steps-head">
          <p className="a-eyebrow">{d.stepsEyebrow}</p>
          <h2>{d.stepsTitle}</h2>
        </div>
        <div className="a-step-tabs" role="tablist">
          {d.stepsData.map((s, idx) => (
            <button
              key={s.n}
              type="button"
              role="tab"
              aria-selected={activeStep === idx}
              className={`a-step-tab ${activeStep === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStep(idx)}
            >
              <span className="a-step-num">{s.n}</span>
              <span>{s.tab}</span>
            </button>
          ))}
        </div>
        <div className="a-step-carousel">
          <button
            type="button"
            className="a-step-arrow a-step-prev"
            aria-label={d.prevLabel}
            onClick={() =>
              setActiveStep((prev) => (prev - 1 + d.stepsData.length) % d.stepsData.length)
            }
          >
            &lsaquo;
          </button>
          <div className="a-step-panel">
            <div className="a-step-copy">
              <IconSlot file={d.stepsData[activeStep].icon} className="a-step-icon-slot" />
              <h3>{d.stepsData[activeStep].title}</h3>
              <p>{d.stepsData[activeStep].desc}</p>
            </div>
            <Slot file={`conti-07-step-${d.stepsData[activeStep].n}.png`} />
          </div>
          <button
            type="button"
            className="a-step-arrow a-step-next"
            aria-label={d.nextLabel}
            onClick={() => setActiveStep((prev) => (prev + 1) % d.stepsData.length)}
          >
            &rsaquo;
          </button>
        </div>

        <div className="a-step-dots" role="group" aria-label={d.dotsLabel}>
          {d.stepsData.map((s, idx) => (
            <button
              key={s.n}
              type="button"
              aria-label={`${s.n}: ${s.tab}`}
              aria-pressed={activeStep === idx}
              className={`a-step-dot ${activeStep === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStep(idx)}
            />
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
