'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Logo } from './Header';
import { useSite } from './SiteProvider';

const ROLES_DATA = {
  en: [
    {
      id: 'business-developer',
      title: 'Business Developer',
      badges: ['Hybrid / remote'],
      compensation: 'Uncapped sales bonus',
      companyDescription:
        'Nerva is an Italian fintech & AI platform helping SMEs and accounting firms automate invoicing, payments, treasury and accounting in a single workspace.',
      whoWeAreLookingFor:
        'We are looking for a commercially driven Business Developer with strong hunting and relationship-building skills, able to open new B2B opportunities, activate strategic partnerships and turn qualified leads into closed deals with high ownership and a pragmatic, results-oriented mindset.',
      requirements: [
        "Bachelor's degree in Business, Economics, Engineering, Communication or related fields",
        '1–3 years of experience in B2B sales, business development, outbound prospecting, partnerships or consulting',
        'Proven ability to run discovery calls, tailor value propositions and close deals with decision-makers',
        'Strong negotiation, prospecting and relationship-building skills with a results-oriented mindset',
        'Clear written and verbal communication skills and good command of English',
        'Genuine interest in AI, fintech, software, B2B growth and commercial expansion',
        'Good proficiency in CRM tools, spreadsheets and outbound/commercial workflows',
        'High autonomy, resilience, team spirit and strong drive to beat targets'
      ],
      responsibilities: [
        'Identifying, mapping and qualifying new B2B prospects, commercial partners and participation opportunities',
        'Running outreach, discovery calls, tailored pitches and negotiations through to contract confirmation and closing',
        'Collaborating with commercial, product and marketing teams on positioning, messaging and lead handoff',
        'Tracking pipeline metrics, conversion rates and forecasts accurately in CRM and spreadsheets',
        'Building lasting relationships with strategic clients, referral partners and commercial accounts'
      ],
      niceToHave: [
        'Experience in B2B SaaS, fintech or selling to SMEs, accounting firms or decision-makers like founders and CFOs',
        'Experience building or scaling outbound channels, referral networks or B2B partnerships',
        'Familiarity with commercial prospecting, outreach sequences and sales enablement tools',
        'Experience working in fast-growing startups, scale-ups or commercial consulting environments',
        'Strong analytical habit in reading pipeline numbers and turning insights into commercial actions'
      ],
      whatWeOffer: [
        '10% commission on the value of participation contracts attributable to your activity and actually collected, net of VAT, refunds, and cancellations',
        'Opportunity to work on a high-impact fintech & AI product with real clients and partners',
        'Dynamic, high-responsibility environment with fast growth and clear targets',
        'Direct collaboration with management, sales and the product team',
        'Hybrid / remote work'
      ]
    },
    {
      id: 'software-engineer-intern',
      title: 'Software Engineer Intern',
      badges: ['Hybrid / remote'],
      compensation: 'Curricular or extracurricular internship',
      companyDescription:
        'Nerva is an Italian fintech & AI platform helping SMEs and accounting firms automate invoicing, payments, treasury and accounting in a single workspace.',
      whoWeAreLookingFor:
        'We are looking for a curious, hands-on Software Engineer Intern able to work across product, data, engineering and AI workflows in a fast-moving environment. You will support end-to-end feature development, data pipelines and practical problem-solving with direct impact on real users.',
      requirements: [
        "Bachelor's or Master's degree (or final year) in Computer Science, Engineering, Data Science, Math or related fields",
        'Solid fundamentals in programming, algorithms, data structures and analytical problem-solving',
        'Practical familiarity with Python, TypeScript or modern software development tools (git, testing, APIs)',
        'Understanding of databases, data workflows and practical use of AI tools to ship faster with quality',
        'Strong ownership, attention to detail and willingness to learn quickly across product and engineering',
        'Good command of English'
      ],
      responsibilities: [
        'Supporting design, implementation and iteration of software features, integrations and AI workflows',
        'Writing clean, maintainable code and helping with tests, debugging and technical documentation',
        'Collaborating daily with product, data and engineering teammates to turn real user needs into working solutions',
        'Building internal tools, data/automation pipelines and empirical analyses to improve reliability and speed'
      ],
      niceToHave: [
        'Knowledge of SQL, Elixir or data/ETL workflows',
        'Hands-on experience building AI features, evaluations or automations',
        'Experience in fast-moving startups, product teams or technical side projects',
        'Curiosity for fintech, accounting/treasury workflows and data-driven product decisions'
      ],
      whatWeOffer: [
        'Opportunity to work on real AI and software products with real users and data',
        'Dynamic, high-ownership environment with direct collaboration across product, data and engineering',
        'Fast learning curve, practical mentorship and real impact from day one',
        'Hybrid / remote work'
      ]
    },
    {
      id: 'project-manager-intern',
      title: 'Project Manager Intern',
      badges: ['Hybrid / remote'],
      compensation: 'Curricular or extracurricular internship',
      companyDescription:
        'Nerva is an Italian fintech & AI platform helping SMEs and accounting firms automate invoicing, payments, treasury and accounting in a single workspace.',
      whoWeAreLookingFor:
        'We are looking for someone with strong analytical and organizational skills, able to bridge business, clients and the technical team in building AI and software products. The role works closely with management, contributing to operational project management, requirements definition and delivery coordination.',
      requirements: [
        "Bachelor's degree in Engineering, Economics or related fields",
        '1–3 years of experience in Business Analysis, Project Management, Product Management or consulting',
        'Excellent organizational and problem-solving skills',
        'Excellent written and verbal communication skills',
        'Good command of English',
        'Interest in AI, software and digital transformation',
        'Strong proficiency in Excel / Google Sheets',
        'Ability to analyze processes and translate business needs into functional requirements',
        'Autonomy in managing priorities and strong results orientation'
      ],
      responsibilities: [
        'Gathering and formalizing business requirements with clients and stakeholders',
        'Writing functional and project documentation',
        'Operational coordination between clients and the development team',
        'Project planning, monitoring and progress tracking',
        'Support in defining estimates, quotes and project roadmaps',
        'Analysis of business processes and identification of automation and AI opportunities',
        'Preparing presentations, reports and client materials',
        'Data analysis using Excel, Google Sheets and, when needed, SQL',
        'Managing relationships with strategic clients and supporting delivery activities'
      ],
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
    {
      id: 'business-communication-intern',
      title: 'Business & Communication Intern',
      badges: ['Hybrid / remote'],
      compensation: 'Curricular or extracurricular internship',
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
    }
  ],

  it: [
    {
      id: 'business-developer',
      title: 'Business Developer',
      badges: ['Ibrido / remoto'],
      compensation: 'Bonus sales uncapped',
      companyDescription:
        'Nerva è una piattaforma fintech e AI italiana che aiuta PMI e studi commercialisti ad automatizzare fatturazione, pagamenti, tesoreria e contabilità in un unico spazio di lavoro.',
      whoWeAreLookingFor:
        'Cerchiamo un Business Developer con forte orientamento commerciale, solide capacità di hunting e di costruzione di relazioni, capace di aprire nuove opportunità B2B, attivare partnership strategiche e trasformare lead qualificati in contratti chiusi, con forte ownership e un approccio pragmatico e orientato ai risultati.',
      requirements: [
        'Laurea in Economia, Business, Ingegneria, Comunicazione o ambiti affini',
        '1–3 anni di esperienza in vendita B2B, business development, outbound prospecting, partnership o consulenza',
        'Comprovata capacità di gestire call conoscitive, personalizzare le value proposition e chiudere accordi con i decisori',
        'Ottime capacità di negoziazione, prospecting e costruzione di relazioni, con orientamento ai risultati',
        'Chiarezza nella comunicazione scritta e verbale e buona conoscenza dell’inglese',
        'Interesse autentico per AI, fintech, software, crescita B2B ed espansione commerciale',
        'Buona padronanza di strumenti CRM, fogli di calcolo e flussi commerciali/outbound',
        'Elevata autonomia, resilienza, spirito di squadra e forte spinta al raggiungimento degli obiettivi'
      ],
      responsibilities: [
        'Individuazione, mappatura e qualificazione di nuovi prospect B2B, partner commerciali e opportunità di partecipazione',
        'Gestione di attività di outreach, call conoscitive, pitch personalizzati e negoziazioni fino alla conferma contrattuale e alla chiusura',
        'Collaborazione con i team commerciale, prodotto e marketing su posizionamento, messaggi e passaggio dei lead',
        'Monitoraggio accurato di metriche di pipeline, tassi di conversione e previsioni su CRM e fogli di calcolo',
        'Costruzione di relazioni durature con clienti strategici, partner di referral e account commerciali'
      ],
      niceToHave: [
        'Esperienza in SaaS B2B, fintech o nella vendita a PMI, studi commercialisti o decisori come founder e CFO',
        'Esperienza nella costruzione o nello scaling di canali outbound, reti di referral o partnership B2B',
        'Familiarità con prospecting commerciale, sequenze di outreach e strumenti di sales enablement',
        'Esperienza in startup in forte crescita, scale-up o contesti di consulenza commerciale',
        'Forte attitudine analitica nel leggere i numeri di pipeline e trasformare gli insight in azioni commerciali'
      ],
      whatWeOffer: [
        'Commissione del 10% sul valore dei contratti di partecipazione attribuibili alla tua attività e realmente incassati, al netto di IVA, rimborsi e cancellazioni',
        'Opportunità di lavorare su un prodotto fintech e AI ad alto impatto con clienti e partner reali',
        'Ambiente dinamico e ad alta responsabilità, con crescita rapida e obiettivi chiari',
        'Collaborazione diretta con management, sales e team di prodotto',
        'Modalità ibrida / da remoto'
      ]
    },
    {
      id: 'software-engineer-intern',
      title: 'Software Engineer Intern',
      badges: ['Ibrido / remoto'],
      compensation: 'Tirocinio curriculare o extracurriculare',
      companyDescription:
        'Nerva è una piattaforma fintech e AI italiana che aiuta PMI e studi commercialisti ad automatizzare fatturazione, pagamenti, tesoreria e contabilità in un unico spazio di lavoro.',
      whoWeAreLookingFor:
        'Cerchiamo un Software Engineer Intern curioso e concreto, capace di muoversi tra prodotto, dati, engineering e workflow AI in un contesto ad alta velocità. Supporterai lo sviluppo end-to-end di funzionalità, data pipeline e soluzioni pratiche con impatto reale sugli utenti.',
      requirements: [
        'Laurea triennale, magistrale o ultimo anno in Computer Science, Ingegneria, Data Science, Matematica o affini',
        'Solide basi di programmazione, algoritmi, strutture dati e problem solving analitico',
        'Familiarità pratica con Python, TypeScript o strumenti moderni di sviluppo software (git, test, API)',
        'Comprensione di database, flussi dati e uso pratico dell’AI per aumentare velocità e qualità',
        'Forte ownership, attenzione ai dettagli e voglia di imparare in fretta tra prodotto e sviluppo',
        'Buona conoscenza dell’inglese'
      ],
      responsibilities: [
        'Supporto a progettazione, sviluppo e iterazione di funzionalità software, integrazioni e workflow AI',
        'Scrittura di codice pulito e manutenibile, supporto a test, debug e documentazione tecnica',
        'Collaborazione quotidiana con product, data e engineering per trasformare esigenze reali in soluzioni operative',
        'Realizzazione di strumenti interni, pipeline dati/automazioni e analisi empiriche per affidabilità e velocità'
      ],
      niceToHave: [
        'Conoscenza di SQL, Elixir o flussi ETL/dati',
        'Esperienza pratica su funzionalità AI, evals o automazioni',
        'Esperienza in startup, team di prodotto o progetti tecnici concreti',
        'Interesse per fintech, processi amministrativi/contabili e decisioni basate sui dati'
      ],
      whatWeOffer: [
        'Opportunità di lavorare su prodotti AI e software reali con utenti e dati concreti',
        'Ambiente dinamico e ad alta ownership con collaborazione diretta tra prodotto, dati e sviluppo',
        'Crescita rapida, confronto pratico con il team e impatto reale fin dai primi giorni',
        'Modalità ibrida / da remoto'
      ]
    },
    {
      id: 'project-manager-intern',
      title: 'Project Manager Intern',
      badges: ['Ibrido / remoto'],
      compensation: 'Tirocinio curriculare o extracurriculare',
      companyDescription:
        'Nerva è una piattaforma fintech e AI italiana che aiuta PMI e studi commercialisti ad automatizzare fatturazione, pagamenti, tesoreria e contabilità in un unico spazio di lavoro.',
      whoWeAreLookingFor:
        'Cerchiamo una persona con forte attitudine analitica e organizzativa, capace di fare da ponte tra business, clienti e team tecnico nella realizzazione di prodotti AI e software. La figura lavorerà a stretto contatto con il management, contribuendo alla gestione operativa dei progetti, alla definizione dei requisiti e al coordinamento delle attività di delivery.',
      requirements: [
        'Laurea in Ingegneria, Economia o percorsi affini',
        '1–3 anni di esperienza in ruoli di Business Analysis, Project Management, Product Management o consulenza',
        'Ottime capacità organizzative e di problem solving',
        'Eccellenti capacità comunicative, sia scritte che verbali',
        'Buona conoscenza della lingua inglese',
        'Interesse per AI, software e trasformazione digitale',
        'Ottima conoscenza di Excel / Google Sheets',
        'Capacità di analizzare processi e tradurre esigenze di business in requisiti funzionali',
        'Autonomia nella gestione delle priorità e forte orientamento al risultato'
      ],
      responsibilities: [
        'Raccolta e formalizzazione dei requisiti di business con clienti e stakeholder',
        'Redazione di documentazione funzionale e progettuale',
        'Coordinamento operativo tra clienti e team di sviluppo',
        'Pianificazione, monitoraggio e avanzamento dei progetti',
        'Supporto nella definizione di stime, preventivi e roadmap progettuali',
        'Analisi di processi aziendali e individuazione di opportunità di automazione e AI',
        'Preparazione di presentazioni, report e materiali per clienti',
        'Analisi dati tramite Excel, Google Sheets e, quando necessario, SQL',
        'Gestione della relazione con clienti strategici e supporto alle attività di delivery'
      ],
      niceToHave: [
        'Conoscenza di SQL e/o Python',
        'Esperienza con strumenti di project management (Jira, Notion, Asana o simili)',
        'Esperienza in startup, software house o società di consulenza',
        'Familiarità con strumenti di AI generativa e automazioni',
        'Interesse per il mondo Data & AI applicato al business'
      ],
      whatWeOffer: [
        'Opportunità di lavorare su progetti AI con clienti reali',
        'Ambiente dinamico e ad alta responsabilità',
        'Collaborazione diretta con il management e il team tecnico',
        'Forte autonomia e possibilità di crescita professionale',
        'Modalità ibrida / da remoto'
      ]
    },
    {
      id: 'business-communication-intern',
      title: 'Business & Communication Intern',
      badges: ['Ibrido / remoto'],
      compensation: 'Tirocinio curriculare o extracurriculare',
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
        'Modalità ibrida / da remoto'
      ]
    }
  ],

  pt: [
    {
      id: 'business-developer',
      title: 'Business Developer',
      badges: ['Híbrido / remoto'],
      compensation: 'Bónus sales uncapped',
      companyDescription:
        'A Nerva é uma plataforma italiana de fintech e IA que ajuda PME e gabinetes de contabilidade a automatizar faturação, pagamentos, tesouraria e contabilidade num único espaço de trabalho.',
      whoWeAreLookingFor:
        'Procuramos um Business Developer com forte orientação comercial, sólidas capacidades de hunting e de construção de relações, capaz de abrir novas oportunidades B2B, ativar parcerias estratégicas e transformar leads qualificadas em contratos fechados, com elevada ownership e uma abordagem pragmática e orientada a resultados.',
      requirements: [
        'Licenciatura em Gestão, Economia, Engenharia, Comunicação ou áreas afins',
        '1–3 anos de experiência em vendas B2B, business development, prospeção outbound, parcerias ou consultoria',
        'Capacidade comprovada de conduzir chamadas de descoberta, adaptar propostas de valor e fechar negócios com decisores',
        'Fortes capacidades de negociação, prospeção e construção de relações, com foco em resultados',
        'Clareza na comunicação escrita e oral e bom domínio de inglês',
        'Interesse genuíno por IA, fintech, software, crescimento B2B e expansão comercial',
        'Bom domínio de ferramentas de CRM, folhas de cálculo e fluxos comerciais/outbound',
        'Elevada autonomia, resiliência, espírito de equipa e forte motivação para superar objetivos'
      ],
      responsibilities: [
        'Identificação, mapeamento e qualificação de novos prospects B2B, parceiros comerciais e oportunidades de participação',
        'Condução de outreach, chamadas de descoberta, pitches personalizados e negociações até à confirmação contratual e ao fecho',
        'Colaboração com as equipas comercial, de produto e de marketing no posicionamento, mensagens e passagem de leads',
        'Acompanhamento rigoroso de métricas de pipeline, taxas de conversão e previsões em CRM e folhas de cálculo',
        'Construção de relações duradouras com clientes estratégicos, parceiros de referral e contas comerciais'
      ],
      niceToHave: [
        'Experiência em SaaS B2B, fintech ou na venda a PME, gabinetes de contabilidade ou decisores como fundadores e CFOs',
        'Experiência na construção ou no scaling de canais outbound, redes de referral ou parcerias B2B',
        'Familiaridade com prospeção comercial, sequências de outreach e ferramentas de sales enablement',
        'Experiência em startups em forte crescimento, scale-ups ou contextos de consultoria comercial',
        'Forte aptidão analítica para ler números de pipeline e transformar insights em ações comerciais'
      ],
      whatWeOffer: [
        'Comissão de 10% sobre o valor dos contratos de participação atribuíveis à tua atividade e efetivamente recebidos, líquidos de IVA, reembolsos e cancelamentos',
        'Oportunidade de trabalhar num produto de fintech e IA de elevado impacto com clientes e parceiros reais',
        'Ambiente dinâmico e de elevada responsabilidade, com crescimento rápido e objetivos claros',
        'Colaboração direta com a gestão, vendas e equipa de produto',
        'Trabalho híbrido / remoto'
      ]
    },
    {
      id: 'software-engineer-intern',
      title: 'Software Engineer Intern',
      badges: ['Híbrido / remoto'],
      compensation: 'Estágio curricular ou extracurricular',
      companyDescription:
        'A Nerva é uma plataforma italiana de fintech e IA que ajuda PME e gabinetes de contabilidade a automatizar faturação, pagamentos, tesouraria e contabilidade num único espaço de trabalho.',
      whoWeAreLookingFor:
        'Procuramos um Software Engineer Intern curioso e prático, capaz de trabalhar entre produto, dados, engenharia e fluxos de IA num ritmo dinâmico. Vais apoiar o desenvolvimento end-to-end de funcionalidades, pipelines de dados e soluções concretas com impacto real nos utilizadores.',
      requirements: [
        'Licenciatura, mestrado ou último ano em Computer Science, Engenharia, Data Science, Matemática ou áreas afins',
        'Bases sólidas de programação, algoritmos, estruturas de dados e resolução analítica de problemas',
        'Familiaridade prática com Python, TypeScript ou ferramentas modernas de desenvolvimento de software (git, testes, APIs)',
        'Compreensão de bases de dados, fluxos de dados e uso prático de IA para ganhar velocidade e qualidade',
        'Forte ownership, atenção ao detalhe e vontade de aprender depressa entre produto e engenharia',
        'Bom domínio de inglês'
      ],
      responsibilities: [
        'Apoio ao desenho, desenvolvimento e iteração de funcionalidades de software, integrações e fluxos de IA',
        'Escrita de código limpo e de fácil manutenção, apoio a testes, depuração e documentação técnica',
        'Colaboração diária com produto, dados e engenharia para transformar necessidades reais em soluções práticas',
        'Criação de ferramentas internas, pipelines de dados/automação e análises empíricas para fiabilidade e velocidade'
      ],
      niceToHave: [
        'Conhecimentos de SQL, Elixir ou fluxos ETL/dados',
        'Experiência prática com funcionalidades de IA, evals ou automações',
        'Experiência em startups, equipas de produto ou projetos técnicos práticos',
        'Interesse por fintech, fluxos financeiros/contabilísticos e decisões orientadas a dados'
      ],
      whatWeOffer: [
        'Oportunidade de trabalhar em produtos reais de IA e software com utilizadores e dados reais',
        'Ambiente dinâmico e de elevada ownership com colaboração direta entre produto, dados e engenharia',
        'Aprendizagem rápida, apoio prático da equipa e impacto real desde o início',
        'Trabalho híbrido / remoto'
      ]
    },
    {
      id: 'project-manager-intern',
      title: 'Project Manager Intern',
      badges: ['Híbrido / remoto'],
      compensation: 'Estágio curricular ou extracurricular',
      companyDescription:
        'A Nerva é uma plataforma italiana de fintech e IA que ajuda PME e gabinetes de contabilidade a automatizar faturação, pagamentos, tesouraria e contabilidade num único espaço de trabalho.',
      whoWeAreLookingFor:
        'Procuramos uma pessoa com forte aptidão analítica e organizativa, capaz de fazer a ponte entre negócio, clientes e equipa técnica na construção de produtos de IA e software. A função trabalhará de perto com a gestão, contribuindo para a gestão operacional dos projetos, a definição de requisitos e a coordenação das atividades de delivery.',
      requirements: [
        'Licenciatura em Engenharia, Economia ou áreas afins',
        '1–3 anos de experiência em funções de Business Analysis, Gestão de Projetos, Gestão de Produto ou consultoria',
        'Excelentes capacidades organizativas e de resolução de problemas',
        'Excelentes capacidades de comunicação, escrita e verbal',
        'Bom domínio da língua inglesa',
        'Interesse por IA, software e transformação digital',
        'Excelente domínio de Excel / Google Sheets',
        'Capacidade de analisar processos e traduzir necessidades de negócio em requisitos funcionais',
        'Autonomia na gestão de prioridades e forte orientação a resultados'
      ],
      responsibilities: [
        'Recolha e formalização de requisitos de negócio com clientes e stakeholders',
        'Redação de documentação funcional e de projeto',
        'Coordenação operacional entre clientes e equipa de desenvolvimento',
        'Planeamento, acompanhamento e progresso dos projetos',
        'Apoio na definição de estimativas, orçamentos e roadmaps de projeto',
        'Análise de processos empresariais e identificação de oportunidades de automação e IA',
        'Preparação de apresentações, relatórios e materiais para clientes',
        'Análise de dados através de Excel, Google Sheets e, quando necessário, SQL',
        'Gestão da relação com clientes estratégicos e apoio às atividades de delivery'
      ],
      niceToHave: [
        'Conhecimentos de SQL e/ou Python',
        'Experiência com ferramentas de gestão de projetos (Jira, Notion, Asana ou semelhantes)',
        'Experiência em startups, software houses ou consultoras',
        'Familiaridade com ferramentas de IA generativa e automações',
        'Interesse pelo mundo Data & IA aplicado ao negócio'
      ],
      whatWeOffer: [
        'Oportunidade de trabalhar em projetos de IA com clientes reais',
        'Ambiente dinâmico e de elevada responsabilidade',
        'Colaboração direta com a gestão e a equipa técnica',
        'Forte autonomia e possibilidade de crescimento profissional',
        'Trabalho híbrido / remoto'
      ]
    },
    {
      id: 'business-communication-intern',
      title: 'Business & Communication Intern',
      badges: ['Híbrido / remoto'],
      compensation: 'Estágio curricular ou extracurricular',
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
        'Trabalho híbrido / remoto'
      ]
    }
  ]
};

const SPONTANEOUS_INFO = {
  en: {
    companyDescription:
      'Nerva is an Italian fintech & AI platform helping SMEs and accounting firms automate invoicing, payments, treasury and accounting in a single workspace.',
    whatWeOffer: [
      'Opportunity to work on real AI projects with real clients',
      'Dynamic, high-responsibility environment',
      'Direct collaboration with management and the technical team',
      'Strong autonomy and professional growth opportunities'
    ]
  },
  it: {
    companyDescription:
      'Nerva è una piattaforma fintech e AI italiana che aiuta PMI e studi commercialisti ad automatizzare fatturazione, pagamenti, tesoreria e contabilità in un unico spazio di lavoro.',
    whatWeOffer: [
      'Opportunità di lavorare su progetti AI reali con clienti reali',
      'Ambiente dinamico e ad alta responsabilità',
      'Collaborazione diretta con management e team tecnico',
      'Forte autonomia e opportunità di crescita professionale'
    ]
  },
  pt: {
    companyDescription:
      'A Nerva é uma plataforma italiana de fintech e IA que ajuda PME e gabinetes de contabilidade a automatizar faturação, pagamentos, tesouraria e contabilidade num único espaço de trabalho.',
    whatWeOffer: [
      'Oportunidade de trabalhar em projetos reais de IA com clientes reais',
      'Ambiente dinâmico e de elevada responsabilidade',
      'Colaboração direta com a gestão e a equipa técnica',
      'Forte autonomia e oportunidades de crescimento profissional'
    ]
  }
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
    submitBtn: 'Submit Application',
    spontaneousTitle: 'Spontaneous Application',
    spontaneousBadge: 'Hybrid / remote',
    spontaneousOverviewHeading: 'Why send a spontaneous application?',
    spontaneousOverviewLead:
      'If you do not see an exact match among our current open roles but you care deeply about fintech, AI and high-ownership execution, we still want to hear from you.',
    spontaneousValuesHeading: 'What we value',
    spontaneousValues: [
      { label: 'Ambition', text: 'We never stop and always set challenging goals.' },
      { label: 'Pragmatism', text: 'Our actions are concrete and functional, with no unnecessary detours.' },
      { label: 'Efficiency', text: 'We strive to achieve the best results with only what’s necessary.' },
      { label: 'Integrity', text: 'We make decisions staying true to who we are, with no hidden agendas.' }
    ],
    spontaneousApplyCta: 'Apply for this Job',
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
    companyDescriptionHeading: 'Descrizione aziendale',
    whoWeAreLookingForHeading: 'Chi cerchiamo',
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
    submitBtn: 'Invia candidatura',
    spontaneousTitle: 'Candidatura spontanea',
    spontaneousBadge: 'Ibrido / remoto',
    spontaneousOverviewHeading: 'Perché inviare una candidatura spontanea?',
    spontaneousOverviewLead:
      'Se tra le posizioni attualmente aperte non c’è ancora il ruolo esatto per te, ma ti appassionano fintech, AI e concretezza operativa, raccontaci chi sei.',
    spontaneousValuesHeading: 'Cosa valorizziamo',
    spontaneousValues: [
      { label: 'Ambizione', text: 'Non ci fermiamo mai e ci poniamo sempre obiettivi sfidanti.' },
      { label: 'Pragmatismo', text: 'Le nostre azioni sono concrete e funzionali, senza passaggi inutili.' },
      { label: 'Efficienza', text: 'Cerchiamo di ottenere i migliori risultati con solo ciò che è necessario.' },
      { label: 'Integrità', text: 'Prendiamo decisioni restando fedeli a chi siamo, senza secondi fini.' }
    ],
    spontaneousApplyCta: 'Candidati per questa posizione',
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
    tabOverview: 'Visão geral',
    tabApplication: 'Candidatura',
    companyDescriptionHeading: 'Descrição da empresa',
    whoWeAreLookingForHeading: 'Quem procuramos',
    requirementsHeading: 'Requisitos',
    responsibilitiesHeading: 'Responsabilidades',
    niceToHaveHeading: 'Nice to have',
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
    submitBtn: 'Enviar candidatura',
    spontaneousTitle: 'Candidatura espontânea',
    spontaneousBadge: 'Híbrido / remoto',
    spontaneousOverviewHeading: 'Por que enviar uma candidatura espontânea?',
    spontaneousOverviewLead:
      'Se ainda não vês uma vaga exata para o teu perfil entre as posições abertas, mas tens entusiasmo por fintech, IA e execução prática, fala connosco.',
    spontaneousValuesHeading: 'O que valorizamos',
    spontaneousValues: [
      { label: 'Ambição', text: 'Nunca paramos e definimos sempre objetivos exigentes.' },
      { label: 'Pragmatismo', text: 'As nossas ações são concretas e funcionais, sem desvios desnecessários.' },
      { label: 'Eficiência', text: 'Procuramos alcançar os melhores resultados apenas com o que é necessário.' },
      { label: 'Integridade', text: 'Tomamos decisões mantendo-nos fiéis a quem somos, sem intenções ocultas.' }
    ],
    spontaneousApplyCta: 'Candidatar-me a esta vaga',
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
  return ROLES_DATA[activeLang];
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

export function SpontaneousApplicationPage() {
  // The generic (spontaneous) view is the prerendered fallback so the static export
  // still ships real HTML; the role deep link is resolved client-side afterwards.
  return (
    <Suspense fallback={<SpontaneousApplicationView matchedRole={null} />}>
      <SpontaneousApplicationRoute />
    </Suspense>
  );
}

function SpontaneousApplicationRoute() {
  const { lang } = useSite();
  const openPositions = getRolesForLang(lang);
  const clientSearchParams = useSearchParams();
  const roleParam = (clientSearchParams?.get('role') || '').trim();
  const modeParam = clientSearchParams?.get('mode') || '';

  const isSpontaneousMode = modeParam === 'spontaneous' || !roleParam;
  const matchedRole = isSpontaneousMode ? null : resolveMatchedRole(roleParam, openPositions);

  return <SpontaneousApplicationView matchedRole={matchedRole} />;
}

function SpontaneousApplicationView({ matchedRole }) {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.en;
  const spontaneous = SPONTANEOUS_INFO[lang] || SPONTANEOUS_INFO.en;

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
              <p>{spontaneous.companyDescription}</p>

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
                {spontaneous.whatWeOffer.map((item) => (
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
