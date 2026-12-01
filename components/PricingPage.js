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
    pill: 'Piattaforma AI per imprese e commercialisti',
    titleLead: 'Prezzi software ',
    titleHighlight: 'gestionale per PMI',
    sub: 'Soluzioni per aziende e studi di tutte le taglie e settori. Paghi in base alla dimensione aziendale. Nessun costo nascosto.',
    trust: ['Eccellente Trustpilot', '+5000 aziende clienti', '100% Italiana'],
    billingNote: 'Prezzi validi per abbonamenti annuali, fatturati annualmente.',
    plans: [
      {
        title: 'Aziende neo costituite',
        desc: 'Per chi vuole gestire i flussi di cassa in modo semplice ed efficiente.',
        prefix: 'A partire da',
        price: '€69',
        unit: '/mese',
        cta: 'Prova ora',
        href: '/how-it-works/'
      },
      {
        title: 'PMI sotto 1M€ di fatturato',
        desc: 'Per chi ha maggiori volumi da monitorare e più conti da gestire.',
        prefix: 'A partire da',
        price: '€129',
        unit: '/mese',
        cta: 'Prova ora',
        href: '/how-it-works/'
      },
      {
        title: 'PMI sopra 1M€ di fatturato',
        desc: 'Un piano personalizzato sulle tue esigenze.',
        prefix: null,
        price: 'Su misura',
        unit: null,
        cta: 'Parla con noi',
        href: '/how-it-works/'
      }
    ],
    featEyebrow: 'Cosa fa Nerva',
    featTitleLead: 'Amministrazione, finanza e contabilità in ',
    featTitleHighlight: 'un unico posto',
    featSub: 'Con Nerva puoi avere tutto integrato. Scegli tu quali funzionalità includere nel tuo piano.',
    features: [
      { code: '01 — Riconciliazione', title: 'Riconciliazione AI', desc: 'Nerva abbina da solo fatture e pagamenti sui tuoi conti, senza lavoro manuale.' },
      { code: '02 — Tesoreria', title: 'Cashflow e previsioni', desc: 'Saldi, movimenti e previsioni di cassa in tempo reale, su tutti i conti.' },
      { code: '03 — Categorie', title: 'Categorizzazione automatica', desc: 'Ogni movimento viene classificato in automatico, con regole che imposti una volta sola.' },
      { code: '04 — Fatturazione', title: 'Fatturazione elettronica', desc: 'Emetti e invii le fatture allo SdI direttamente dalla piattaforma.' },
      { code: '05 — Scadenzario e F24', title: 'Scadenzario e F24', desc: 'Scadenze, F24 e pagamenti sempre sotto controllo, senza dimenticanze.' },
      { code: '06 — Banking', title: 'Conto e carte aziendali', desc: 'Conto, carte e spese del team gestiti insieme al resto dell’amministrazione.' }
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
    addedLabel: 'Aggiunto ✓',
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
        a: 'I piani sono in base alla dimensione della tua azienda (fatturato): Micro, PMI e grande impresa. Le funzionalità sono le stesse in tutti; cambiano la capacità (utenti, movimenti, sedi) e il livello di assistenza.'
      },
      {
        open: false,
        q: 'Cosa cambia tra un piano e l’altro?',
        a: 'Solo capacità e supporto: numero di utenti, movimenti al mese, sedi ed entità gestite, e il livello di assistenza (da email & chat fino all’account manager dedicato). Tutte le funzionalità di Nerva sono incluse ovunque.'
      },
      {
        open: false,
        q: 'Come funziona la prova gratuita?',
        a: 'Provi Nerva senza inserire la carta. Colleghi i conti, importi lo storico e usi la piattaforma: al termine il tuo referente ti propone il piano più adatto alla tua dimensione aziendale.'
      },
      {
        open: false,
        q: 'Posso cambiare piano se l’azienda cresce?',
        a: 'Sì. Quando superi la soglia di fatturato o ti servono più utenti/sedi passi al piano superiore quando vuoi; la differenza viene riproporzionata sul ciclo di fatturazione successivo.'
      }
    ],
    finalTitleLead: 'Libera tempo per la tua impresa ',
    finalTitleHighlight: 'grazie all’AI',
    finalSub: 'Richiedi una prova gratuita senza impegno.',
    finalCta: 'Prova ora'
  },
  en: {
    pill: 'AI Platform for Businesses & Accountants',
    titleLead: 'Management software ',
    titleHighlight: 'pricing for SMEs',
    sub: 'Solutions for companies and firms of all sizes and industries. Pricing scales with your business size. No hidden fees.',
    trust: ['Excellent Trustpilot', '+5,000 client companies', '100% European'],
    billingNote: 'Prices apply to annual subscriptions billed yearly.',
    plans: [
      {
        title: 'Newly incorporated companies',
        desc: 'For teams that want to manage cash flows simply and efficiently from day one.',
        prefix: 'Starting from',
        price: '€69',
        unit: '/month',
        cta: 'Get started',
        href: '/how-it-works/'
      },
      {
        title: 'SMEs under €1M revenue',
        desc: 'For businesses with higher transaction volume and multiple accounts to track.',
        prefix: 'Starting from',
        price: '€129',
        unit: '/month',
        cta: 'Get started',
        href: '/how-it-works/'
      },
      {
        title: 'SMEs over €1M revenue',
        desc: 'A plan tailored to your operational and multi-entity needs.',
        prefix: null,
        price: 'Custom',
        unit: null,
        cta: 'Talk to us',
        href: '/how-it-works/'
      }
    ],
    featEyebrow: 'What Nerva does',
    featTitleLead: 'Administration, finance, and accounting in ',
    featTitleHighlight: 'one place',
    featSub: 'Keep everything integrated in Nerva and choose the modules that fit your workflow.',
    features: [
      { code: '01 — Reconciliation', title: 'AI Reconciliation', desc: 'Automatically matches invoices with bank transactions without manual effort.' },
      { code: '02 — Treasury', title: 'Cash flow & forecasts', desc: 'Real-time balances, transactions, and cash forecasts across every account.' },
      { code: '03 — Categories', title: 'Automatic categorization', desc: 'Classifies every movement automatically using rules you set once.' },
      { code: '04 — Invoicing', title: 'Electronic invoicing', desc: 'Issue and send invoices directly from the platform.' },
      { code: '05 — Deadlines & Tax', title: 'Schedules & tax payments', desc: 'Keep payment dates, tax filings, and outgoing transfers under control.' },
      { code: '06 — Banking', title: 'Accounts & corporate cards', desc: 'Manage accounts, cards, and team expenses alongside core administration.' }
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
    addedLabel: 'Added ✓',
    accEyebrow: 'For accounting firms',
    accTitle: 'Are you an accountant?',
    accDesc: 'Need more details? Request information on plans and pricing for our AI accounting workspace for firms.',
    accCta: 'Learn more',
    faqEyebrow: 'Frequently asked questions',
    faqTitle: 'Pricing questions',
    faqs: [
      {
        open: true,
        q: 'How are plans structured?',
        a: 'Plans scale by company size and revenue tier. Core capabilities remain consistent while capacity (users, transactions, entities) and support level adapt to your setup.'
      },
      {
        open: false,
        q: 'What changes from one plan to another?',
        a: 'Capacity and support level—such as team seats, monthly movements, entities, and dedicated guidance—while keeping your core financial workspace connected.'
      },
      {
        open: false,
        q: 'How does the free trial work?',
        a: 'Start without entering a card, connect your accounts, explore your data, and review the right tier with your team.'
      },
      {
        open: false,
        q: 'Can I upgrade as my company grows?',
        a: 'Yes. You can move to a higher tier whenever your volume or team expands, with adjustments applied cleanly to your billing cycle.'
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
    sub: 'Soluções para empresas e gabinetes de todas as dimensões e setores. Pagamento ajustado à dimensão da empresa, sem custos ocultos.',
    trust: ['Excelente Trustpilot', '+5.000 empresas clientes', '100% Europeia'],
    billingNote: 'Preços válidos para subscrições anuais, faturadas anualmente.',
    plans: [
      {
        title: 'Empresas recém-constituídas',
        desc: 'Para equipas que querem gerir fluxos de caixa de forma simples e eficiente.',
        prefix: 'A partir de',
        price: '€69',
        unit: '/mês',
        cta: 'Começar agora',
        href: '/how-it-works/'
      },
      {
        title: 'PME até 1M€ de faturação',
        desc: 'Para negócios com maior volume de movimentos e várias contas a acompanhar.',
        prefix: 'A partir de',
        price: '€129',
        unit: '/mês',
        cta: 'Começar agora',
        href: '/how-it-works/'
      },
      {
        title: 'PME acima de 1M€ de faturação',
        desc: 'Um plano adaptado às suas necessidades operacionais e multi-entidade.',
        prefix: null,
        price: 'À medida',
        unit: null,
        cta: 'Falar connosco',
        href: '/how-it-works/'
      }
    ],
    featEyebrow: 'O que a Nerva faz',
    featTitleLead: 'Administração, finanças e contabilidade num ',
    featTitleHighlight: 'único lugar',
    featSub: 'Tenha tudo integrado na Nerva e escolha os módulos certos para a sua operação.',
    features: [
      { code: '01 — Reconciliação', title: 'Reconciliação com IA', desc: 'Associa automaticamente faturas e movimentos bancários sem trabalho manual.' },
      { code: '02 — Tesouraria', title: 'Cash flow e previsões', desc: 'Saldos, movimentos e previsões de caixa em tempo real em todas as contas.' },
      { code: '03 — Categorias', title: 'Categorização automática', desc: 'Classifica cada movimento automaticamente com regras configuradas uma só vez.' },
      { code: '04 — Faturação', title: 'Faturação eletrónica', desc: 'Emita e envie faturas diretamente a partir da plataforma.' },
      { code: '05 — Prazos e impostos', title: 'Agenda e pagamentos fiscais', desc: 'Mantenha prazos, obrigações e pagamentos sob controlo sem falhas.' },
      { code: '06 — Banking', title: 'Contas e cartões empresariais', desc: 'Gerencie contas, cartões e despesas da equipa junto à administração.' }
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
    addedLabel: 'Adicionado ✓',
    accEyebrow: 'Para gabinetes',
    accTitle: 'É contabilista?',
    accDesc: 'Precisa de mais detalhes? Peça informações sobre planos e preços da nossa solução de IA para contabilistas.',
    accCta: 'Saber mais',
    faqEyebrow: 'Perguntas frequentes',
    faqTitle: 'Perguntas sobre preços',
    faqs: [
      {
        open: true,
        q: 'Como são divididos os planos?',
        a: 'Os planos ajustam-se à dimensão da empresa e ao volume de faturação. As capacidades base mantêm-se consistentes, variando limites operacionais e nível de acompanhamento.'
      },
      {
        open: false,
        q: 'O que muda de um plano para outro?',
        a: 'A capacidade (utilizadores, movimentos, entidades) e o nível de suporte dedicado conforme a complexidade da sua estrutura.'
      },
      {
        open: false,
        q: 'Como funciona o teste gratuito?',
        a: 'Experimenta sem introduzir cartão, liga as contas e avalia a plataforma antes de escolher o plano mais adequado.'
      },
      {
        open: false,
        q: 'Posso mudar de plano se a empresa crescer?',
        a: 'Sim. Pode atualizar o plano sempre que a empresa crescer ou precisar de maior capacidade.'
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
  const [selectedAddons, setSelectedAddons] = useState({});

  function toggleAddon(id) {
    setSelectedAddons((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <main className="prc-page">
      <section className="prc-top">
        <div className="prc-top-inner">
          <span className="prc-pill">{d.pill}</span>
          <h1>
            {d.titleLead}
            <span>{d.titleHighlight}</span>
          </h1>
          <p className="prc-sub">{d.sub}</p>
          <div className="prc-trust">
            {d.trust.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <div className="prc-plans">
            {d.plans.map((p, idx) => (
              <article className={`prc-plan ${idx === 1 ? 'is-featured' : ''}`} key={p.title}>
                <h2>{p.title}</h2>
                <p className="prc-plan-desc">{p.desc}</p>
                {p.prefix && <span className="prc-prefix">{p.prefix}</span>}
                <div className="prc-price">
                  <strong>{p.price}</strong>
                  {p.unit && <span>{p.unit}</span>}
                </div>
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
        <p className="prc-eyebrow">{d.featEyebrow}</p>
        <h2>
          {d.featTitleLead}
          <span>{d.featTitleHighlight}</span>
        </h2>
        <p className="prc-sec-sub">{d.featSub}</p>

        <div className="prc-feat-grid">
          {d.features.map((f) => (
            <article className="prc-feat-card" key={f.code}>
              <span className="prc-feat-code">{f.code}</span>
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
        <p className="prc-eyebrow">{d.addonEyebrow}</p>
        <h2>
          {d.addonTitleLead}
          <span>{d.addonTitleHighlight}</span>
        </h2>
        <p className="prc-sec-sub">{d.addonSub}</p>

        <div className="prc-addon-grid">
          {d.addons.map((a) => {
            const added = Boolean(selectedAddons[a.id]);
            return (
              <article className="prc-addon-card" key={a.id}>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
                <Slot file={a.file} />
                <div className="prc-addon-footer">
                  <button
                    type="button"
                    className={`prc-add-btn ${added ? 'is-added' : ''}`}
                    onClick={() => toggleAddon(a.id)}
                  >
                    {added ? d.addedLabel : d.addLabel}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="prc-accountant-banner">
        <div className="prc-banner-copy">
          <p className="prc-eyebrow prc-eyebrow-light">{d.accEyebrow}</p>
          <h2>{d.accTitle}</h2>
          <p>{d.accDesc}</p>
          <Link className="button prc-banner-btn" href="/accountants/">
            {d.accCta}
          </Link>
        </div>
        <Slot file="prezzi-03-commercialista.png" />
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
        <div className="prc-trust">
          {d.trust.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <Link className="button dark" href="/how-it-works/">
          {d.finalCta}
        </Link>
      </section>
    </main>
  );
}
