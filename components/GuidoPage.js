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

const COPY = {
  it: {
    pill: 'Guido Assistant',
    heroTitle: 'Guido Assistant: agente AI per analisi dati e decisioni in tempo reale',
    heroDesc:
      'Nerva presenta il suo AI Assistant: ricevi risposte sui dati della tua impresa e crei grafici in pochi click. Trasforma i tuoi dati in decisioni.',
    tryNow: 'Get started',
    howItWorks: 'Guarda come funziona',
    heroNote: 'Guido Assistant è disponibile solo con un abbonamento attivo.',
    featuresEyebrow: 'Tutte le funzionalità',
    featuresTitle: 'Cosa puoi fare con Guido Assistant',
    interactiveEyebrow: 'Come funziona',
    interactiveTitleLead: 'Niente filtri e formule complicate. ',
    interactiveTitleSpan: 'Solo domande e risposte',
    interactiveSub:
      'Non sai da dove partire? Scegli un argomento: Guido Assistant ti suggerisce le domande giuste.',
    suggestedHead: 'Domande suggerite',
    prevLabel: 'Argomento precedente',
    nextLabel: 'Argomento successivo',
    dotsLabel: 'Stato avanzamento argomenti',
    suggestedFoot: '…e qualsiasi altra domanda sui tuoi dati.',
    topics: [
      {
        id: 'cashflow',
        label: 'Cashflow',
        questions: [
          'Come va il mio cashflow rispetto all’anno scorso?',
          'Quanto ho incassato questo trimestre?',
          'Quali mesi hanno avuto più uscite?',
        ],
        file: 'guido-demo-cashflow.png',
      },
      {
        id: 'fornitori',
        label: 'Fornitori',
        questions: [
          'Ci sono fornitori che hanno aumentato i prezzi nell’ultimo anno?',
          'Quali fornitori pesano di più sulle uscite?',
          'Dove posso risparmiare?',
        ],
        file: 'guido-demo-fornitori.png',
      },
      {
        id: 'clienti',
        label: 'Clienti',
        questions: [
          'Quali clienti hanno fatture scadute?',
          'Quante fatture devo sollecitare?',
          'Chi sono i miei 5 clienti principali?',
        ],
        file: 'guido-demo-clienti.png',
      },
      {
        id: 'spese',
        label: 'Spese',
        questions: [
          'In quali categorie sto spendendo di più?',
          'Ci sono spese anomale questo mese?',
          'Preparami il report di fine mese',
        ],
        file: 'guido-demo-spese.png',
      },
      {
        id: 'dashboard',
        label: 'Dashboard',
        questions: [
          'Crea un grafico delle vendite per mese',
          'Salva questa analisi nelle mie dashboard',
          'Mostrami gli acquisti per centro di costo',
        ],
        file: 'guido-demo-dashboard.png',
      },
    ],
    processSteps: [
      {
        n: '01',
        title: 'Fai la domanda',
        desc: 'In linguaggio naturale, come la faresti a un collega.',
      },
      {
        n: '02',
        title: 'Guido Assistant ragiona',
        desc: 'Capisce cosa ti serve e quali dati guardare.',
      },
      {
        n: '03',
        title: 'Interroga i dati',
        desc: 'Fatture, movimenti, scadenze e categorie in Nerva.',
      },
      {
        n: '04',
        title: 'Restituisce la risposta',
        desc: 'Numeri, grafici, analisi e dashboard pronte da usare.',
      },
    ],
    vsEyebrow: 'Guido Assistant vs AI generica',
    vsTitle: 'Basta export di dati. Guido Assistant conosce già la tua impresa',
    vsSub:
      'La differenza è il contesto: Guido Assistant è dentro Nerva, ha i tuoi dati e sa come funziona la piattaforma. Risposte più pertinenti, in meno tempo.',
    colGuido: 'Guido Assistant',
    colGeneric: 'Assistente AI generico',
    comparisonRows: [
      {
        criterion: 'I tuoi dati',
        guido: 'Già disponibili: fatture, movimenti, scadenze e categorie',
        generic: 'Devi esportarli e caricarli ogni volta',
      },
      {
        criterion: 'Competenza',
        guido: 'Specializzata in tesoreria e gestione finanziaria italiana',
        generic: 'Generica: i concetti li spieghi tu',
      },
      {
        criterion: 'Dove lavori',
        guido: 'Dentro Nerva, senza cambiare strumento',
        generic: 'Su un servizio esterno, tra copia e incolla',
      },
      {
        criterion: 'Sicurezza',
        guido: 'Dati trattati in UE/SEE, secondo il GDPR, non usati per addestrare i modelli',
        generic: 'Carichi tu i dati su un servizio esterno',
      },
    ],
    faqEyebrow: 'Domande frequenti',
    faqTitle: 'Hai delle domande?',
    faqs: [
      {
        open: true,
        q: "Cos'è Guido Assistant?",
        a: "Guido Assistant è l'agente AI di Nerva, disponibile come add-on della piattaforma: interroga i dati della tua impresa e ti restituisce risposte e analisi a partire da semplici domande in linguaggio naturale. Per provarla e acquistarla serve un abbonamento a Nerva attivo.",
      },
      {
        open: false,
        q: 'Quanto costa Guido Assistant?',
        a: 'Guido Assistant è un modulo da 39 €/mese che include anche le dashboard di Analisi Dati. Puoi provarla gratis per 7 giorni, senza inserire un metodo di pagamento e senza addebito automatico alla scadenza.',
      },
      {
        open: false,
        q: 'A quali dati accede Guido Assistant?',
        a: "Guido Assistant accede ai dati aziendali presenti sul tuo account Nerva, tra cui dati generali dell'azienda, conti, movimenti, fatture e altre informazioni relative alla gestione finanziaria e operativa.",
      },
      {
        open: false,
        q: 'I miei dati sono al sicuro?',
        a: 'Sì: i dati sono trattati all’interno dell’Unione Europea / SEE, protetti secondo il GDPR e non vengono usati per addestrare i modelli di intelligenza artificiale.',
      },
      {
        open: false,
        q: 'Le risposte sono sempre corrette?',
        a: 'Le risposte sono generate automaticamente e possono contenere errori: verificale prima di prendere decisioni. Guido Assistant ti dà il dato, le decisioni restano tue.',
      },
      {
        open: false,
        q: 'Guido Assistant sostituisce il commercialista o il consulente?',
        a: 'No. Le risposte di Guido Assistant hanno finalità di supporto operativo e non sono consulenza contabile, fiscale, legale o finanziaria.',
      },
    ],
  },
  en: {
    pill: 'Guido Assistant',
    heroTitle: 'Guido Assistant: AI agent for data analysis and real-time decisions',
    heroDesc:
      'Nerva introduces its AI Assistant: get answers on your company data and build charts in a few clicks. Turn your data into decisions.',
    tryNow: 'Get started',
    howItWorks: 'How it works',
    heroNote: 'Guido Assistant is available with an active subscription.',
    featuresEyebrow: 'All features',
    featuresTitle: 'What you can do with Guido Assistant',
    interactiveEyebrow: 'How it works',
    interactiveTitleLead: 'No complex filters or formulas. ',
    interactiveTitleSpan: 'Just questions and answers',
    interactiveSub:
      'Not sure where to start? Pick a topic and Guido Assistant suggests the right questions.',
    suggestedHead: 'Suggested questions',
    prevLabel: 'Previous topic',
    nextLabel: 'Next topic',
    dotsLabel: 'Topic progress',
    suggestedFoot: '…and any other question about your data.',
    topics: [
      {
        id: 'cashflow',
        label: 'Cash flow',
        questions: [
          'How is my cash flow compared to last year?',
          'How much have I collected this quarter?',
          'Which months had the highest outflows?',
        ],
        file: 'guido-demo-cashflow.png',
      },
      {
        id: 'fornitori',
        label: 'Suppliers',
        questions: [
          'Have any suppliers raised prices over the past year?',
          'Which suppliers weigh most on outflows?',
          'Where can I save?',
        ],
        file: 'guido-demo-fornitori.png',
      },
      {
        id: 'clienti',
        label: 'Customers',
        questions: [
          'Which customers have overdue invoices?',
          'How many invoices should I follow up on?',
          'Who are my top 5 customers?',
        ],
        file: 'guido-demo-clienti.png',
      },
      {
        id: 'spese',
        label: 'Expenses',
        questions: [
          'Which categories am I spending the most in?',
          'Are there any unusual expenses this month?',
          'Prepare my end-of-month report',
        ],
        file: 'guido-demo-spese.png',
      },
      {
        id: 'dashboard',
        label: 'Dashboard',
        questions: [
          'Create a monthly sales chart',
          'Save this analysis to my dashboards',
          'Show purchases by cost center',
        ],
        file: 'guido-demo-dashboard.png',
      },
    ],
    processSteps: [
      {
        n: '01',
        title: 'Ask your question',
        desc: 'In natural language, just like asking a colleague.',
      },
      {
        n: '02',
        title: 'Guido Assistant reasons',
        desc: 'Understands what you need and which data to inspect.',
      },
      {
        n: '03',
        title: 'Queries your data',
        desc: 'Invoices, transactions, deadlines, and categories in Nerva.',
      },
      {
        n: '04',
        title: 'Delivers the answer',
        desc: 'Numbers, charts, insights, and ready-to-use dashboards.',
      },
    ],
    vsEyebrow: 'Guido Assistant vs generic AI',
    vsTitle: 'No more data exports. Guido Assistant already knows your business',
    vsSub:
      'Context makes the difference: Guido Assistant lives inside Nerva, has your data, and knows how the platform works. More relevant answers in less time.',
    colGuido: 'Guido Assistant',
    colGeneric: 'Generic AI assistant',
    comparisonRows: [
      {
        criterion: 'YOUR DATA',
        guido: 'Already available: invoices, transactions, deadlines, and categories',
        generic: 'You have to export and upload it every time',
      },
      {
        criterion: 'EXPERTISE',
        guido: 'Specialized in treasury and financial management',
        generic: 'Generic: you have to explain the concepts',
      },
      {
        criterion: 'WHERE YOU WORK',
        guido: 'Inside Nerva, without switching tools',
        generic: 'On an external service, copying and pasting',
      },
      {
        criterion: 'SECURITY',
        guido: 'Data processed in EU/EEA under GDPR, not used to train models',
        generic: 'You upload data to an external service',
      },
    ],
    faqEyebrow: 'Frequently asked questions',
    faqTitle: 'Have questions?',
    faqs: [
      {
        open: true,
        q: 'What is Guido Assistant?',
        a: 'Guido Assistant is Nerva’s AI agent, available as a platform add-on: it queries your company data and returns answers and analyses from natural-language questions with an active Nerva subscription.',
      },
      {
        open: false,
        q: 'How much does Guido Assistant cost?',
        a: 'Guido Assistant is a €39/month module that also includes Data Analytics dashboards, with a 7-day free trial and no payment method required up front.',
      },
      {
        open: false,
        q: 'What data does Guido Assistant access?',
        a: 'Guido Assistant accesses company data in your Nerva account, including business profile details, accounts, transactions, invoices, and financial/operational records.',
      },
      {
        open: false,
        q: 'Is my data safe?',
        a: 'Yes: data is processed within the EU/EEA, protected under GDPR, and not used to train AI models.',
      },
      {
        open: false,
        q: 'Are answers always accurate?',
        a: 'Answers are generated automatically and may contain errors-verify them before making decisions.',
      },
      {
        open: false,
        q: 'Does Guido Assistant replace an accountant or advisor?',
        a: 'No. Guido Assistant supports operational workflows and does not provide accounting, tax, legal, or financial advisory.',
      },
    ],
  },
  pt: {
    pill: 'Guido Assistant',
    heroTitle: 'Guido Assistant: agente de IA para análise de dados e decisões em tempo real',
    heroDesc:
      'A Nerva apresenta o seu AI Assistant: obtenha respostas sobre os dados da sua empresa e crie gráficos em poucos cliques. Transforme os seus dados em decisões.',
    tryNow: 'Experimentar agora',
    howItWorks: 'Veja como funciona',
    heroNote: 'O Guido Assistant está disponível apenas com uma subscrição ativa.',
    featuresEyebrow: 'Todas as funcionalidades',
    featuresTitle: 'O que pode fazer com o Guido Assistant',
    interactiveEyebrow: 'Como funciona',
    interactiveTitleLead: 'Sem filtros nem fórmulas complexas. ',
    interactiveTitleSpan: 'Apenas perguntas e respostas',
    interactiveSub:
      'Não sabe por onde começar? Escolha um tema: o Guido Assistant sugere as perguntas certas.',
    suggestedHead: 'Perguntas sugeridas',
    prevLabel: 'Tema anterior',
    nextLabel: 'Tema seguinte',
    dotsLabel: 'Progresso dos temas',
    suggestedFoot: '…e qualquer outra pergunta sobre os seus dados.',
    topics: [
      {
        id: 'cashflow',
        label: 'Fluxo de caixa',
        questions: [
          'Como está o meu fluxo de caixa em comparação com o ano passado?',
          'Quanto recebi neste trimestre?',
          'Que meses tiveram mais saídas?',
        ],
        file: 'guido-demo-cashflow.png',
      },
      {
        id: 'fornitori',
        label: 'Fornecedores',
        questions: [
          'Há fornecedores que aumentaram preços no último ano?',
          'Que fornecedores pesam mais nas saídas?',
          'Onde posso poupar?',
        ],
        file: 'guido-demo-fornitori.png',
      },
      {
        id: 'clienti',
        label: 'Clientes',
        questions: [
          'Que clientes têm faturas vencidas?',
          'Quantas faturas devo acompanhar?',
          'Quem são os meus 5 principais clientes?',
        ],
        file: 'guido-demo-clienti.png',
      },
      {
        id: 'spese',
        label: 'Despesas',
        questions: [
          'Em que categorias estou a gastar mais?',
          'Existem despesas anómalas este mês?',
          'Prepare o relatório de fim de mês',
        ],
        file: 'guido-demo-spese.png',
      },
      {
        id: 'dashboard',
        label: 'Dashboard',
        questions: [
          'Crie um gráfico de vendas por mês',
          'Guarde esta análise nos meus dashboards',
          'Mostre as compras por centro de custo',
        ],
        file: 'guido-demo-dashboard.png',
      },
    ],
    processSteps: [
      {
        n: '01',
        title: 'Faça a pergunta',
        desc: 'Em linguagem natural, como perguntaria a um colega.',
      },
      {
        n: '02',
        title: 'O Guido Assistant raciocina',
        desc: 'Percebe o que precisa e que dados consultar.',
      },
      {
        n: '03',
        title: 'Consulta os dados',
        desc: 'Faturas, movimentos, vencimentos e categorias na Nerva.',
      },
      {
        n: '04',
        title: 'Devolve a resposta',
        desc: 'Números, gráficos, análises e dashboards prontos a usar.',
      },
    ],
    vsEyebrow: 'Guido Assistant vs IA genérica',
    vsTitle: 'Chega de exportar dados. O Guido Assistant já conhece a sua empresa',
    vsSub:
      'A diferença está no contexto: o Guido Assistant está dentro da Nerva, tem os seus dados e conhece a plataforma. Respostas mais relevantes em menos tempo.',
    colGuido: 'Guido Assistant',
    colGeneric: 'Assistente de IA genérico',
    comparisonRows: [
      {
        criterion: 'OS SEUS DADOS',
        guido: 'Já disponíveis: faturas, movimentos, vencimentos e categorias',
        generic: 'Tem de exportar e carregar de cada vez',
      },
      {
        criterion: 'COMPETÊNCIA',
        guido: 'Especializada em tesouraria e gestão financeira',
        generic: 'Genérica: os conceitos explica você',
      },
      {
        criterion: 'ONDE TRABALHA',
        guido: 'Dentro da Nerva, sem mudar de ferramenta',
        generic: 'Num serviço externo, entre copiar e colar',
      },
      {
        criterion: 'SEGURANÇA',
        guido: 'Dados tratados na UE/EEE, segundo o RGPD, não usados para treinar modelos',
        generic: 'Carrega os dados num serviço externo',
      },
    ],
    faqEyebrow: 'Perguntas frequentes',
    faqTitle: 'Tem dúvidas?',
    faqs: [
      {
        open: true,
        q: 'O que é o Guido Assistant?',
        a: 'O Guido Assistant é o agente de IA da Nerva, disponível como módulo adicional: consulta os dados da empresa e devolve respostas e análises em linguagem natural com subscrição ativa.',
      },
      {
        open: false,
        q: 'Quanto custa o Guido Assistant?',
        a: 'O Guido Assistant é um módulo de 39 €/mês que inclui também os dashboards de Análise de Dados, com 7 dias de teste gratuito e sem necessidade de método de pagamento inicial.',
      },
      {
        open: false,
        q: 'A que dados acede o Guido Assistant?',
        a: 'Acede aos dados empresariais na sua conta Nerva, incluindo dados gerais da empresa, contas, movimentos, faturas e informação financeira e operacional.',
      },
      {
        open: false,
        q: 'Os meus dados estão seguros?',
        a: 'Sim: os dados são tratados na União Europeia / EEE, protegidos segundo o RGPD e não são utilizados para treinar modelos de inteligência artificial.',
      },
      {
        open: false,
        q: 'As respostas estão sempre corretas?',
        a: 'As respostas são geradas automaticamente e podem conter erros: confirme-as antes de tomar decisões.',
      },
      {
        open: false,
        q: 'O Guido Assistant substitui o contabilista ou consultor?',
        a: 'Não. As respostas têm finalidade de apoio operacional e não constituem aconselhamento contabilístico, fiscal, jurídico ou financeiro.',
      },
    ],
  },
};



export default function GuidoPage() {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.it;
  const [activeStep, setActiveStep] = useState(0);
  const current = d.topics[activeStep] || d.topics[0];

  return (
    <main className="prl-page">
      <section className="prl-hero">
        <div className="prl-hero-copy">
          <span className="prl-pill">{d.pill}</span>
          <h1>{d.heroTitle}</h1>
          <p>{d.heroDesc}</p>
          <div className="prl-hero-actions">
            <Link className="button primary" href="/how-it-works/">
              {d.tryNow}
            </Link>
            <a className="button ghost" href="#tutte-le-funzionalita">
              {d.howItWorks}
            </a>
          </div>
          <p className="prl-note">{d.heroNote}</p>
        </div>
        <Slot file="guido-01-hero.png" />
      </section>

      <section className="prl-features" id="tutte-le-funzionalita">
        <p className="prl-eyebrow">{d.featuresEyebrow}</p>
        <h2>{d.featuresTitle}</h2>
        <Slot file="guido-02-funzionalita.png" />
      </section>

      <section className="prl-interactive" id="come-funziona">
        <p className="prl-eyebrow">{d.interactiveEyebrow}</p>
        <h2>
          {d.interactiveTitleLead}
          <span>{d.interactiveTitleSpan}</span>
        </h2>
        <p className="prl-sub">{d.interactiveSub}</p>

        <div className="prl-step-tabs" role="tablist">
          {d.topics.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={activeStep === idx}
              className={`prl-step-tab ${activeStep === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStep(idx)}
            >
              <span className="prl-step-badge">{idx + 1}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <div className="prl-step-carousel">
          <button
            type="button"
            className="prl-step-arrow prl-step-prev"
            aria-label={d.prevLabel}
            onClick={() =>
              setActiveStep((prev) => (prev - 1 + d.topics.length) % d.topics.length)
            }
          >
            &lsaquo;
          </button>

          <div className="prl-panel-gigacard">
            <div className="prl-panel">
              <div className="prl-questions">
                <p className="prl-q-head">{d.suggestedHead}</p>
                {current.questions.map((q) => (
                  <div className="prl-q-card" key={q}>
                    &ldquo;{q}&rdquo;
                  </div>
                ))}
                <p className="prl-q-foot">{d.suggestedFoot}</p>
              </div>
              <Slot file={current.file} />
            </div>
          </div>

          <button
            type="button"
            className="prl-step-arrow prl-step-next"
            aria-label={d.nextLabel}
            onClick={() => setActiveStep((prev) => (prev + 1) % d.topics.length)}
          >
            &rsaquo;
          </button>
        </div>

        <div className="prl-step-dots" role="group" aria-label={d.dotsLabel}>
          {d.topics.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              aria-label={`${idx + 1}: ${t.label}`}
              aria-pressed={activeStep === idx}
              className={`prl-step-dot ${activeStep === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStep(idx)}
            />
          ))}
        </div>
      </section>

      <section className="prl-steps">
        <div className="prl-steps-grid">
          {d.processSteps.map((s) => (
            <article className="prl-step" key={s.n}>
              <div className="prl-step-bar" aria-hidden="true" />
              <span className="prl-step-num">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="prl-vs">
        <p className="prl-eyebrow">{d.vsEyebrow}</p>
        <h2>{d.vsTitle}</h2>
        <p className="prl-sub">{d.vsSub}</p>

        <div className="prl-table">
          <div className="prl-table-head">
            <span />
            <h3 className="prl-col-title-guido">
              <img
                className="prl-guido-icon"
                src="/assets/icons/guido-assistant.svg"
                alt=""
                aria-hidden="true"
              />
              <span>{d.colGuido}</span>
            </h3>
            <h3>{d.colGeneric}</h3>
          </div>
          {d.comparisonRows.map((row) => (
            <div className="prl-table-row" key={row.criterion}>
              <span className="prl-crit">{row.criterion}</span>
              <div className="prl-cell prl-cell-perla">
                <span className="prl-check" aria-hidden="true">
                  ☑
                </span>
                <span>{row.guido}</span>
              </div>
              <div className="prl-cell prl-cell-generic">{row.generic}</div>
            </div>
          ))}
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
    </main>
  );
}
