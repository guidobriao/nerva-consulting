'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Logo } from './Header';
import { useSite } from './SiteProvider';

const BASE_COMPANY_INFO = {
  en: {
    companyDescription:
      'Nerva is an Italian fintech & AI platform helping SMEs and accounting firms automate invoicing, payments, treasury and accounting in a single workspace.',
    niceToHave: [
      'Knowledge of SQL and/or Python',
      'Experience with project management tools (Jira, Notion, Asana or similar)',
      'Experience in startups, software houses or consulting firms',
      'Familiarity with generative AI tools and automations',
      'Interest in Data & AI applied to business'
    ],
    whatWeOffer: [
      'Opportunity to work on real AI projects with real clients',
      'Dynamic, high-responsibility environment',
      'Direct collaboration with management and the technical team',
      'Strong autonomy and professional growth opportunities',
      'Hybrid / remote work'
    ]
  },
  it: {
    companyDescription:
      'Nerva è una piattaforma fintech e AI italiana che aiuta PMI e studi commercialisti ad automatizzare fatturazione, pagamenti, tesoreria e contabilità in un unico spazio di lavoro.',
    niceToHave: [
      'Conoscenza di SQL e/o Python',
      'Esperienza con strumenti di project management (Jira, Notion, Asana o simili)',
      'Esperienza in startup, software house o società di consulenza',
      'Familiarità con strumenti di AI generativa e automazioni',
      'Interesse per Data & AI applicati al business'
    ],
    whatWeOffer: [
      'Opportunità di lavorare su progetti AI reali con clienti reali',
      'Ambiente dinamico e ad alta responsabilità',
      'Collaborazione diretta con management e team tecnico',
      'Forte autonomia e concrete opportunità di crescita professionale',
      'Modalità ibrida / da remoto'
    ]
  },
  pt: {
    companyDescription:
      'A Nerva é uma plataforma italiana de fintech e IA que ajuda PME e gabinetes de contabilidade a automatizar faturação, pagamentos, tesouraria e contabilidade num único espaço de trabalho.',
    niceToHave: [
      'Conhecimentos de SQL e/ou Python',
      'Experiência com ferramentas de gestão de projetos (Jira, Notion, Asana ou semelhantes)',
      'Experiência em startups, software houses ou consultoras',
      'Familiaridade com ferramentas de IA generativa e automações',
      'Interesse por Data & IA aplicados aos negócios'
    ],
    whatWeOffer: [
      'Oportunidade de trabalhar em projetos reais de IA com clientes reais',
      'Ambiente dinâmico e de elevada responsabilidade',
      'Colaboração direta com a gestão e a equipa técnica',
      'Forte autonomia e oportunidades de crescimento profissional',
      'Trabalho híbrido / remoto'
    ]
  }
};

const ROLES_DATA = {
  en: [
    {
      id: "business-developer",
      title: "Business Developer",
      badges: ["Hybrid / remote"],
      compensation: "Uncapped performance bonus",
      whoWeAreLookingFor:
        "We are looking for a commercially driven Business Developer with strong hunting and relationship-building skills, able to open new B2B opportunities, activate strategic partnerships and turn qualified leads into closed deals with high ownership and a pragmatic, results-oriented mindset.",
      requirements: [
        "Bachelor's degree in Business, Economics, Engineering, Communication or related fields",
        "1–3 years of experience in B2B sales, business development, outbound prospecting, partnerships or consulting",
        "Proven ability to run discovery calls, tailor value propositions and close deals with decision-makers",
        "Strong negotiation, prospecting and relationship-building skills with a results-oriented mindset",
        "Clear written and verbal communication skills and good command of English",
        "Genuine interest in AI, fintech, software, B2B growth and commercial expansion",
        "Good proficiency in CRM tools, spreadsheets and outbound/commercial workflows",
        "High autonomy, resilience, team spirit and strong drive to beat targets"
      ],
      responsibilities: [
        "Identifying, mapping and qualifying new B2B prospects, commercial partners and participation opportunities",
        "Running outreach, discovery calls, tailored pitches and negotiations through to contract confirmation and closing",
        "Collaborating with commercial, product and marketing teams on positioning, messaging and lead handoff",
        "Tracking pipeline metrics, conversion rates and forecasts accurately in CRM and spreadsheets",
        "Building lasting relationships with strategic clients, referral partners and commercial accounts"
      ],
      niceToHave: [
        "Experience in B2B SaaS, fintech or selling to SMEs, accounting firms or decision-makers like founders and CFOs",
        "Experience building or scaling outbound channels, referral networks or B2B partnerships",
        "Familiarity with commercial prospecting, outreach sequences and sales enablement tools",
        "Experience working in fast-growing startups, scale-ups or commercial consulting environments",
        "Strong analytical habit in reading pipeline numbers and turning insights into commercial actions"
      ],
      whatWeOffer: [
        "Uncapped performance bonus: 10% commission on the value of participation contracts attributable to your activity and actually collected, net of VAT, refunds, and cancellations",
        "Opportunity to work on a high-impact fintech & AI product with real clients and partners",
        "Dynamic, high-responsibility environment with fast growth and clear targets",
        "Direct collaboration with management, sales and the product team",
        "Hybrid / remote work"
      ]
    },
    {
      id: "software-engineer-intern",
      title: "Software Engineer Intern",
      badges: ["Hybrid / remote"],
      compensation: "Curricular or extracurricular internship",
      whoWeAreLookingFor:
        "We are looking for a curious, hands-on Software Engineer Intern eager to build end-to-end product features and AI workflows on core financial data alongside engineering, data, product and design teammates.",
      requirements: [
        "Bachelor's or Master's degree (or final year) in Computer Science, Data Science, Engineering, Mathematics or related STEM fields",
        "Solid foundations in algorithms, linear algebra/statistics, software design and modern Git workflows",
        "Hands-on experience with Python and/or TypeScript, APIs, databases and automated unit testing",
        "Interest in applied AI systems, evals, data pipelines and clean, maintainable production code",
        "High ownership, pragmatism, attention to detail and fluency in Italian and English"
      ],
      responsibilities: [
        "Designing, building and iterating on full-stack product features and AI-powered workflows from idea to release",
        "Developing data pipelines, retrieval/automation components and structured evaluation datasets (evals)",
        "Writing clean, well-tested code, participating in code reviews and keeping latency and reliability high",
        "Collaborating daily with data, engineering, product and design to simplify complex financial workflows",
        "Measuring real user impact and continuously improving quality, speed and developer tooling"
      ]
    },
    {
      id: 'project-manager-intern',
      title: 'Project Manager Intern',
      badges: ['Hybrid / remote'],
      compensation: 'Curricular or extracurricular internship',
      whoWeAreLookingFor:
        'We are looking for a structured, detail-oriented Project Manager Intern able to support cross-functional delivery across product, engineering, operations and client onboarding in a fast-moving environment.',
      requirements: [
        "Bachelor's or Master's degree (or final year) in Engineering, Management, Economics or related fields",
        'Strong organizational skills, attention to detail and structured problem-solving',
        'Clear written and verbal communication skills',
        'Good command of English',
        'Interest in AI products, software delivery and operational workflows',
        'Good proficiency in Excel / Google Sheets and task/project tracking tools',
        'Proactive attitude and ability to coordinate across multiple stakeholders'
      ],
      responsibilities: [
        'Supporting project planning, milestone tracking, dependencies and status reporting',
        'Formalizing functional notes, meeting takeaways, action items and operational documentation',
        'Coordinating day-to-day alignment between product, engineering, commercial and client teams',
        'Helping monitor delivery timelines, risks and blockers and proposing practical fixes',
        'Supporting data and workflow tracking in Google Sheets / Excel and project boards'
      ]
    },
    {
      id: 'business-communication-intern',
      title: 'Business & Communication Intern',
      badges: ['Hybrid / remote'],
      compensation: 'Curricular or extracurricular internship',
      whoWeAreLookingFor:
        'We are looking for a creative and analytical Business & Communication Intern who bridges business value, brand storytelling and structured communication across campaigns, content, decks and client materials.',
      requirements: [
        "Bachelor's or Master's degree (or final year) in Communication, Marketing, Economics, Humanities or related fields",
        'Strong writing, editing and synthesis skills with high attention to clarity and tone',
        'Interest in fintech, AI, B2B growth and modern digital communication',
        'Good proficiency in Google Sheets / Excel, presentation tools and content workflows',
        'Good command of English',
        'Curiosity, adaptability and initiative in testing ideas and iterating quickly'
      ],
      responsibilities: [
        'Drafting and refining commercial copy, value propositions, decks, reports and campaign assets',
        'Supporting content planning, audience research and multi-channel communication initiatives',
        'Collaborating with commercial, product and leadership teams to turn complex workflows into clear stories',
        'Tracking content and campaign performance metrics and organizing editorial/commercial materials',
        'Assisting with partner outreach materials, event preparation and internal communications'
      ]
    }
  ],

  it: [
    {
      id: 'business-developer',
      title: 'Business Developer',
      badges: ['Ibrido / remoto'],
      compensation: 'Bonus di performance senza tetto',
      whoWeAreLookingFor:
        'Business Developer B2B per costruire pipeline e chiudere deal; 10% di provvigione sul valore dei contratti di partecipazione riconducibili alla tua attività e realmente incassati, al netto di IVA, rimborsi e cancellazioni.',
      requirements: [
        'Laurea in Economia, Management, Ingegneria, Comunicazione o ambiti affini',
        '1–3 anni di esperienza in Business Development, vendita B2B, Account Management o consulenza',
        'Ottime capacità di prospecting, negoziazione e relazione con i decisori',
        'Approccio consulenziale orientato al valore concreto e alla chiusura del deal',
        'Buona padronanza dell’inglese e fluente italiano',
        'Interesse per AI, fintech, software e trasformazione digitale',
        'Ottima padronanza di Excel / Google Sheets e strumenti CRM',
        'Forte ownership, accountability e orientamento ai risultati'
      ],
      responsibilities: [
        'Individuazione, qualificazione e apertura di nuove opportunità B2B su PMI e partner',
        'Gestione di call conoscitive, presentazioni e trattative commerciali fino alla chiusura',
        'Monitoraggio puntuale di pipeline, tassi di conversione e previsioni su CRM e fogli di calcolo',
        'Collaborazione con prodotto, marketing e management su posizionamento e feedback di mercato',
        'Sviluppo di relazioni durature con clienti strategici e partner commerciali'
      ]
    },
    {
      id: "software-engineer-intern",
      title: "Software Engineer Intern",
      badges: ["Hybrid / remote"],
      compensation: "Tirocinio curriculare o extracurriculare",
      whoWeAreLookingFor:
        "Cerchiamo un Software Engineer Intern curioso, pragmatico e con voglia di costruire funzionalità end-to-end e sistemi AI su dati finanziari critici, lavorando ogni giorno con engineering, data, product e design.",
      requirements: [
        "Laurea triennale, magistrale o ultimo anno in Computer Science, Data Science, Ingegneria, Matematica o discipline STEM affini",
        "Basi solide di programmazione, strutture dati, matematica/statistica e flussi di lavoro con Git",
        "Esperienza pratica con Python e/o TypeScript, API, database e scrittura di unit test",
        "Interesse per sistemi AI in produzione, evals, pipeline dati e codice pulito e manutenibile",
        "Alta ownership, attenzione ai dettagli, spirito costruttivo e ottima conoscenza di italiano e inglese"
      ],
      responsibilities: [
        "Progettare, sviluppare e iterare funzionalità end-to-end e prodotti AI dall'idea al rilascio",
        "Costruire pipeline dati, componenti di retrieval/automazione e dataset di test ed evals",
        "Scrivere codice pulito e testato, fare code review e curare qualità, costi e latenza",
        "Collaborare ogni giorno con data, engineering, product e design per semplificare problemi complessi",
        "Misurare l'impatto reale sugli utenti e migliorare continuamente affidabilità e prestazioni"
      ]
    },
    {
      id: 'project-manager-intern',
      title: 'Project Manager Intern',
      badges: ['Ibrido / remoto'],
      compensation: 'Tirocinio curriculare o extracurriculare',
      whoWeAreLookingFor:
        'Cerchiamo un Project Manager Intern ordinato, concreto e attento ai dettagli, capace di affiancare il coordinamento operativo tra prodotto, sviluppo, operations e onboarding in un contesto ad alta velocità.',
      requirements: [
        'Laurea triennale, magistrale o ultimo anno in Ingegneria Gestionale, Economia, Ingegneria o affini',
        'Spiccate doti organizzative, precisione e metodo di problem solving',
        'Chiarezza nella comunicazione scritta e verbale',
        'Buona padronanza dell’inglese',
        'Interesse per prodotti AI, sviluppo software e processi operativi',
        'Buona dimestichezza con Excel / Google Sheets e strumenti di project tracking',
        'Proattività e capacità di coordinare attività tra più interlocutori'
      ],
      responsibilities: [
        'Supporto alla pianificazione di progetti, avanzamento milestone, dipendenze e stato lavori',
        'Redazione di note operative, sintesi di riunioni, next step e documentazione di processo',
        'Coordinamento quotidiano tra team di prodotto, sviluppo, commerciale e clienti',
        'Monitoraggio di tempi, criticità e colli di bottiglia con proposte pratiche di sblocco',
        'Aggiornamento di report, tracciamenti su Google Sheets / Excel e board di progetto'
      ]
    },
    {
      id: 'business-communication-intern',
      title: 'Business & Communication Intern',
      badges: ['Ibrido / remoto'],
      compensation: 'Tirocinio curriculare o extracurriculare',
      whoWeAreLookingFor:
        'Cerchiamo un Business & Communication Intern con sensibilità commerciale e forte cura per la scrittura, capace di collegare valore di business, comunicazione e materiali per clienti e campagne.',
      requirements: [
        'Laurea triennale, magistrale o ultimo anno in Comunicazione, Marketing, Economia, Scienze Umane o affini',
        'Ottima capacidade di scrittura, sintesi e cura del tono di voce',
        'Interesse per fintech, AI, crescita B2B e comunicazione digitale',
        'Buona conoscenza di Google Sheets / Excel, strumenti di presentazione e flussi editoriali',
        'Buona padronanza dell’inglese',
        'Curiosità, spirito d’iniziativa e voglia di testare e migliorare velocemente'
      ],
      responsibilities: [
        'Redazione e revisione di copy commerciali, presentazioni, report e materiali di supporto alle vendite',
        'Supporto alla pianificazione editoriale, analisi target e attività di comunicação multicanale',
        'Collaborazione con commerciale, prodotto e management per rendere chiari processi e funzionalità',
        'Tracciamento dei principali riscontri su contenuti e campagne e riordino degli asset',
        'Supporto a materiali per partner, eventi e iniziative di comunicazione interna'
      ]
    }
  ],

  pt: [
    {
      id: 'business-developer',
      title: 'Business Developer',
      badges: ['Híbrido / remoto'],
      compensation: 'Bónus de desempenho sem limite',
      whoWeAreLookingFor:
        'Business Developer B2B para construir pipeline e fechar negócios; 10% de comissão sobre o valor dos contratos de participação atribuíveis à sua atividade e efetivamente cobrados, líquidos de IVA, reembolsos e cancelamentos.',
      requirements: [
        'Licenciatura em Gestão, Economia, Engenharia, Comunicação ou áreas afins',
        '1–3 anos de experiência em Business Development, vendas B2B, Account Management ou consultoria',
        'Fortes capacidades de prospeção, negociação e construção de relações com decisores',
        'Abordagem consultiva orientada ao valor real e ao fecho de negócios',
        'Bom domínio de inglês e fluente em italiano',
        'Interesse por IA, fintech, software e transformação digital',
        'Forte domínio de Excel / Google Sheets e ferramentas de CRM',
        'Elevada ownership, accountability e foco em resultados'
      ],
      responsibilities: [
        'Identificação, qualificação e abertura de novas oportunidades B2B junto de PME e parceiros',
        'Condução de chamadas de descoberta, apresentações e negociações comerciais até ao fecho',
        'Acompanhamento rigoroso de métricas de pipeline, conversão e previsões em CRM e folhas de cálculo',
        'Colaboração com produto, marketing e gestão no posicionamento e feedback do mercado',
        'Desenvolvimento de relações contínuas com contas estratégicas e parceiros comerciais'
      ]
    },
    {
      id: "software-engineer-intern",
      title: "Software Engineer Intern",
      badges: ["Hybrid / remote"],
      compensation: "Estágio curricular ou extracurricular",
      whoWeAreLookingFor:
        "Procuramos um Software Engineer Intern curioso, pragmático e com vontade de construir funcionalidades end-to-end e sistemas de IA sobre dados financeiros críticos, colaborando diariamente com engenharia, dados, produto e design.",
      requirements: [
        "Licenciatura, mestrado ou último ano em Ciência da Computação, Data Science, Engenharia, Matemática ou áreas STEM afins",
        "Bases sólidas de programação, estruturas de dados, matemática/estatística e fluxos com Git",
        "Experiência prática com Python e/ou TypeScript, APIs, bases de dados e testes unitários",
        "Interesse por sistemas de IA em produção, evals, pipelines de dados e código limpo e sustentável",
        "Elevada ownership, atenção ao detalhe, espírito construtivo e fluência em italiano e inglês"
      ],
      responsibilities: [
        "Desenhar, desenvolver e iterar funcionalidades end-to-end e produtos de IA desde a ideia até ao lançamento",
        "Construir pipelines de dados, componentes de retrieval/automação e conjuntos de avaliação (evals)",
        "Escrever código limpo e testado, participar em code reviews e monitorizar qualidade e latência",
        "Colaborar diariamente com dados, engenharia, produto e design para simplificar problemas complexos",
        "Medir o impacto real nos utilizadores e melhorar continuamente fiabilidade e desempenho"
      ]
    },
    {
      id: 'project-manager-intern',
      title: 'Project Manager Intern',
      badges: ['Híbrido / remoto'],
      compensation: 'Estágio curricular ou extracurricular',
      whoWeAreLookingFor:
        'Procuramos um Project Manager Intern organizado, prático e atento ao detalhe, capaz de apoiar a coordenação operacional entre produto, engenharia, operações e onboarding num ritmo dinâmico.',
      requirements: [
        'Licenciatura, mestrado ou último ano em Engenharia de Gestão, Economia, Engenharia ou áreas afins',
        'Elevada capacidade de organização, rigor e resolução estruturada de problemas',
        'Clareza na comunicação escrita e oral',
        'Bom domínio de inglês',
        'Interesse por produtos de IA, entrega de software e fluxos operacionais',
        'Bom domínio de Excel / Google Sheets e ferramentas de acompanhamento de projetos',
        'Proatividade e facilidade em coordenar equipas e prioridades'
      ],
      responsibilities: [
        'Apoio ao planeamento de projetos, acompanhamento de marcos, dependências e estado das entregas',
        'Formalização de notas operacionais, conclusões de reuniões, próximos passos e documentação',
        'Coordenação diária entre equipas de produto, engenharia, comercial e clientes',
        'Acompanhamento de prazos, riscos e bloqueios com propostas concretas de resolução',
        'Atualização de reportes, registos em Google Sheets / Excel e quadros de projeto'
      ]
    },
    {
      id: 'business-communication-intern',
      title: 'Business & Communication Intern',
      badges: ['Híbrido / remoto'],
      compensation: 'Estágio curricular ou extracurricular',
      whoWeAreLookingFor:
        'Procuramos um Business & Communication Intern com visão comercial e forte rigor na escrita, capaz de ligar proposta de valor, comunicação e materiais de apoio a clientes e campanhas.',
      requirements: [
        'Licenciatura, mestrado ou último ano em Comunicação, Marketing, Economia, Ciências Sociais ou áreas afins',
        'Excelente capacidade de escrita, síntese e adaptação de tom',
        'Interesse por fintech, IA, crescimento B2B e comunicação digital',
        'Bom conhecimento de Google Sheets / Excel, ferramentas de apresentação e fluxos de conteúdo',
        'Bom domínio de inglês',
        'Curiosidade, iniciativa e vontade de testar e melhorar continuamente'
      ],
      responsibilities: [
        'Redação e revisão de textos comerciais, apresentações, relatórios e materiais de apoio comercial',
        'Apoio ao planeamento editorial, pesquisa de público e iniciativas de comunicação multicanal',
        'Colaboração com equipas comercial, de produto e gestão para explicar fluxos e soluções de forma clara',
        'Acompanhamento de indicadores de conteúdos e campanhas e organização de materiais',
        'Apoio a materiais para parceiros, eventos e comunicação interna'
      ]
    }
  ]
};

const COPY = {
  en: {
    backToCareers: 'Back to Careers',
    backToPositions: 'Back to Open Positions',
    allPositions: '< ALL POSITIONS',
    pill: 'Careers',
    heroTitleBefore: 'Build the future of business finance ',
    heroTitleAccent: 'with us',
    sectionKicker: 'Open positions',
    learnMore: 'LEARN MORE →',
    tabOverview: 'Overview',
    tabApplication: 'Application',
    companyDescriptionHeading: 'Company description',
    whoWeAreLookingForHeading: "Who we're looking for",
    requirementsHeading: 'Requirements',
    responsibilitiesHeading: 'Responsibilities',
    niceToHaveHeading: 'Nice to have',
    whatWeOfferHeading: 'What we offer',
    applyForPosition: 'Apply for this Job',
    submittedTitle: 'Application submitted!',
    submittedBodyBefore: 'Thank you ',
    submittedBodyMiddle: ', we received your application for ',
    submittedBodyEnd: '.',
    backToOpenPositionsBtn: 'Back to Open Positions',
    firstNameLabel: 'First name',
    lastNameLabel: 'Last name',
    emailLabel: 'Email',
    cvLabel: 'Resume / CV',
    uploadFileBtn: '📎 Upload File',
    dragDropPlaceholder: 'or drag and drop here',
    whyNervaLabel: 'Why would you like to join Nerva?',
    typeHerePlaceholder: 'Type here...',
    emailPlaceholder: 'hello@example.com...',
    submitBtn: 'Submit Application ✈',
    spontaneousTitle: 'Spontaneous Application',
    spontaneousBadge: 'Hybrid / remote',
    spontaneousOverviewHeading: 'Why send a spontaneous application?',
    spontaneousOverviewLead:
      'If you do not see an exact match among our current open roles but you care deeply about fintech, AI and high-ownership execution, we still want to hear from you.',
    spontaneousValuesHeading: 'What we value',
    spontaneousValues: [
      { label: 'Ambition', text: 'We set high standards and push to build something meaningful.' },
      { label: 'Pragmatism', text: 'We focus on practical execution, clear priorities and measurable outcomes.' },
      { label: 'Efficiency', text: 'We keep processes light, direct and respectful of everyone’s time.' },
      { label: 'Integrity', text: 'We communicate openly, own our decisions and act with honesty.' }
    ],
    spontaneousPrivacyNote:
      'By submitting your application, you confirm that you have read Nerva’s candidate privacy notice.',
    spontaneousApplyCta: 'Start spontaneous application',
    autofillTitle: '✦ Autofill from resume',
    autofillDesc: 'Upload your resume here to attach your CV file right away.',
    autofillBtn: 'Upload file',
    departmentLabel: 'Which area or team can you add the most value to?',
    departmentPlaceholder: 'Select an area...',
    departments: [
      'Business & Sales',
      'Product & Project Management',
      'Communication & Marketing',
      'Engineering & AI',
      'Operations & Finance'
    ],
    workPreferenceLabel: 'Preferred working mode',
    workPreferencePlaceholder: 'Hybrid / remote'
  },

  it: {
    backToCareers: 'Torna a Lavora con noi',
    backToPositions: 'Torna alle posizioni aperte',
    allPositions: '< TUTTE LE POSIZIONI',
    pill: 'Lavora con noi',
    heroTitleBefore: 'Costruisci il futuro della finanza aziendale ',
    heroTitleAccent: 'insieme a noi',
    sectionKicker: 'Posizioni aperte',
    learnMore: 'SCOPRI DI PIÙ →',
    tabOverview: 'Panoramica',
    tabApplication: 'Candidatura',
    companyDescriptionHeading: "Descrizione dell'azienda",
    whoWeAreLookingForHeading: 'Chi stiamo cercando',
    requirementsHeading: 'Requisiti',
    responsibilitiesHeading: 'Responsabilità',
    niceToHaveHeading: 'Nice to have',
    whatWeOfferHeading: 'Cosa offriamo',
    applyForPosition: 'Candidati per questa posizione',
    submittedTitle: 'Candidatura inviata!',
    submittedBodyBefore: 'Grazie ',
    submittedBodyMiddle: ', abbiamo ricevuto la tua candidatura per ',
    submittedBodyEnd: '.',
    backToOpenPositionsBtn: 'Torna alle posizioni aperte',
    firstNameLabel: 'Nome',
    lastNameLabel: 'Cognome',
    emailLabel: 'Email',
    cvLabel: 'Curriculum / CV',
    uploadFileBtn: '📎 Carica file',
    dragDropPlaceholder: 'oppure trascina qui il file',
    whyNervaLabel: 'Perché vorresti entrare in Nerva?',
    typeHerePlaceholder: 'Scrivi qui...',
    emailPlaceholder: 'nome@esempio.it...',
    submitBtn: 'Invia candidatura ✈',
    spontaneousTitle: 'Candidatura spontanea',
    spontaneousBadge: 'Ibrido / remoto',
    spontaneousOverviewHeading: 'Perché inviare una candidatura spontanea?',
    spontaneousOverviewLead:
      'Se tra le posizioni attualmente aperte non c’è ancora il ruolo esatto per te, ma ti appassionano fintech, AI e concretezza operativa, raccontaci chi sei.',
    spontaneousValuesHeading: 'Cosa valorizziamo',
    spontaneousValues: [
      { label: 'Ambizione', text: 'Puntiamo in alto per costruire un prodotto e un’azienda con impatto reale.' },
      { label: 'Pragmatismo', text: 'Andiamo al sodo con priorità chiare, fatti e risultati misurabili.' },
      { label: 'Efficienza', text: 'Riduciamo burocrazia e passaggi superflui per concentrarci sul valore.' },
      { label: 'Integrità', text: 'Lavoriamo con trasparenza, responsabilità e confronto diretto.' }
    ],
    spontaneousPrivacyNote:
      'Inviando la candidatura dichiari di aver preso visione dell’informativa privacy per i candidati di Nerva.',
    spontaneousApplyCta: 'Compila la candidatura spontanea',
    autofillTitle: '✦ Compila allegando il CV',
    autofillDesc: 'Carica qui il tuo curriculum per allegarlo subito alla candidatura.',
    autofillBtn: 'Carica file',
    departmentLabel: 'In quale ambito ritieni di poter portare più valore?',
    departmentPlaceholder: 'Seleziona un ambito...',
    departments: [
      'Business & Sales',
      'Product & Project Management',
      'Comunicazione & Marketing',
      'Engineering & AI',
      'Operations & Finance'
    ],
    workPreferenceLabel: 'Disponibilità / modalità preferita',
    workPreferencePlaceholder: 'Ibrido / remoto'
  },

  pt: {
    backToCareers: 'Voltar a Carreiras',
    backToPositions: 'Voltar às vagas abertas',
    allPositions: '< TODAS AS VAGAS',
    pill: 'Carreiras',
    heroTitleBefore: 'Constrói o futuro das finanças empresariais ',
    heroTitleAccent: 'connosco',
    sectionKicker: 'Vagas abertas',
    learnMore: 'SABER MAIS →',
    tabOverview: 'Visão geral',
    tabApplication: 'Candidatura',
    companyDescriptionHeading: 'Descrição da empresa',
    whoWeAreLookingForHeading: 'Quem procuramos',
    requirementsHeading: 'Requisitos',
    responsibilitiesHeading: 'Responsabilidades',
    niceToHaveHeading: 'Valorizado',
    whatWeOfferHeading: 'O que oferecemos',
    applyForPosition: 'Candidatar-me a esta vaga',
    submittedTitle: 'Candidatura enviada!',
    submittedBodyBefore: 'Obrigado ',
    submittedBodyMiddle: ', recebemos a tua candidatura para ',
    submittedBodyEnd: '.',
    backToOpenPositionsBtn: 'Voltar às vagas abertas',
    firstNameLabel: 'Nome próprio',
    lastNameLabel: 'Apelido',
    emailLabel: 'Email',
    cvLabel: 'Currículo / CV',
    uploadFileBtn: '📎 Carregar ficheiro',
    dragDropPlaceholder: 'ou arrasta o ficheiro para aqui',
    whyNervaLabel: 'Porque gostarias de entrar na Nerva?',
    typeHerePlaceholder: 'Escreve aqui...',
    emailPlaceholder: 'nome@exemplo.pt...',
    submitBtn: 'Enviar candidatura ✈',
    spontaneousTitle: 'Candidatura espontânea',
    spontaneousBadge: 'Híbrido / remoto',
    spontaneousOverviewHeading: 'Por que enviar uma candidatura espontânea?',
    spontaneousOverviewLead:
      'Se ainda não vês uma vaga exata para o teu perfil entre as posições abertas, mas tens entusiasmo por fintech, IA e execução prática, fala connosco.',
    spontaneousValuesHeading: 'O que valorizamos',
    spontaneousValues: [
      { label: 'Ambição', text: 'Definimos metas exigentes para construir algo com impacto real.' },
      { label: 'Pragmatismo', text: 'Focamo-nos em execução concreta, prioridades claras e resultados.' },
      { label: 'Eficiência', text: 'Mantemos processos leves, diretos e respeitadores do tempo de todos.' },
      { label: 'Integridade', text: 'Trabalhamos com transparência, responsabilidade e franqueza.' }
    ],
    spontaneousPrivacyNote:
      'Ao submeter a candidatura, confirmas que tomaste conhecimento da política de privacidade para candidatos da Nerva.',
    spontaneousApplyCta: 'Preencher candidatura espontânea',
    autofillTitle: '✦ Anexar currículo',
    autofillDesc: 'Carrega aqui o teu CV para o anexares de imediato à candidatura.',
    autofillBtn: 'Carregar ficheiro',
    departmentLabel: 'Em que área ou equipa podes acrescentar mais valor?',
    departmentPlaceholder: 'Seleciona uma área...',
    departments: [
      'Business & Sales',
      'Product & Project Management',
      'Comunicação & Marketing',
      'Engineering & AI',
      'Operations & Finance'
    ],
    workPreferenceLabel: 'Preferência de regime',
    workPreferencePlaceholder: 'Híbrido / remoto'
  }
};

function getRolesForLang(lang) {
  const activeLang = COPY[lang] ? lang : 'en';
  const companyInfo = BASE_COMPANY_INFO[activeLang];
  return ROLES_DATA[activeLang].map((role) => ({
    ...role,
    companyDescription: companyInfo.companyDescription,
    niceToHave: role.niceToHave || companyInfo.niceToHave,
    whatWeOffer: role.whatWeOffer || companyInfo.whatWeOffer
  }));
}

function resolveMatchedRole(rawRole, rolesList) {
  const normalized = (rawRole || '').trim().toLowerCase();
  if (!normalized) return null;

  const byId = rolesList.find((r) => r.id.toLowerCase() === normalized);
  if (byId) return byId;

  const byTitle = rolesList.find((r) => r.title.toLowerCase() === normalized);
  if (byTitle) return byTitle;

  const matchedIndex = ['en', 'it', 'pt'].reduce((foundIdx, code) => {
    if (foundIdx >= 0) return foundIdx;
    const idx = ROLES_DATA[code].findIndex(
      (r) => r.id.toLowerCase() === normalized || r.title.toLowerCase() === normalized
    );
    return idx;
  }, -1);

  return matchedIndex >= 0 ? rolesList[matchedIndex] : null;
}

export function OpenPositionsPage() {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.en;
  const openPositions = getRolesForLang(lang);

  return (
    <main className="jb-page">
      <div className="jb-container">
        <div className="jb-top-nav">
          <Link href="/careers/" className="jb-back" aria-label={d.backToCareers}>←</Link>
          <div className="jb-logo">
            <Logo />
          </div>
          <span />
        </div>

        <div className="jb-hero-block">
          <span className="jb-careers-pill">{d.pill}</span>
          <h1 className="jb-hero-title">
            {d.heroTitleBefore}<span>{d.heroTitleAccent}</span>
          </h1>
        </div>

        <p className="jb-section-kicker">{d.sectionKicker}</p>

        <div className="jb-olivia-list">
          {openPositions.map((job) => (
            <Link
              key={job.id}
              href={`/spontaneous-application/?role=${encodeURIComponent(job.id)}`}
              className="jb-olivia-card"
            >
              <div className="jb-olivia-card-top">
                <div className="jb-badges">
                  {job.badges.map((b) => (
                    <span className="jb-badge" key={b}>{b}</span>
                  ))}
                </div>
                <span className="jb-learn-more">{d.learnMore}</span>
              </div>
              <h2>{job.title}</h2>
              <p className="jb-olivia-comp">{job.compensation}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

export function SpontaneousApplicationPage({ searchParams = {} }) {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.en;
  const openPositions = getRolesForLang(lang);

  const isSpontaneousMode =
    searchParams.mode === 'spontaneous' || !(searchParams.role || '').trim();
  const matchedRole = isSpontaneousMode
    ? null
    : resolveMatchedRole(searchParams.role, openPositions);

  const [tab, setTab] = useState('overview');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    nome: '',
    cognome: '',
    email: '',
    cvName: '',
    whyNerva: '',
    department: '',
    workMode: d.workPreferencePlaceholder
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.nome.trim() || !form.cognome.trim() || !form.email.trim()) return;
    setSubmitted(true);
  }

  const pageHeading = matchedRole ? matchedRole.title : d.spontaneousTitle;
  const pageBadges = matchedRole ? matchedRole.badges : [d.spontaneousBadge];
  const pageCompensation = matchedRole ? matchedRole.compensation : '';

  return (
    <main className="jb-page">
      <div className="jb-container">
        <div className="jb-detail-top">
          <Link href="/open-positions/" className="jb-all-positions">
            {d.allPositions}
          </Link>
          <div className="jb-logo">
            <Logo />
          </div>
          <span />
        </div>

        <div className="jb-badges">
          {pageBadges.map((b) => (
            <span className="jb-badge" key={b}>{b}</span>
          ))}
        </div>

        <h1 className="jb-detail-title">{pageHeading}</h1>
        {pageCompensation && <p className="jb-detail-comp">{pageCompensation}</p>}

        <div className="jb-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'overview'}
            className={`jb-tab ${tab === 'overview' ? 'is-active' : ''}`}
            onClick={() => setTab('overview')}
          >
            {d.tabOverview}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'application'}
            className={`jb-tab ${tab === 'application' ? 'is-active' : ''}`}
            onClick={() => setTab('application')}
          >
            {d.tabApplication}
          </button>
        </div>

        {tab === 'overview' ? (
          matchedRole ? (
            <div className="jb-detail-body">
              <h3>{d.companyDescriptionHeading}</h3>
              <p>{matchedRole.companyDescription}</p>

              <h3>{d.whoWeAreLookingForHeading}</h3>
              <p>{matchedRole.whoWeAreLookingFor}</p>

              <h3>{d.requirementsHeading}</h3>
              <ul>
                {matchedRole.requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h3>{d.responsibilitiesHeading}</h3>
              <ul>
                {matchedRole.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h3>{d.niceToHaveHeading}</h3>
              <ul>
                {matchedRole.niceToHave.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h3>{d.whatWeOfferHeading}</h3>
              <ul>
                {matchedRole.whatWeOffer.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <button
                type="button"
                className="jb-apply-btn"
                onClick={() => {
                  setTab('application');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                {d.applyForPosition}
              </button>
            </div>
          ) : (
            <div className="jb-detail-body">
              <h3>{d.companyDescriptionHeading}</h3>
              <p>{BASE_COMPANY_INFO[lang]?.companyDescription || BASE_COMPANY_INFO.en.companyDescription}</p>

              <h3>{d.spontaneousOverviewHeading}</h3>
              <p>{d.spontaneousOverviewLead}</p>

              <h3>{d.spontaneousValuesHeading}</h3>
              <ul>
                {d.spontaneousValues.map((val) => (
                  <li key={val.label}>
                    <strong>{val.label}:</strong> {val.text}
                  </li>
                ))}
              </ul>

              <h3>{d.whatWeOfferHeading}</h3>
              <ul>
                {(BASE_COMPANY_INFO[lang]?.whatWeOffer || BASE_COMPANY_INFO.en.whatWeOffer).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <p>{d.spontaneousPrivacyNote}</p>

              <button
                type="button"
                className="jb-apply-btn"
                onClick={() => {
                  setTab('application');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                {d.spontaneousApplyCta}
              </button>
            </div>
          )
        ) : submitted ? (
          <div className="jb-submitted-card">
            <h3>{d.submittedTitle}</h3>
            <p>
              {d.submittedBodyBefore}
              <strong>{form.nome} {form.cognome}</strong>
              {d.submittedBodyMiddle}
              <strong>{pageHeading}</strong>
              {d.submittedBodyEnd}
            </p>
            <Link href="/open-positions/" className="jb-apply-btn jb-apply-btn-inline">
              {d.backToOpenPositionsBtn}
            </Link>
          </div>
        ) : (
          <form className="jb-form" onSubmit={handleSubmit}>
            {!matchedRole && (
              <div className="jb-autofill-box">
                <div>
                  <strong>{d.autofillTitle}</strong>
                  <p>{d.autofillDesc}</p>
                </div>
                <label className="jb-upload-pill">
                  {d.autofillBtn}
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) setForm({ ...form, cvName: file.name });
                    }}
                  />
                </label>
              </div>
            )}

            <label className="jb-field">
              <span>{d.firstNameLabel}<em className="jb-req">*</em></span>
              <input
                type="text"
                required
                placeholder={d.typeHerePlaceholder}
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
              />
            </label>

            <label className="jb-field">
              <span>{d.lastNameLabel}<em className="jb-req">*</em></span>
              <input
                type="text"
                required
                placeholder={d.typeHerePlaceholder}
                value={form.cognome}
                onChange={(e) => setForm({ ...form, cognome: e.target.value })}
              />
            </label>

            <label className="jb-field">
              <span>{d.emailLabel}<em className="jb-req">*</em></span>
              <input
                type="email"
                required
                placeholder={d.emailPlaceholder}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>

            <div className="jb-field">
              <span>{d.cvLabel}<em className="jb-req">*</em></span>
              <label className="jb-dropzone">
                <span className="jb-upload-pill">{d.uploadFileBtn}</span>
                <span>{form.cvName || d.dragDropPlaceholder}</span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  hidden
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setForm({ ...form, cvName: file.name });
                  }}
                />
              </label>
            </div>

            {!matchedRole && (
              <>
                <label className="jb-field">
                  <span>{d.departmentLabel}<em className="jb-req">*</em></span>
                  <select
                    required
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                  >
                    <option value="">{d.departmentPlaceholder}</option>
                    {d.departments.map((dept) => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </label>

                <label className="jb-field">
                  <span>{d.workPreferenceLabel}</span>
                  <input
                    type="text"
                    value={form.workMode}
                    onChange={(e) => setForm({ ...form, workMode: e.target.value })}
                  />
                </label>
              </>
            )}

            <label className="jb-field">
              <span>{d.whyNervaLabel}<em className="jb-req">*</em></span>
              <textarea
                required
                rows={4}
                placeholder={d.typeHerePlaceholder}
                value={form.whyNerva}
                onChange={(e) => setForm({ ...form, whyNerva: e.target.value })}
              />
            </label>

            <div className="jb-form-footer">
              <button type="submit" className="jb-apply-btn">
                {d.submitBtn}
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
