'use client';

import Link from 'next/link';
import { useSite } from './SiteProvider';

function Slot({ file, className = "" }) {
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
    heroPill: "Software tesoreria aziendale",
    heroLead: "Fai tutti i pagamenti aziendali ",
    heroHighlight: "in un unico posto",
    heroDesc:
      "Saldi, movimenti e previsioni di cassa sempre aggiornati grazie all'AI. Collega i tuoi conti bancari e controlla la cassa della tua impresa da un'unica vista.",
    ctaPrimary: "Prova ora",
    howItWorks: "Come funziona",
    whyPill: "Perché Nerva",
    whyLead: "Perché scegliere Nerva per la ",
    whyHighlight: "tesoreria aziendale",
    whyCards: [
      {
        icon: "treasury-why-1.svg",
        title: "Tutto in un unico posto",
        desc: "Saldi, movimenti, scadenzario e previsioni in un'unica vista, su web e app mobile.",
      },
      {
        icon: "treasury-why-2.svg",
        title: "Supporto e assistenza a 360°",
        desc: "Assistenza diretta con persone vere, no ticket: ti aiutiamo dall'attivazione all'uso quotidiano.",
      },
      {
        icon: "treasury-why-3.svg",
        title: "Semplice e veloce da usare",
        desc: "Nessuna configurazione manuale: colleghi i conti e la piattaforma fa il resto.",
      },
      {
        icon: "treasury-why-4.svg",
        title: "Dati sempre aggiornati",
        desc: "Aggregazione automatica su tutti i conti: la cassa che vedi è sempre quella vera.",
      },
    ],
    platformPill: "La piattaforma",
    platformLead: "Tieni sotto controllo entrate, uscite e ",
    platformHighlight: "flussi di cassa",
    platformSuffix: "",
    steps: [
      {
        num: "01",
        eyebrow: "Connessioni",
        title: "Collega conti e cassetto fiscale",
        desc: "Collega in pochi click i tuoi conti bancari e il cassetto fiscale dell'Agenzia delle Entrate per vedere movimenti e fatture in tempo reale in piattaforma. Connessione PSD2 sicura, nessun CSV.",
        file: "tesoreria-02-conti.png",
        flip: false,
      },
      {
        num: "02",
        eyebrow: "Scadenziario",
        title: "Controlla le scadenze",
        desc: "Tieni sotto controllo le scadenze grazie al nostro scadenzario sempre aggiornato. F24, bonifici fornitori, stipendi e contributi: sai cosa esce e quando, prima che diventi un problema.",
        file: "tesoreria-03-scadenzario.png",
        flip: true,
      },
      {
        num: "03",
        eyebrow: "Categorie",
        title: "Categorizza le entrate e le uscite",
        desc: "Crea regole per gestire al meglio i tuoi flussi di cassa. Nerva etichetta i movimenti in autonomia e impara dalle tue scelte, così ogni mese la categorizzazione è più precisa.",
        file: "tesoreria-04-categorie.png",
        flip: false,
      },
      {
        num: "04",
        eyebrow: "Previsionale",
        title: "Visualizza il tuo saldo aggiornato",
        desc: "Guarda come cambia la situazione dei tuoi flussi di cassa nel tempo, in base alle entrate e alle uscite ricorrenti e a quelle già pianificate. Il futuro della tua cassa, a colpo d'occhio.",
        file: "tesoreria-05-previsionale.png",
        flip: true,
      },
    ],
    collabPill: "Collaborazione",
    collabTitle: "Migliora la collaborazione finanziaria",
    collabDesc: "Invita il tuo team e condividi tutto con il tuo commercialista, con i permessi che scegli tu.",
    collabCards: [
      {
        title: "Team",
        desc: "Invita i membri del tuo team e scegli i permessi di ognuno: completo, solo movimenti o sola lettura.",
        file: "tesoreria-collab-team.png",
      },
      {
        title: "Prima nota",
        desc: "Condividi la prima nota in modo sicuro, senza scambi di email o fogli di lavoro da aggiornare.",
        file: "tesoreria-collab-primanota.png",
      },
      {
        title: "Commercialista",
        desc: "Il commercialista trova tutto già pronto e in ordine, senza richieste di aggiustamenti last minute.",
        file: "tesoreria-collab-commercialista.png",
      },
    ],
    audiencePill: "A chi ci rivolgiamo",
    audienceTitle: "Una tesoreria per ogni realtà",
    audienceCards: [
      {
        icon: "treasury-target-1.svg",
        title: "Microimprese",
        desc: "Tieni la cassa sotto controllo senza un ufficio amministrazione dedicato.",
        href: "/how-it-works/",
      },
      {
        icon: "treasury-target-2.svg",
        title: "PMI",
        desc: "Previsioni di cassa e scadenzario per gestire crescita e fornitori con serenità.",
        href: "/how-it-works/",
      },
      {
        icon: "treasury-target-3.svg",
        title: "Commercialisti",
        desc: "Movimenti già categorizzati e prima nota pronta per i tuoi clienti.",
        href: "/accountants/",
      },
    ],
    faqEyebrow: "Domande frequenti",
    faqTitle: "Hai delle domande?",
    faqs: [
      {
        open: true,
        q: "Come collego i miei conti bancari alla tesoreria?",
        a: "Colleghi i tuoi conti in pochi click tramite connessione PSD2, la direttiva europea che regola l'accesso sicuro ai dati bancari. Nerva si integra con tutte le banche italiane e importa in automatico saldi e movimenti: niente CSV, nessuna configurazione manuale. Puoi collegare più conti e vederli aggregati in un'unica vista.",
      },
      {
        open: false,
        q: "I saldi e i movimenti sono aggiornati in tempo reale?",
        a: "Sì. Una volta collegati i conti, saldi e movimenti si aggiornano automaticamente, così hai sempre la fotografia reale della tua cassa. Vedi entrate, uscite e cashflow netto consolidati su tutti i conti, senza dover aprire l'home banking di ogni banca.",
      },
      {
        open: false,
        q: "Come funzionano le previsioni di cassa?",
        a: "Nerva calcola l'andamento futuro del tuo saldo in base a entrate e uscite ricorrenti e a quelle già pianificate (F24, stipendi, bonifici a fornitori). Vedi a colpo d'occhio come cambierà la cassa nelle prossime settimane, così puoi anticipare i momenti di tensione e decidere per tempo.",
      },
      {
        open: false,
        q: "Posso tenere sotto controllo le scadenze?",
        a: "Sì. Lo scadenzario raccoglie F24, bonifici fornitori, stipendi e contributi in un'unica lista sempre aggiornata: sai cosa esce e quando, prima che diventi un problema. Ogni scadenza è collegata al suo impatto sul flusso di cassa previsto.",
      },
      {
        open: false,
        q: "Posso dare accesso alla tesoreria al mio team e al commercialista?",
        a: "Sì. Scegli tu a chi dare accesso e con quali permessi (completo, solo movimenti, sola lettura). Il commercialista trova tutto già pronto e puoi condividere la prima nota in modo sicuro, senza scambi di email o fogli di lavoro da aggiornare.",
      },
    ],
    ctaLead: "Libera tempo per la tua impresa ",
    ctaHighlight: "grazie all'AI",
    ctaDesc: "Richiedi una prova gratuita senza impegno.",
  },
  en: {
    heroPill: "Business treasury software",
    heroLead: "Manage money in and out ",
    heroHighlight: "in one place",
    heroDesc:
      "Balances, transactions, and cash-flow forecasts always up to date with AI. Connect your bank accounts and monitor your company's cash from a single view.",
    ctaPrimary: "Get started",
    howItWorks: "How it works",
    whyPill: "Why Nerva",
    whyLead: "Why choose Nerva for ",
    whyHighlight: "business treasury",
    whyCards: [
      {
        icon: "treasury-why-1.svg",
        title: "Everything in one place",
        desc: "Balances, transactions, payment schedules, and forecasts in a single view, on web and mobile app.",
      },
      {
        icon: "treasury-why-2.svg",
        title: "360° support and care",
        desc: "Direct assistance with real people, no tickets: we help you from onboarding to everyday use.",
      },
      {
        icon: "treasury-why-3.svg",
        title: "Simple and fast to use",
        desc: "No manual configuration: connect your accounts and the platform takes care of the rest.",
      },
      {
        icon: "treasury-why-4.svg",
        title: "Always up-to-date data",
        desc: "Automatic aggregation across all accounts: the cash position you see is always real.",
      },
    ],
    platformPill: "The platform",
    platformLead: "Keep income, expenses, and ",
    platformHighlight: "cash flows",
    platformSuffix: " under control",
    steps: [
      {
        num: "01",
        eyebrow: "Connections",
        title: "Connect bank accounts and tax records",
        desc: "Connect your bank accounts and tax portal in a few clicks to view transactions and invoices in real time inside the platform. Secure PSD2 connection, no CSVs.",
        file: "tesoreria-02-conti.png",
        flip: false,
      },
      {
        num: "02",
        eyebrow: "Payment schedule",
        title: "Stay on top of upcoming deadlines",
        desc: "Keep deadlines under control with our always up-to-date payment schedule. Tax filings, supplier transfers, payroll, and contributions: know what goes out and when, before it becomes an issue.",
        file: "tesoreria-03-scadenzario.png",
        flip: true,
      },
      {
        num: "03",
        eyebrow: "Categories",
        title: "Categorize income and expenses",
        desc: "Create rules to manage your cash flows at their best. Nerva tags transactions automatically and learns from your choices, making categorization more accurate every month.",
        file: "tesoreria-04-categorie.png",
        flip: false,
      },
      {
        num: "04",
        eyebrow: "Forecast",
        title: "View your updated balance",
        desc: "See how your cash-flow position changes over time based on recurring and planned income and expenses. Your company's future cash position, at a glance.",
        file: "tesoreria-05-previsionale.png",
        flip: true,
      },
    ],
    collabPill: "Collaboration",
    collabTitle: "Improve financial collaboration",
    collabDesc: "Invite your team and share everything with your accountant, with the permissions you choose.",
    collabCards: [
      {
        title: "Team",
        desc: "Invite your team members and choose each person's permissions: full access, transactions only, or read-only.",
        file: "tesoreria-collab-team.png",
      },
      {
        title: "Cash book",
        desc: "Share your cash book securely, without email back-and-forth or spreadsheets to update.",
        file: "tesoreria-collab-primanota.png",
      },
      {
        title: "Accountant",
        desc: "Your accountant finds everything already organized and ready, with no last-minute adjustment requests.",
        file: "tesoreria-collab-commercialista.png",
      },
    ],
    audiencePill: "Who we serve",
    audienceTitle: "Treasury built for every business",
    audienceCards: [
      {
        icon: "treasury-target-1.svg",
        title: "Micro-enterprises",
        desc: "Keep cash under control without a dedicated finance team.",
        href: "/how-it-works/",
      },
      {
        icon: "treasury-target-2.svg",
        title: "SMEs",
        desc: "Cash-flow forecasts and payment schedules to manage growth and suppliers with peace of mind.",
        href: "/how-it-works/",
      },
      {
        icon: "treasury-target-3.svg",
        title: "Accountants",
        desc: "Pre-categorized transactions and a ready-to-use cash book for your clients.",
        href: "/accountants/",
      },
    ],
    faqEyebrow: "Frequently asked questions",
    faqTitle: "Have questions?",
    faqs: [
      {
        open: true,
        q: "How do I connect my bank accounts to treasury?",
        a: "Connect your accounts in a few clicks via PSD2, the European directive regulating secure access to banking data. Nerva integrates with banks and automatically imports balances and transactions: no CSVs, no manual setup. You can connect multiple accounts and view them aggregated in one place.",
      },
      {
        open: false,
        q: "Are balances and transactions updated in real time?",
        a: "Yes. Once your accounts are connected, balances and transactions update automatically so you always have a real snapshot of your cash. View consolidated inflows, outflows, and net cash flow across all accounts without logging into every banking portal.",
      },
      {
        open: false,
        q: "How do cash-flow forecasts work?",
        a: "Nerva projects your future balance based on recurring and already planned inflows and outflows (taxes, payroll, supplier transfers). See at a glance how your cash will evolve over the coming weeks so you can anticipate tight spots and decide early.",
      },
      {
        open: false,
        q: "Can I keep deadlines under control?",
        a: "Yes. The payment schedule brings taxes, supplier transfers, payroll, and contributions together in one always up-to-date list: you know what goes out and when, before it becomes a problem. Every deadline is linked to its impact on projected cash flow.",
      },
      {
        open: false,
        q: "Can I give treasury access to my team and accountant?",
        a: "Yes. You choose who gets access and with what permissions (full access, transactions only, read-only). Your accountant finds everything ready and you can share the cash book securely without emails or spreadsheets to update.",
      },
    ],
    ctaLead: "Free up time for your business ",
    ctaHighlight: "with AI",
    ctaDesc: "Request a free trial with no commitment.",
  },
  pt: {
    heroPill: "Software de tesouraria empresarial",
    heroLead: "Faça a gestão de entradas e saídas ",
    heroHighlight: "num único lugar",
    heroDesc:
      "Saldos, movimentos e previsões de tesouraria sempre atualizados com IA. Ligue as suas contas bancárias e controle a liquidez da sua empresa numa única vista.",
    ctaPrimary: "Começar agora",
    howItWorks: "Como funciona",
    whyPill: "Porquê a Nerva",
    whyLead: "Porquê escolher a Nerva para a ",
    whyHighlight: "tesouraria empresarial",
    whyCards: [
      {
        icon: "treasury-why-1.svg",
        title: "Tudo num único lugar",
        desc: "Saldos, movimentos, agenda de vencimentos e previsões numa única vista, na web e na app móvel.",
      },
      {
        icon: "treasury-why-2.svg",
        title: "Apoio e assistência 360°",
        desc: "Assistência direta com pessoas reais, sem tickets: ajudamos desde a ativação até ao uso diário.",
      },
      {
        icon: "treasury-why-3.svg",
        title: "Simples e rápido de usar",
        desc: "Sem configuração manual: liga as contas e a plataforma trata do resto.",
      },
      {
        icon: "treasury-why-4.svg",
        title: "Dados sempre atualizados",
        desc: "Agregação automática em todas as contas: o saldo que vê é sempre o real.",
      },
    ],
    platformPill: "A plataforma",
    platformLead: "Mantenha entradas, saídas e ",
    platformHighlight: "fluxos de caixa",
    platformSuffix: " sob controlo",
    steps: [
      {
        num: "01",
        eyebrow: "Ligações",
        title: "Ligue contas e dados fiscais",
        desc: "Ligue em poucos cliques as suas contas bancárias e o portal fiscal para ver movimentos e faturas em tempo real na plataforma. Ligação PSD2 segura, sem CSVs.",
        file: "tesoreria-02-conti.png",
        flip: false,
      },
      {
        num: "02",
        eyebrow: "Vencimentos",
        title: "Controle os prazos e vencimentos",
        desc: "Mantenha os vencimentos sob controlo com a nossa agenda sempre atualizada. Impostos, transferências a fornecedores, salários e contribuições: sabe o que sai e quando, antes de se tornar um problema.",
        file: "tesoreria-03-scadenzario.png",
        flip: true,
      },
      {
        num: "03",
        eyebrow: "Categorias",
        title: "Categorize entradas e saídas",
        desc: "Crie regras para gerir melhor os seus fluxos de caixa. A Nerva etiqueta os movimentos de forma autónoma e aprende com as suas escolhas, tornando a categorização mais precisa a cada mês.",
        file: "tesoreria-04-categorie.png",
        flip: false,
      },
      {
        num: "04",
        eyebrow: "Previsão",
        title: "Visualize o seu saldo atualizado",
        desc: "Veja como evolui a situação dos seus fluxos de caixa ao longo do tempo, com base em entradas e saídas recorrentes e já planeadas. O futuro da sua tesouraria, num relance.",
        file: "tesoreria-05-previsionale.png",
        flip: true,
      },
    ],
    collabPill: "Colaboração",
    collabTitle: "Melhore a colaboração financeira",
    collabDesc: "Convide a sua equipa e partilhe tudo com o seu contabilista, com as permissões que escolher.",
    collabCards: [
      {
        title: "Equipa",
        desc: "Convide os membros da sua equipa e escolha as permissões de cada um: acesso completo, apenas movimentos ou só leitura.",
        file: "tesoreria-collab-team.png",
      },
      {
        title: "Diário de caixa",
        desc: "Partilhe o diário de caixa em segurança, sem trocas de e-mails nem folhas de cálculo por atualizar.",
        file: "tesoreria-collab-primanota.png",
      },
      {
        title: "Contabilista",
        desc: "O contabilista encontra tudo já pronto e organizado, sem pedidos de ajustes de última hora.",
        file: "tesoreria-collab-commercialista.png",
      },
    ],
    audiencePill: "A quem nos dirigimos",
    audienceTitle: "Uma tesouraria para cada realidade",
    audienceCards: [
      {
        icon: "treasury-target-1.svg",
        title: "Microempresas",
        desc: "Mantenha a tesouraria sob controlo sem um departamento administrativo dedicado.",
        href: "/how-it-works/",
      },
      {
        icon: "treasury-target-2.svg",
        title: "PME",
        desc: "Previsões de tesouraria e agenda de vencimentos para gerir o crescimento e fornecedores com tranquilidade.",
        href: "/how-it-works/",
      },
      {
        icon: "treasury-target-3.svg",
        title: "Contabilistas",
        desc: "Movimentos já categorizados e diário de caixa pronto para os seus clientes.",
        href: "/accountants/",
      },
    ],
    faqEyebrow: "Perguntas frequentes",
    faqTitle: "Tem dúvidas?",
    faqs: [
      {
        open: true,
        q: "Como ligo as minhas contas bancárias à tesouraria?",
        a: "Liga as suas contas em poucos cliques através de ligação PSD2, a diretiva europeia que regula o acesso seguro aos dados bancários. A Nerva integra-se com os bancos e importa automaticamente saldos e movimentos: sem CSVs nem configuração manual. Pode ligar várias contas e vê-las agregadas num único lugar.",
      },
      {
        open: false,
        q: "Os saldos e movimentos são atualizados em tempo real?",
        a: "Sim. Assim que liga as contas, saldos e movimentos atualizam-se automaticamente, para ter sempre a fotografia real da sua tesouraria. Vê entradas, saídas e fluxo de caixa líquido consolidados em todas as contas, sem abrir o home banking de cada banco.",
      },
      {
        open: false,
        q: "Como funcionam as previsões de tesouraria?",
        a: "A Nerva calcula a evolução futura do seu saldo com base em entradas e saídas recorrentes e já planeadas (impostos, salários, transferências a fornecedores). Vê num relance como vai mudar a tesouraria nas próximas semanas, para antecipar tensões de liquidez e decidir a tempo.",
      },
      {
        open: false,
        q: "Posso manter os prazos e vencimentos sob controlo?",
        a: "Sim. A agenda de vencimentos reúne impostos, pagamentos a fornecedores, salários e contribuições numa única lista sempre atualizada: sabe o que sai e quando, antes de se tornar um problema. Cada vencimento está ligado ao seu impacto no fluxo de caixa previsto.",
      },
      {
        open: false,
        q: "Posso dar acesso à tesouraria à minha equipa e ao contabilista?",
        a: "Sim. Escolhe quem tem acesso e com que permissões (completo, apenas movimentos, só leitura). O contabilista encontra tudo já pronto e pode partilhar o diário de caixa em segurança, sem trocas de e-mails nem folhas de cálculo por atualizar.",
      },
    ],
    ctaLead: "Liberte tempo para a sua empresa ",
    ctaHighlight: "com IA",
    ctaDesc: "Peça uma demonstração gratuita sem compromisso.",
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



export default function TreasuryPage() {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.it;

  return (
    <main className="t-page" data-treasury-lang={lang}>
      <section className="t-hero">
        <div className="t-hero-copy">
          <div className="t-why-pill t-pill-with-icon">
            <span className="pill-icon-slot">public/assets/icons/hero-treasury.svg</span>
            <span>{d.heroPill}</span>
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
        <Slot file="tesoreria-01-hero.png" />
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

      <div className="t-platform-band">
        <div className="t-platform-head">
          <div className="t-why-pill">{d.platformPill}</div>
          <h2>
            {d.platformLead}
            <span className="txt-cobalt">{d.platformHighlight}</span>
            {d.platformSuffix}
          </h2>
        </div>

        {d.steps.map((step) => (
          <section
            className={`t-section${step.flip ? " t-flip" : ""}`}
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

      <section className="t-section t-collab">
        <div className="t-copy t-center">
          <div className="t-why-pill">{d.collabPill}</div>
          <h2>{d.collabTitle}</h2>
          <p>{d.collabDesc}</p>
        </div>
        <div className="t-cards t-cards-3">
          {d.collabCards.map((card) => (
            <div className="t-card t-collab-card" key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <Slot file={card.file} className="t-card-img-slot" />
            </div>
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

      <section className="t-faq" id="come-funziona">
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
