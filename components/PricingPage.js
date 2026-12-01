'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSite } from './SiteProvider';

const LAUNCH_DATE = '2026-01-01T00:00:00Z';

function useTwelveMonthCountdown(startIso) {
  const [remaining, setRemaining] = useState({
    days: 30,
    hours: 12,
    minutes: 8,
    seconds: 31
  });

  useEffect(() => {
    const startMs = new Date(startIso).getTime();
    const endMs = startMs + 365 * 24 * 60 * 60 * 1000;

    function tick() {
      const diff = Math.max(0, endMs - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setRemaining({ days, hours, minutes, seconds });
    }

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [startIso]);

  return remaining;
}

function Slot({ file }) {
  return (
    <div className="img-slot">
      <span>public/assets/images/{file}</span>
    </div>
  );
}

function IconSlot({ file }) {
  return (
    <div className="t-card-icon-slot prc-feat-icon-slot">
      <span>public/assets/icons/{file}</span>
    </div>
  );
}

const COPY = {
  it: {
    pill: 'Piattaforma AI per imprese e commercialisti',
    titleLead: 'Prezzi software ',
    titleHighlight: 'gestionale per PMI',
    subLine1: 'Soluzioni per aziende e studi di tutte le taglie e settori.',
    subLine2: 'Paghi in base alla dimensione aziendale. Nessun costo nascosto.',
    billingNote: 'Addebito ricorrente automatico su carta (disdicibile prima del rinnovo).',
    promo: {
      badge: 'Offerta di lancio',
      title: 'Primi 12 mesi su misura per chi parte o scala',
      desc: 'Rinnovo automatico su carta (mensile oppure annuale scontato). Attiva il piano base e integra consulenza finanziaria, AI/sviluppo o strategia commerciale solo quando ti serve.',
      monthlyLabel: 'Mensile promo (primi 12 mesi)',
      annualLabel: 'Annuale promo (fatturato annualmente)',
      rows: [
        { name: 'Micro-imprese (sotto 1M€ di fatturato)', monthlyBig: '€9', monthlyRest: '/mese', annual: '€90/anno' },
        { name: 'PMI in crescita (sopra 1M€ di fatturato)', monthlyBig: '€49', monthlyRest: '/mese', annual: '€490/anno' }
      ],
      units: { days: 'Giorni', hours: 'Ore', minutes: 'Min', seconds: 'Sec' },
      cta: 'Attiva l’offerta ora',
      href: '/how-it-works/',
      closeLabel: 'Chiudi offerta'
    },
    plans: [
      {
        title: 'Aziende neo costituite',
        desc: 'Per i primi 12 mesi di esercizio dall’avviamento: base operativa semplice per cassa, scadenze e movimenti.',
        price: '€9',
        unit: '/mese',
        annualNote: 'Oppure €90/anno (fatturato annualmente)',
        cta: 'Prova ora',
        href: '/how-it-works/'
      },
      {
        title: 'Micro-imprese (sotto 1M€ di fatturato)',
        desc: 'Per chi vuole gestire i flussi di cassa in modo semplice ed efficiente.',
        price: '€19',
        unit: '/mese',
        annualNote: 'Oppure €190/anno (fatturato annualmente)',
        cta: 'Prova ora',
        href: '/how-it-works/'
      },
      {
        title: 'PMI in crescita (sopra 1M€ di fatturato)',
        desc: 'Per chi ha maggiori volumi da monitorare e più conti da gestire.',
        price: '€99',
        unit: '/mese',
        annualNote: 'Oppure €990/anno (fatturato annualmente)',
        cta: 'Prova ora',
        href: '/how-it-works/'
      }
    ],
    featEyebrow: 'Cosa fa Nerva',
    featTitleLead: 'Amministrazione, finanza e contabilità ',
    featTitleHighlight: 'in un unico posto',
    featSub: 'Con Nerva puoi avere tutto integrato. Scegli tu quali funzionalità includere nel tuo piano.',
    features: [
      { num: '01', label: 'Riconciliazione', icon: 'pricing-feat-1.svg', title: 'Riconciliazione AI', desc: 'Nerva abbina da solo fatture e pagamenti sui tuoi conti, senza lavoro manuale.' },
      { num: '02', label: 'Tesoreria', icon: 'pricing-feat-2.svg', title: 'Cashflow e previsioni', desc: 'Saldi, movimenti e previsioni di cassa in tempo reale, su tutti i conti.' },
      { num: '03', label: 'Categorie', icon: 'pricing-feat-3.svg', title: 'Categorizzazione automatica', desc: 'Ogni movimento viene classificato in automatico, con regole che imposti una volta sola.' },
      { num: '04', label: 'Fatturazione', icon: 'pricing-feat-4.svg', title: 'Fatturazione elettronica', desc: 'Emetti e invii le fatture allo SdI direttamente dalla piattaforma.' },
      { num: '05', label: 'Scadenzario e F24', icon: 'pricing-feat-5.svg', title: 'Scadenzario e F24', desc: 'Scadenze, F24 e pagamenti sempre sotto controllo, senza dimenticanze.' },
      { num: '06', label: 'Banking', icon: 'pricing-feat-6.svg', title: 'Conto e carte aziendali', desc: 'Conto, carte e spese del team gestiti insieme al resto dell’amministrazione.' }
    ],
    featCta: 'Prova ora',
    addonEyebrow: 'Moduli aggiuntivi',
    addonTitleLead: 'Cosa puoi aggiungere al tuo ',
    addonTitleHighlight: 'software gestionale Nerva',
    addonSub: 'Integra al tuo piano delle funzionalità aggiuntive e rendi la tua esperienza in piattaforma ancora più completa.',
    addons: [
      {
        id: 'fatturazione-massiva',
        title: 'Fatturazione elettronica massiva',
        desc: 'Emetti e invii allo SdI centinaia di fatture in un’unica operazione.',
        file: 'prezzi-01-fatturazione-massiva.png'
      },
      {
        id: 'analisi-dati',
        title: 'Analisi dei dati finanziari',
        desc: 'Report e indicatori sempre aggiornati: ricavi, margini e cassa in un colpo d’occhio.',
        file: 'prezzi-02-analisi-dati.png'
      }
    ],
    addLabel: 'Aggiungi',
    accEyebrow: 'Per gli studi',
    accTitle: 'Sei un commercialista?',
    accDesc: 'Hai bisogno di più informazioni? Richiedi dettagli su piano e prezzi del nostro software AI di contabilità per commercialisti qui sotto.',
    accCta: 'Scopri di più',
    faqEyebrow: 'Domande frequenti',
    faqTitle: 'Domande sui prezzi',
    faqs: [
      {
        open: true,
        q: 'Come sono divisi i piani?',
        a: 'I piani sono pensati in base alla fase e alla dimensione dell’azienda (fatturato): aziende neo costituite, micro-imprese (sotto 1M€ di fatturato) e PMI in crescita (sopra 1M€ di fatturato).'
      },
      {
        open: false,
        q: 'Cosa cambia tra un piano e l’altro?',
        a: 'Cambiano capacità operativa, volumi gestiti, numero di conti/utenti e livello di supporto, mantenendo un’unica piattaforma integrata per amministrazione, finanza e contabilità e la possibilità di attivare moduli o consulenza su misura quando serve.'
      },
      {
        open: false,
        q: 'Come funziona la prova gratuita?',
        a: 'Puoi avviare una prova gratuita senza impegno per esplorare la piattaforma e capire come Nerva si adatta ai tuoi flussi, conti e scadenze prima di attivare o scegliere il piano più adatto.'
      },
      {
        open: false,
        q: 'Posso cambiare piano se l’azienda cresce?',
        a: 'Sì. Puoi passare al piano superiore quando vuoi; la differenza viene riproporzionata sul ciclo di fatturazione successivo.'
      }
    ],
    finalTitleLead: 'Libera tempo per la tua impresa ',
    finalTitleHighlight: 'grazie all’AI',
    finalSub: 'Richiedi una prova gratuita senza impegno.',
    finalCta: 'Prova ora'
  },
  en: {
    pill: 'AI platform for businesses and accountants',
    titleLead: 'Management software ',
    titleHighlight: 'pricing for SMEs',
    subLine1: 'Solutions for businesses and firms of all sizes and industries.',
    subLine2: 'You pay based on company size. No hidden costs.',
    billingNote: 'Automatic recurring card billing (cancel anytime before renewal).',
    promo: {
      badge: 'Launch offer',
      title: 'First 12 months built for starting or scaling',
      desc: 'Automatic card renewal (monthly or discounted annual billed yearly). Start on core SaaS and add financial, AI/software, or commercial consulting whenever needed.',
      monthlyLabel: 'Monthly promo (first 12 months)',
      annualLabel: 'Annual promo (billed yearly)',
      rows: [
        { name: 'Micro-enterprises (under €1M revenue)', monthlyBig: '€9', monthlyRest: '/month', annual: '€90/year' },
        { name: 'Growing SMEs (over €1M revenue)', monthlyBig: '€49', monthlyRest: '/month', annual: '€490/year' }
      ],
      units: { days: 'Days', hours: 'Hours', minutes: 'Min', seconds: 'Sec' },
      cta: 'Claim this offer now',
      href: '/how-it-works/',
      closeLabel: 'Close offer'
    },
    plans: [
      {
        title: 'Newly incorporated companies',
        desc: 'For the first 12 months of operation from startup: clean operational core for cash, deadlines, and movements.',
        price: '€9',
        unit: '/month',
        annualNote: 'Or €90/year (billed yearly)',
        cta: 'Get started',
        href: '/how-it-works/'
      },
      {
        title: 'Micro-enterprises (under €1M revenue)',
        desc: 'For teams looking to manage cash flows simply and efficiently.',
        price: '€19',
        unit: '/month',
        annualNote: 'Or €190/year (billed yearly)',
        cta: 'Get started',
        href: '/how-it-works/'
      },
      {
        title: 'Growing SMEs (over €1M revenue)',
        desc: 'For businesses with higher transaction volume and multiple accounts to manage.',
        price: '€99',
        unit: '/month',
        annualNote: 'Or €990/year (billed yearly)',
        cta: 'Get started',
        href: '/how-it-works/'
      }
    ],
    featEyebrow: 'What Nerva does',
    featTitleLead: 'Administration, finance, and accounting ',
    featTitleHighlight: 'in one place',
    featSub: 'Keep everything integrated in Nerva and choose the modules that fit your workflow.',
    features: [
      { num: '01', label: 'Reconciliation', icon: 'pricing-feat-1.svg', title: 'AI Reconciliation', desc: 'Automatically matches invoices with bank transactions without manual effort.' },
      { num: '02', label: 'Treasury', icon: 'pricing-feat-2.svg', title: 'Cash flow & forecasts', desc: 'Real-time balances, transactions, and cash forecasts across every account.' },
      { num: '03', label: 'Categories', icon: 'pricing-feat-3.svg', title: 'Automatic categorization', desc: 'Classifies every movement automatically using rules you set once.' },
      { num: '04', label: 'Invoicing', icon: 'pricing-feat-4.svg', title: 'Electronic invoicing', desc: 'Issue and send invoices directly from the platform.' },
      { num: '05', label: 'Deadlines & Tax', icon: 'pricing-feat-5.svg', title: 'Schedules & tax payments', desc: 'Keep payment dates, tax filings, and outgoing transfers under control.' },
      { num: '06', label: 'Banking', icon: 'pricing-feat-6.svg', title: 'Accounts & corporate cards', desc: 'Manage accounts, cards, and team expenses alongside core administration.' }
    ],
    featCta: 'Get started',
    addonEyebrow: 'Add-on modules',
    addonTitleLead: 'What you can add to your ',
    addonTitleHighlight: 'Nerva platform',
    addonSub: 'Extend your plan with optional capabilities tailored to your operations.',
    addons: [
      {
        id: 'fatturazione-massiva',
        title: 'Bulk electronic invoicing',
        desc: 'Issue and submit large batches of invoices in a single streamlined flow.',
        file: 'prezzi-01-fatturazione-massiva.png'
      },
      {
        id: 'analisi-dati',
        title: 'Financial data analytics',
        desc: 'Up-to-date reports and KPIs covering revenue, margins, and cash at a glance.',
        file: 'prezzi-02-analisi-dati.png'
      }
    ],
    addLabel: 'Add',
    accEyebrow: 'For accounting firms',
    accTitle: 'Are you an accountant?',
    accDesc: 'Need more details? Request information on plans and pricing for our AI accounting workspace for firms.',
    accCta: 'Learn more',
    faqEyebrow: 'Frequently asked questions',
    faqTitle: 'Pricing questions',
    faqs: [
      {
        open: true,
        q: 'How are the plans divided?',
        a: 'Plans are structured around company stage and size (revenue): newly incorporated companies, micro-enterprises (under €1M revenue), and growing SMEs (over €1M revenue).'
      },
      {
        open: false,
        q: 'What changes from one plan to another?',
        a: 'Operational capacity, transaction volumes, accounts/users, and support scope scale with your needs, while keeping administration, finance, and accounting unified in one platform with optional add-ons and consulting.'
      },
      {
        open: false,
        q: 'How does the free trial work?',
        a: 'You can request a free trial with no commitment to see how Nerva fits your workflows, cash flow, and deadlines before choosing or activating a plan.'
      },
      {
        open: false,
        q: 'Can I switch plans as my company grows?',
        a: 'Yes. You can move up whenever your company scales, with adjustments prorated on the next billing cycle.'
      }
    ],
    finalTitleLead: 'Free up time for your business ',
    finalTitleHighlight: 'with AI',
    finalSub: 'Request a free trial with no commitment.',
    finalCta: 'Get started'
  },
  pt: {
    pill: 'Plataforma de IA para empresas e contabilistas',
    titleLead: 'Preços de software ',
    titleHighlight: 'de gestão para PME',
    subLine1: 'Soluções para empresas e gabinetes de todas as dimensões e setores.',
    subLine2: 'Paga conforme a dimensão da empresa. Sem custos ocultos.',
    billingNote: 'Cobrança recorrente automática por cartão (cancelável antes da renovação).',
    promo: {
      badge: 'Oferta de lançamento',
      title: 'Primeiros 12 meses feitos para começar ou escalar',
      desc: 'Renovação automática por cartão (mensal ou anual com desconto). Comece no SaaS base e adicione consultoria financeira, IA/software ou estratégia comercial quando precisar.',
      monthlyLabel: 'Mensal promo (primeiros 12 meses)',
      annualLabel: 'Anual promo (faturado anualmente)',
      rows: [
        { name: 'Microempresas (faturação abaixo de 1M€)', monthlyBig: '€9', monthlyRest: '/mês', annual: '€90/ano' },
        { name: 'PME em crescimento (faturação acima de 1M€)', monthlyBig: '€49', monthlyRest: '/mês', annual: '€490/ano' }
      ],
      units: { days: 'Dias', hours: 'Horas', minutes: 'Min', seconds: 'Seg' },
      cta: 'Ativar oferta agora',
      href: '/how-it-works/',
      closeLabel: 'Fechar oferta'
    },
    plans: [
      {
        title: 'Empresas recém-constituídas',
        desc: 'Nos primeiros 12 meses de atividade desde o arranque: base operacional simples para caixa, prazos e movimentos.',
        price: '€9',
        unit: '/mês',
        annualNote: 'Ou €90/ano (faturado anualmente)',
        cta: 'Começar agora',
        href: '/how-it-works/'
      },
      {
        title: 'Microempresas (faturação abaixo de 1M€)',
        desc: 'Para quem quer gerir os fluxos de caixa de forma simples e eficiente.',
        price: '€19',
        unit: '/mês',
        annualNote: 'Ou €190/ano (faturado anualmente)',
        cta: 'Começar agora',
        href: '/how-it-works/'
      },
      {
        title: 'PME em crescimento (faturação acima de 1M€)',
        desc: 'Para quem tem maiores volumes a monitorizar e mais contas para gerir.',
        price: '€99',
        unit: '/mês',
        annualNote: 'Ou €990/ano (faturado anualmente)',
        cta: 'Começar agora',
        href: '/how-it-works/'
      }
    ],
    featEyebrow: 'O que a Nerva faz',
    featTitleLead: 'Administração, finanças e contabilidade ',
    featTitleHighlight: 'num único lugar',
    featSub: 'Tenha tudo integrado na Nerva e escolha os módulos certos para a sua operação.',
    features: [
      { num: '01', label: 'Reconciliação', icon: 'pricing-feat-1.svg', title: 'Reconciliação com IA', desc: 'Associa automaticamente faturas e movimentos bancários sem trabalho manual.' },
      { num: '02', label: 'Tesouraria', icon: 'pricing-feat-2.svg', title: 'Cash flow e previsões', desc: 'Saldos, movimentos e previsões de caixa em tempo real em todas as contas.' },
      { num: '03', label: 'Categorias', icon: 'pricing-feat-3.svg', title: 'Categorização automática', desc: 'Classifica cada movimento automaticamente com regras configuradas uma só vez.' },
      { num: '04', label: 'Faturação', icon: 'pricing-feat-4.svg', title: 'Faturação eletrónica', desc: 'Emita e envie faturas diretamente a partir da plataforma.' },
      { num: '05', label: 'Prazos e impostos', icon: 'pricing-feat-5.svg', title: 'Agenda e pagamentos fiscais', desc: 'Mantenha prazos, obrigações e pagamentos sob controlo sem falhas.' },
      { num: '06', label: 'Banking', icon: 'pricing-feat-6.svg', title: 'Contas e cartões empresariais', desc: 'Gerencie contas, cartões e despesas da equipa junto à administração.' }
    ],
    featCta: 'Começar agora',
    addonEyebrow: 'Módulos adicionais',
    addonTitleLead: 'O que pode adicionar à sua ',
    addonTitleHighlight: 'plataforma Nerva',
    addonSub: 'Integre funcionalidades adicionais ao seu plano para uma operação ainda mais completa.',
    addons: [
      {
        id: 'fatturazione-massiva',
        title: 'Faturação eletrónica em massa',
        desc: 'Emita e submeta centenas de faturas num único fluxo operacional.',
        file: 'prezzi-01-fatturazione-massiva.png'
      },
      {
        id: 'analisi-dati',
        title: 'Análise de dados financeiros',
        desc: 'Relatórios e indicadores atualizados: receitas, margens e caixa num relance.',
        file: 'prezzi-02-analisi-dati.png'
      }
    ],
    addLabel: 'Adicionar',
    accEyebrow: 'Para gabinetes',
    accTitle: 'É contabilista?',
    accDesc: 'Precisa de mais detalhes? Peça informações sobre planos e preços da nossa solução de IA para contabilistas.',
    accCta: 'Saber mais',
    faqEyebrow: 'Perguntas frequentes',
    faqTitle: 'Perguntas sobre preços',
    faqs: [
      {
        open: true,
        q: 'Como estão divididos os planos?',
        a: 'Os planos são definidos de acordo com a fase e a dimensão da empresa (faturação): empresas recém-constituídas, microempresas (faturação abaixo de 1M€) e PME em crescimento (faturação acima de 1M€).'
      },
      {
        open: false,
        q: 'O que muda de um plano para outro?',
        a: 'Mudam a capacidade operacional, os volumes, o número de contas/utilizadores e o nível de apoio, mantendo administração, finanças e contabilidade integrados numa única plataforma, com módulos e consultoria opcionais.'
      },
      {
        open: false,
        q: 'Como funciona o período de avaliação gratuito?',
        a: 'Pode pedir uma demonstração ou avaliação gratuita sem compromisso para ver como a Nerva se adapta aos seus fluxos, contas e prazos antes de avançar.'
      },
      {
        open: false,
        q: 'Posso mudar de plano se a empresa crescer?',
        a: 'Sim. Pode mudar de plano sempre que a empresa crescer, com acerto proporcional no ciclo seguinte.'
      }
    ],
    finalTitleLead: 'Liberte tempo para a sua empresa ',
    finalTitleHighlight: 'com a IA',
    finalSub: 'Peça uma demonstração gratuita sem compromisso.',
    finalCta: 'Começar agora'
  }
};

export default function PricingPage() {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.it;
  const cd = useTwelveMonthCountdown(LAUNCH_DATE);
  const [bannerOpen, setBannerOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setBannerOpen(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="prc-page">
      {bannerOpen && (
        <div
          className="prc-popup-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={d.promo.title}
          onClick={() => setBannerOpen(false)}
        >
          <div
            className="prc-promo-banner prc-promo-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="prc-popup-close"
              aria-label={d.promo.closeLabel}
              onClick={() => setBannerOpen(false)}
            >
              ×
            </button>

            <div className="prc-promo-head">
              <div>
                <div className="prc-promo-badge-card">
                  <span className="prc-promo-badge">{d.promo.badge}</span>
                </div>
                <h2>{d.promo.title}</h2>
                <p>{d.promo.desc}</p>
              </div>
              <div className="prc-countdown" role="timer">
                <div className="prc-cd-box">
                  <strong>{String(cd.days).padStart(2, '0')}</strong>
                  <span>{d.promo.units.days}</span>
                </div>
                <div className="prc-cd-box">
                  <strong>{String(cd.hours).padStart(2, '0')}</strong>
                  <span>{d.promo.units.hours}</span>
                </div>
                <div className="prc-cd-box">
                  <strong>{String(cd.minutes).padStart(2, '0')}</strong>
                  <span>{d.promo.units.minutes}</span>
                </div>
                <div className="prc-cd-box">
                  <strong>{String(cd.seconds).padStart(2, '0')}</strong>
                  <span>{d.promo.units.seconds}</span>
                </div>
              </div>
            </div>

            <div className="prc-promo-grid">
              {d.promo.rows.map((row) => (
                <div className="prc-promo-card" key={row.name}>
                  <strong>{row.name}</strong>
                  <div className="prc-promo-prices">
                    <div className="prc-promo-monthly-block">
                      <span className="prc-promo-price-label">{d.promo.monthlyLabel}:</span>
                      <div className="prc-promo-monthly-line">
                        <span className="prc-promo-big-price">{row.monthlyBig}</span>
                        <span className="prc-promo-unit-price">{row.monthlyRest}</span>
                      </div>
                    </div>
                    <div className="prc-promo-annual-block">
                      <span className="prc-promo-price-label">{d.promo.annualLabel}:</span>
                      <b>{row.annual}</b>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="prc-popup-actions">
              <Link
                className="button dark"
                href={d.promo.href}
                onClick={() => setBannerOpen(false)}
              >
                {d.promo.cta}
              </Link>
            </div>
          </div>
        </div>
      )}

      <section className="prc-top" id="pricing-top">
        <div className="prc-top-inner">
          <span className="prc-pill">{d.pill}</span>
          <h1>
            {d.titleLead}
            <span>{d.titleHighlight}</span>
          </h1>
          <p className="prc-sub">
            {d.subLine1}
            <br />
            {d.subLine2}
          </p>

          <div className="prc-plans">
            {d.plans.map((p) => (
              <article className="prc-plan" key={p.title}>
                <h2>{p.title}</h2>
                <p className="prc-plan-desc">{p.desc}</p>
                <div className="prc-price">
                  <strong>{p.price}</strong>
                  {p.unit && <span>{p.unit}</span>}
                </div>
                <p className="prc-plan-annual">{p.annualNote}</p>
                <Link className="button dark prc-plan-btn" href={p.href}>
                  {p.cta}
                </Link>
              </article>
            ))}
          </div>

          <p className="prc-billing-note">{d.billingNote}</p>
        </div>
      </section>

      <section className="prc-features">
        <div className="prc-sec-head">
          <p className="prc-eyebrow">{d.featEyebrow}</p>
          <h2>
            {d.featTitleLead}
            <span>{d.featTitleHighlight}</span>
          </h2>
          <p className="prc-sec-sub">{d.featSub}</p>
        </div>

        <div className="prc-feat-grid">
          {d.features.map((f) => (
            <article className="prc-feat-card" key={f.num}>
              <div className="prc-feat-kicker">
                <span className="prc-feat-num">{f.num}</span>
                <span className="prc-feat-label">{f.label}</span>
              </div>
              <IconSlot file={f.icon} />
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </article>
          ))}
        </div>

        <div className="prc-center-cta">
          <Link className="button dark" href="/how-it-works/">
            {d.featCta}
          </Link>
        </div>
      </section>

      <section className="prc-addons">
        <div className="prc-addons-inner">
          <div className="prc-sec-head">
            <p className="prc-eyebrow">{d.addonEyebrow}</p>
            <h2>
              {d.addonTitleLead}
              <span>{d.addonTitleHighlight}</span>
            </h2>
            <p className="prc-sec-sub">{d.addonSub}</p>
          </div>

          <div className="prc-addon-grid">
            {d.addons.map((a) => (
              <article className="prc-addon-card" key={a.id}>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
                <Slot file={a.file} />
                <div className="prc-addon-footer">
                  <a className="button prc-add-btn" href="#pricing-top">
                    {d.addLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="prc-accountant-banner">
        <div className="prc-accountant-inner">
          <div className="prc-banner-copy">
            <p className="prc-eyebrow prc-eyebrow-light">{d.accEyebrow}</p>
            <h2>{d.accTitle}</h2>
            <p>{d.accDesc}</p>
            <Link className="button prc-banner-btn" href="/accountants/#form-commercialisti">
              {d.accCta}
            </Link>
          </div>
          <Slot file="prezzi-03-commercialista.png" />
        </div>
      </section>

      <section className="p-faq">
        <p className="p-eyebrow">{d.faqEyebrow}</p>
        <h2>{d.faqTitle}</h2>
        {d.faqs.map((item) => (
          <details key={item.q} open={item.open || undefined}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </section>

      <section className="prc-final-cta">
        <h2>
          {d.finalTitleLead}
          <span>{d.finalTitleHighlight}</span>
        </h2>
        <p>{d.finalSub}</p>
        <Link className="button dark" href="/how-it-works/">
          {d.finalCta}
        </Link>
      </section>
    </main>
  );
}
