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
      'Modalità hybrid / remote'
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
      'Trabalho hybrid / remote'
    ]
  }
};

const BUSINESS_COMM_INTERN_OVERRIDES = {
  en: {
    companyDescription:
      'Nerva is an Italian fintech & AI platform helping SMEs and accounting firms automate invoicing, payments, treasury and accounting in a single workspace.',
    whoWeAreLookingFor:
      'We are looking for a curious, proactive and detail-oriented Business & Communication Intern able to connect business value, storytelling and clear communication across campaigns, content, decks and client materials. The role works closely with commercial, product and leadership teams to turn complex workflows and real business stories into clear messages.',
    requirements: [
      "Bachelor's or Master's degree (or final year) in Communication, Marketing, Economics, Humanities or related fields",
      'Strong writing, editing and synthesis skills with high attention to clarity and tone',
      'Curiosity about AI, fintech, B2B growth and modern digital communication',
      'Good proficiency in Google Sheets / Excel, presentation tools and content workflows',
      'Good command of English',
      'Initiative, adaptability and willingness to test ideas and iterate quickly'
    ],
    responsibilities: [
      'Drafting and refining commercial copy, value propositions, decks, reports and client materials',
      'Supporting content planning, audience and trend research, and multi-channel communication',
      'Collaborating with commercial, product and leadership teams to turn workflows and insights into clear stories',
      'Tracking content and campaign engagement metrics and organizing editorial and commercial assets',
      'Assisting with partner outreach materials, event preparation and internal communications'
    ],
    niceToHave: [
      'Familiarity with SMEs, accounting firms or the business/fintech media landscape',
      'Experience with generative AI tools, automations or project tracking tools',
      'Interest in data analysis, growth or startups'
    ],
    whatWeOffer: [
      'Opportunity to work on real AI and fintech projects with real impact',
      'Dynamic, transparent, high-ownership environment',
      'Direct collaboration with leadership, business and technical teams',
      'Strong autonomy and concrete growth opportunities',
      'Hybrid / remote work'
    ]
  },
  it: {
    companyDescription:
      'Nerva è una piattaforma fintech e AI italiana che aiuta PMI e studi commercialisti ad automatizzare fatturazione, pagamenti, tesoreria e contabilità in un unico spazio di lavoro.',
    whoWeAreLookingFor:
      'Cerchiamo un Business & Communication Intern curioso, proattivo e attento ai dettagli, capace di collegare valore di business, storytelling e comunicazione chiara tra campagne, contenuti, deck e materiali per i clienti. Il ruolo collabora con team commerciale, prodotto e management per trasformare processi e storie in messaggi efficaci.',
    requirements: [
      'Laurea triennale, magistrale o ultimo anno in Comunicazione, Marketing, Economia, Scienze Umane o ambiti affini',
      'Ottima capacità di scrittura, sintesi e revisione con cura per chiarezza e tono di voce',
      'Curiosità per AI, fintech, crescita B2B e comunicazione digitale contemporanea',
      'Buona dimestichezza con Google Sheets / Excel, strumenti di presentazione e flussi editoriali',
      'Buona padronanza dell’inglese',
      'Spirito d’iniziativa, adattabilità e voglia di testare idee e migliorare velocemente'
    ],
    responsibilities: [
      'Redazione e revisione di copy commerciali, value proposition, deck, report e materiali per i clienti',
      'Supporto alla pianificazione editoriale, ricerca su trend e pubblico e comunicazione multicanale',
      'Collaborazione con team commerciale, prodotto e management per trasformare flussi e insight in storie chiare',
      'Monitoraggio dei riscontri su contenuti e campagne e riordino degli asset editoriali e commerciali',
      'Supporto a materiali per partner, preparazione eventi e comunicazione interna'
    ],
    niceToHave: [
      'Conoscenza del mondo PMI, studi commercialisti o panorama media business e fintech',
      'Familiarità con tool di AI generativa, automazioni o strumenti di project tracking',
      'Interesse per analisi dati, growth o contesto startup'
    ],
    whatWeOffer: [
      'Opportunità di lavorare su progetti reali AI e fintech con impatto concreto',
      'Ambiente dinamico, trasparente e ad alta responsabilizzazione',
      'Collaborazione diretta con management, team business e team tecnico',
      'Forte autonomia e opportunità reali di crescita professionale',
      'Modalità hybrid / remote'
    ]
  },
  pt: {
    companyDescription:
      'A Nerva é uma plataforma italiana de fintech e IA que ajuda PME e gabinetes de contabilidade a automatizar faturação, pagamentos, tesouraria e contabilidade num único espaço de trabalho.',
    whoWeAreLookingFor:
      'Procuramos um Business & Communication Intern curioso, proativo e atento ao detalhe, capaz de ligar valor de negócio, storytelling e comunicação clara em campanhas, conteúdos, apresentações e materiais para clientes. A função colabora com as equipas comercial, de produto e gestão para transformar processos e histórias em mensagens claras.',
    requirements: [
      'Licenciatura, mestrado ou último ano em Comunicação, Marketing, Economia, Ciências Sociais ou áreas afins',
      'Excelente capacidade de escrita, síntese e revisão com atenção à clareza e ao tom',
      'Curiosidade por IA, fintech, crescimento B2B e comunicação digital moderna',
      'Bom domínio de Google Sheets / Excel, ferramentas de apresentação e fluxos de conteúdo',
      'Bom domínio de inglês',
      'Iniciativa, adaptabilidade e vontade de testar ideias e iterar rapidamente'
    ],
    responsibilities: [
      'Redação e revisão de textos comerciais, propostas de valor, apresentações, relatórios e materiais para clientes',
      'Apoio ao planeamento editorial, pesquisa de público e tendências e comunicação multicanal',
      'Colaboração com equipas comercial, de produto e gestão para transformar fluxos e insights em histórias claras',
      'Acompanhamento de métricas de envolvimento em conteúdos e campanhas e organização de materiais',
      'Apoio a materiais para parceiros, preparação de eventos e comunicação interna'
    ],
    niceToHave: [
      'Familiaridade com PME, gabinetes de contabilidade ou panorama media de negócios e fintech',
      'Experiência com ferramentas de IA generativa, automações ou gestão de projetos',
      'Interesse por análise de dados, growth ou ambiente de startup'
    ],
    whatWeOffer: [
      'Oportunidade de trabalhar em projetos reais de IA e fintech com impacto concreto',
      'Ambiente dinâmico, transparente e de elevada autonomia',
      'Colaboração direta com gestão e equipas de negócio e tecnologia',
      'Forte autonomia e oportunidades reais de crescimento profissional',
      'Trabalho hybrid / remote'
    ]
  }
};

const ROLES_DATA = {
  en: [
    {
      id: 'business-developer',
      title: 'Business Developer',
      badges: ['Hybrid / remote'],
      compensation: 'Uncapped performance bonus',
      whoWeAreLookingFor:
        'Commercially driven Business Developer building B2B pipeline and closing deals with SMEs and partners—10% commission on the value of participation contracts attributable to your activity and actually collected, net of VAT, refunds, and cancellations.',
      requirements: [
        "Bachelor's degree in Business, Economics, Engineering, Communication or related fields",
        '1–3 years of experience in Business Development, B2B Sales, Account Management or consulting',
        'Strong prospecting, negotiation and relationship-building skills with decision-makers',
        'Consultative mindset focused on real business value and closing',
        'Good command of English and fluent Italian',
        'Interest in AI, fintech, software and digital transformation',
        'Strong proficiency in Excel / Google Sheets and CRM tools',
        'High ownership, accountability and results orientation'
      ],
      responsibilities: [
        'Identifying, qualifying and opening new B2B opportunities across target SMEs and partners',
        'Running discovery calls, product walkthroughs and commercial negotiations through closing',
        'Tracking pipeline metrics, conversion rates and forecasts accurately in CRM and spreadsheets',
        'Collaborating with product, marketing and leadership on positioning and market feedback',
        'Building long-term relationships with strategic accounts and referral partners'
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
      whoWeAreLookingFor: BUSINESS_COMM_INTERN_OVERRIDES.en.whoWeAreLookingFor,
      requirements: BUSINESS_COMM_INTERN_OVERRIDES.en.requirements,
      responsibilities: BUSINESS_COMM_INTERN_OVERRIDES.en.responsibilities
    }
  ],

  it: [
    {
      id: 'business-developer',
      title: 'Business Developer',
      badges: ['Hybrid / remote'],
      compensation: 'Uncapped performance bonus',
      whoWeAreLookingFor:
        'Business Developer con forte taglio commerciale per aprire opportunità B2B e chiudere accordi con PMI e partner—10% commission on the value of participation contracts attributable to your activity and actually collected, net of VAT, refunds, and cancellations.',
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
      id: 'project-manager-intern',
      title: 'Project Manager Intern',
      badges: ['Hybrid / remote'],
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
      badges: ['Hybrid / remote'],
      compensation: 'Curricular or extracurricular internship',
      whoWeAreLookingFor: BUSINESS_COMM_INTERN_OVERRIDES.it.whoWeAreLookingFor,
      requirements: BUSINESS_COMM_INTERN_OVERRIDES.it.requirements,
      responsibilities: BUSINESS_COMM_INTERN_OVERRIDES.it.responsibilities
    }
  ],

  pt: [
    {
      id: 'business-developer',
      title: 'Business Developer',
      badges: ['Hybrid / remote'],
      compensation: 'Uncapped performance bonus',
      whoWeAreLookingFor:
        'Business Developer com forte foco comercial para abrir pipeline B2B e fechar acordos com PME e parceiros—10% commission on the value of participation contracts attributable to your activity and actually collected, net of VAT, refunds, and cancellations.',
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
      id: 'project-manager-intern',
      title: 'Project Manager Intern',
      badges: ['Hybrid / remote'],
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
      badges: ['Hybrid / remote'],
      compensation: 'Curricular or extracurricular internship',
      whoWeAreLookingFor: BUSINESS_COMM_INTERN_OVERRIDES.pt.whoWeAreLookingFor,
      requirements: BUSINESS_COMM_INTERN_OVERRIDES.pt.requirements,
      responsibilities: BUSINESS_COMM_INTERN_OVERRIDES.pt.responsibilities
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
    tabOverview: 'Role Details',
    tabApplication: 'Apply Now',
    companyDescriptionHeading: 'Company description',
    whoWeAreLookingForHeading: "Who we're looking for",
    requirementsHeading: 'Requirements',
    responsibilitiesHeading: 'Responsibilities',
    niceToHaveHeading: 'Nice to have',
    whatWeOfferHeading: 'What we offer',
    applyForPosition: 'Apply for this position',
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
    tabOverview: 'Dettagli del ruolo',
    tabApplication: 'Candidati ora',
    companyDescriptionHeading: 'Company description',
    whoWeAreLookingForHeading: "Who we're looking for",
    requirementsHeading: 'Requirements',
    responsibilitiesHeading: 'Responsibilities',
    niceToHaveHeading: 'Nice to have',
    whatWeOfferHeading: 'What we offer',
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
    spontaneousBadge: 'Hybrid / remote',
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
    workPreferencePlaceholder: 'Hybrid / remote'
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
    tabOverview: 'Detalhes da função',
    tabApplication: 'Candidatar-me agora',
    companyDescriptionHeading: 'Company description',
    whoWeAreLookingForHeading: "Who we're looking for",
    requirementsHeading: 'Requirements',
    responsibilitiesHeading: 'Responsibilities',
    niceToHaveHeading: 'Nice to have',
    whatWeOfferHeading: 'What we offer',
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
    spontaneousBadge: 'Hybrid / remote',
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
    workPreferencePlaceholder: 'Hybrid / remote'
  }
};

function getRolesForLang(lang) {
  const activeLang = COPY[lang] ? lang : 'en';
  const companyInfo = BASE_COMPANY_INFO[activeLang];
  return ROLES_DATA[activeLang].map((role) => {
    if (role.id === 'business-communication-intern') {
      const override = BUSINESS_COMM_INTERN_OVERRIDES[activeLang];
      return {
        ...role,
        companyDescription: override.companyDescription,
        whoWeAreLookingFor: override.whoWeAreLookingFor,
        requirements: override.requirements,
        responsibilities: override.responsibilities,
        niceToHave: override.niceToHave,
        whatWeOffer: override.whatWeOffer
      };
    }
    return {
      ...role,
      companyDescription: companyInfo.companyDescription,
      niceToHave: companyInfo.niceToHave,
      whatWeOffer: companyInfo.whatWeOffer
    };
  });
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
