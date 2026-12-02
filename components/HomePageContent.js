'use client';

import { ImageSlot } from '@/components/sections';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useSite } from '@/components/SiteProvider';

const HOME_COPY = {
  en: {
    eyebrow: 'Business Financial Management',
    heroTitleLead: 'More control over ',
    heroTitleHighlight: 'your business numbers with AI',
    heroSub: 'Cut time spent on administration and accounting by up to 90%',
    tryNow: 'Get started',
    howItWorks: 'How it works',
    heroNote: 'No credit card required to get started',
    guidoTitle: "Ask Guido Assistant: Nerva's AI Assistant",
    guidoLead: 'Turn company data into real-time decisions.',
    guidoCta: 'Discover Guido Assistant',
    agentEyebrow: "Nerva's AI Assistant",
    agentTitleLead: 'You stay in control, ',
    agentTitleHighlight: 'Nerva does the work for you',
    agentLead:
      'Nerva uses AI to reconcile, categorize, and sync transactions and invoices. So you can spend more time growing your business or firm while staying in control of final decisions.',
    audienceEyebrow: 'Who Nerva is for',
    audienceTitle: 'The platform for businesses and accountants',
    bizTag: 'Businesses',
    bizTitle: 'All your numbers under control',
    bizBullets: [
      'Automatic reconciliation and categorization',
      'Real-time cash flow and liquidity forecasts',
      'Clear, always up-to-date payment schedule',
      'Mobile app for payments and due dates',
    ],
    bizCta: 'For businesses',
    accTag: 'Accountants',
    accTitle: 'Less admin work, more advisory',
    accBullets: [
      'Fast booking of invoices and bank transactions',
      'Upload and submission of foreign self-invoices',
      'Fixed-asset register import and invoice recognition',
      'Tax form generation and payment in a few clicks',
    ],
    accCta: 'For accountants',
    whatTitle: 'What Nerva does',
    whatSubLead: 'Administration and accounting, ',
    whatSubHighlight: 'all in one place',
    b1Name: 'Treasury',
    b1Title: 'Cash flow and schedules always up to date',
    b1Lead:
      'Keep due dates and cash flows under control in real time. AI automatically matches transactions and invoices-you decide whether to confirm or edit.',
    b2Name: 'Accounting',
    b2Title: 'Automated accounting entries',
    b2Lead:
      'Automate up to 95% of your firm’s accounting entries. Choose how many clients to start with. Direct support-no tickets.',
    b3Name: 'Banking',
    b3Title: 'Accounts, cards, and payments in one place',
    b3Lead:
      'Make payments from desktop and mobile app in a few clicks. Manage corporate cards for your team with spending rules and monitor your cash at any time.',
    intTitleLead: 'Connects to everything,',
    intTitleHighlight: 'you already use',
    intSub:
      'Banks, accounting software, ERPs. Nerva connects to your existing tools in a few clicks via API.',
    ctaTitleLead: 'Free up time for your business, ',
    ctaTitleHighlight: 'powered by AI',
    ctaSub: 'Request a free trial with no commitment.',
  },
  it: {
    eyebrow: 'Business Financial Management',
    heroTitleLead: 'Più controllo sui ',
    heroTitleHighlight: "tuoi numeri aziendali con l'AI",
    heroSub: 'Riduci fino al 90% il tempo per amministrazione e contabilità',
    tryNow: 'Prova ora',
    howItWorks: 'Come funziona',
    heroNote: 'Non serve la carta di credito per iniziare',
    guidoTitle: "Chiedi a Guido Assistant: l'AI Assistant di Nerva",
    guidoLead: 'Trasforma i dati aziendali in decisioni in tempo reale.',
    guidoCta: 'Scopri Guido Assistant',
    agentEyebrow: 'AI Assistant di Nerva',
    agentTitleLead: 'Tu hai il controllo, ',
    agentTitleHighlight: 'Nerva fa il lavoro per te',
    agentLead:
      "Nerva utilizza l'AI per riconciliare, categorizzare, sincronizzare movimenti e fatture. Così puoi dedicare più tempo a far crescere la tua impresa o il tuo studio, e restare in controllo delle decisioni finali.",
    audienceEyebrow: 'A chi si rivolge Nerva',
    audienceTitle: 'La piattaforma per imprese e commercialisti',
    bizTag: 'Imprese',
    bizTitle: 'Tutti i tuoi numeri sotto controllo',
    bizBullets: [
      'Riconciliazione e categorizzazione automatica',
      'Cashflow e previsioni di cassa in tempo reale',
      'Scadenzario chiaro sempre aggiornato',
      'App mobile per pagamenti e scadenze',
    ],
    bizCta: 'Per imprese',
    accTag: 'Commercialisti',
    accTitle: 'Meno operatività, più consulenza',
    accBullets: [
      'Registrazione veloce di fatture e movimenti',
      'Caricamento e invio di autofatture estere',
      'Importazione del registro cespiti e rilevazione in fattura',
      'Generazione e pagamento F24 in pochi click',
    ],
    accCta: 'Per commercialisti',
    whatTitle: 'Cosa fa Nerva',
    whatSubLead: 'Amministrazione e contabilità, ',
    whatSubHighlight: 'tutto in un unico posto',
    b1Name: 'Tesoreria',
    b1Title: 'Cashflow e scadenzario sempre aggiornati',
    b1Lead:
      "Tieni sotto controllo scadenze e flussi di cassa in tempo reale. L'AI abbina in automatico movimenti e fatture. Decidi tu se confermare o modificare.",
    b2Name: 'Contabilità',
    b2Title: 'Registrazioni contabili automatizzate',
    b2Lead:
      "Automatizza fino al 95% delle registrazioni contabili del tuo studio. Scegli tu con quanti clienti iniziare. L'assistenza è diretta; no ticket.",
    b3Name: 'Banking',
    b3Title: 'Conti, carte e pagamenti in un unico posto',
    b3Lead:
      'Fai pagamenti da computer e app mobile in pochi click. Gestisci le carte aziendali per il team con regole di spesa e tieni sotto controllo la tua cassa in ogni momento.',
    intTitleLead: 'Si collega a tutto',
    intTitleHighlight: 'quello che già usi',
    intSub:
      'Banche, software di contabilità, ERP. Nerva si collega al tuo gestionale in pochi click via API.',
    ctaTitleLead: 'Libera tempo per la tua impresa, ',
    ctaTitleHighlight: "grazie all'AI",
    ctaSub: 'Richiedi una prova gratuita senza impegno.',
  },
  pt: {
    eyebrow: 'Business Financial Management',
    heroTitleLead: 'Mais controlo sobre ',
    heroTitleHighlight: 'os números da sua empresa com IA',
    heroSub: 'Reduza até 90% o tempo gasto em administração e contabilidade',
    tryNow: 'Experimentar agora',
    howItWorks: 'Como funciona',
    heroNote: 'Não é necessário cartão de crédito para começar',
    guidoTitle: 'Pergunte ao Guido Assistant: o Assistente de IA da Nerva',
    guidoLead: 'Transforme os dados da empresa em decisões em tempo real.',
    guidoCta: 'Descubra o Guido Assistant',
    agentEyebrow: 'Assistente de IA da Nerva',
    agentTitleLead: 'Você mantém o controlo, ',
    agentTitleHighlight: 'a Nerva faz o trabalho por si',
    agentLead:
      'A Nerva utiliza IA para reconciliar, categorizar e sincronizar movimentos e faturas. Assim pode dedicar mais tempo a fazer crescer a sua empresa ou escritório, mantendo o controlo das decisões finais.',
    audienceEyebrow: 'A quem se destina a Nerva',
    audienceTitle: 'A plataforma para empresas e contabilistas',
    bizTag: 'Empresas',
    bizTitle: 'Todos os seus números sob controlo',
    bizBullets: [
      'Reconciliação e categorização automática',
      'Fluxo de caixa e previsões de tesouraria em tempo real',
      'Agenda de vencimentos clara e sempre atualizada',
      'Aplicação móvel para pagamentos e vencimentos',
    ],
    bizCta: 'Para empresas',
    accTag: 'Contabilistas',
    accTitle: 'Menos trabalho operacional, mais consultoria',
    accBullets: [
      'Registo rápido de faturas e movimentos',
      'Carregamento e envio de autofaturas internacionais',
      'Importação do registo de ativos e reconhecimento em fatura',
      'Geração e pagamento de impostos em poucos cliques',
    ],
    accCta: 'Para contabilistas',
    whatTitle: 'O que faz a Nerva',
    whatSubLead: 'Administração e contabilidade, ',
    whatSubHighlight: 'tudo num só lugar',
    b1Name: 'Tesouraria',
    b1Title: 'Fluxo de caixa e vencimentos sempre atualizados',
    b1Lead:
      'Mantenha vencimentos e fluxos de caixa sob controlo em tempo real. A IA associa automaticamente movimentos e faturas; você decide se confirma ou edita.',
    b2Name: 'Contabilidade',
    b2Title: 'Lançamentos contabilísticos automatizados',
    b2Lead:
      'Automatize até 95% dos lançamentos contabilísticos do seu escritório. Escolha com quantos clientes começar. Suporte direto, sem tickets.',
    b3Name: 'Banking',
    b3Title: 'Contas, cartões e pagamentos num só lugar',
    b3Lead:
      'Faça pagamentos a partir do computador e da app móvel em poucos cliques. Gerencie cartões empresariais para a equipa com regras de despesa e acompanhe o caixa a qualquer momento.',
    intTitleLead: 'Liga-se a tudo,',
    intTitleHighlight: 'o que já utiliza',
    intSub:
      'Bancos, software de contabilidade, ERP. A Nerva liga-se ao seu sistema em poucos cliques via API.',
    ctaTitleLead: 'Liberte tempo para a sua empresa, ',
    ctaTitleHighlight: 'graças à IA',
    ctaSub: 'Peça um teste gratuito sem compromisso.',
  },
};



export default function HomePageContent() {
  const { lang } = useSite();
  const c = HOME_COPY[lang] || HOME_COPY.en;

  return (
    <main>
      <section className="hero-center section-shell">
        <div className="eyebrow"><span className="pill-icon-slot">public/assets/icons/hero-home.svg</span><span>{c.eyebrow}</span></div>
        <h1>
          {c.heroTitleLead}
          <span className="txt-cobalt">{c.heroTitleHighlight}</span>
        </h1>
        <p>{c.heroSub}</p>
        <div className="hero-buttons center">
          <a className="button primary" href="https://app.avren.it/login">
            {c.tryNow}
          </a>
          <Link className="button ghost" href="/how-it-works/">
            {c.howItWorks}
          </Link>
        </div>
        <div className="hero-note">{c.heroNote}</div>
        <ImageSlot src="anim-hero.png" className="wide-anim" />
      </section>

      <section className="perla section-shell">
        <div>
          <h2 className="h2big">{c.guidoTitle}</h2>
          <p className="lead">{c.guidoLead}</p>
          <Link className="button primary" href="/guido/">
            {c.guidoCta}
          </Link>
        </div>
        <ImageSlot src="anim-guido.png" className="anim-side" />
      </section>

      <section className="agentica section-shell">
        <div>
          <div className="eyebrow">{c.agentEyebrow}</div>
          <h2 className="h2big">
            {c.agentTitleLead}
            <span className="txt-cobalt">{c.agentTitleHighlight}</span>
          </h2>
          <p className="lead">{c.agentLead}</p>
          <div className="hero-buttons">
            <a className="button primary" href="https://app.avren.it/login">
              {c.tryNow}
            </a>
            <Link className="button ghost" href="/how-it-works/">
              {c.howItWorks}
            </Link>
          </div>
        </div>
        <ImageSlot src="anim-ai-agentica.png" className="anim-side" />
      </section>

      <section className="audience2 section-shell">
        <div className="eyebrow">{c.audienceEyebrow}</div>
        <h2 className="h2big">{c.audienceTitle}</h2>
        <div className="duo">
          <article className="biz">
            <span className="duo-tag">{c.bizTag}</span>
            <h3>{c.bizTitle}</h3>
            <ul>
              {c.bizBullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link className="button primary duo-btn-navy" href="/treasury/">
              {c.bizCta} <ArrowRight size={16} />
            </Link>
          </article>
          <article className="acc">
            <span className="duo-tag">{c.accTag}</span>
            <h3>{c.accTitle}</h3>
            <ul>
              {c.accBullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link className="button ghost duo-btn-white" href="/accountants/">
              {c.accCta} <ArrowRight size={16} />
            </Link>
          </article>
        </div>
      </section>

      <div className="what-group-band">
      <section className="what section-shell">
        <h2 className="h2big">{c.whatTitle}</h2>
        <p className="sub">
          {c.whatSubLead}
          <span className="txt-cobalt">{c.whatSubHighlight}</span>
        </p>
      </section>

      <section className="num-block section-shell">
        <div>
          <div className="num-label">01</div>
          <div className="num-name">{c.b1Name}</div>
          <h2>{c.b1Title}</h2>
          <p className="lead">{c.b1Lead}</p>
        </div>
        <ImageSlot src="anim-tesoreria.png" className="anim-side" />
      </section>

      <section className="num-block section-shell">
        <ImageSlot src="anim-contabilita.png" className="anim-side" />
        <div>
          <div className="num-label">02</div>
          <div className="num-name">{c.b2Name}</div>
          <h2>{c.b2Title}</h2>
          <p className="lead">{c.b2Lead}</p>
        </div>
      </section>

      <section className="num-block section-shell">
        <div>
          <div className="num-label">03</div>
          <div className="num-name">{c.b3Name}</div>
          <h2>{c.b3Title}</h2>
          <p className="lead">{c.b3Lead}</p>
        </div>
        <ImageSlot src="anim-banking.png" className="anim-side" />
      </section>

      </div>

      <section className="integrazioni section-shell">
        <h2 className="h2big">
          {c.intTitleLead}
          <br />
          <span className="txt-cobalt">{c.intTitleHighlight}</span>
        </h2>
        <p className="sub">{c.intSub}</p>
        <ImageSlot src="integrazioni.png" className="wide-anim" />
      </section>

      <section className="cta-final section-shell">
        <h2>
          {c.ctaTitleLead}
          <span className="txt-cobalt">{c.ctaTitleHighlight}</span>
        </h2>
        <p>{c.ctaSub}</p>
        <a className="button cta-btn-white" href="https://app.avren.it/login">
          {c.tryNow}
        </a>
      </section>
    </main>
  );
}
