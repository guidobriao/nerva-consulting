'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSite } from './SiteProvider';

function Slot({ file, alt = '' }) {
  return (
    <div className="img-slot" aria-label={alt || undefined}>
      <span>public/assets/images/{file}</span>
    </div>
  );
}

function IconSlot({ file, className = '' }) {
  return (
    <span className={`car-icon-slot ${className}`.trim()} aria-hidden="true">
      <span>public/assets/icons/{file}</span>
    </span>
  );
}

const COPY = {
  it: {
    heroBadge: 'Lavora con noi',
    heroTitleBefore: 'Un team di talenti dove crescere e ',
    heroTitleAccent: 'fare la differenza',
    heroSubtitle:
      'Unisciti a Nerva per contribuire alla digitalizzazione di migliaia di imprese e commercialisti, grazie alla tecnologia.',
    openPositionsCta: 'Scopri le posizioni aperte',
    reasonsEyebrow: 'Perché lavorare in Nerva',
    reasonsTitleBefore: '4 buoni motivi per lavorare ',
    reasonsTitleAccent: 'in Nerva',
    fourReasons: [
      {
        icon: 'careers-reason-1.svg',
        title: 'Impatto',
        desc: 'Il tuo lavoro ha un effetto reale e tangibile. Siamo in piena trasformazione: chi entra oggi contribuisce a costruire quello che Nerva sarà tra qualche anno.'
      },
      {
        icon: 'careers-reason-2.svg',
        title: 'Crescita',
        desc: 'Crescita personale e di ruolo. Puoi ampliare le competenze, cambiare perimetro, muoverti internamente, non solo fare carriera in verticale.'
      },
      {
        icon: 'careers-reason-3.svg',
        title: 'Flessibilità',
        desc: 'Crediamo e adottiamo un modello ibrido del lavoro, declinato in modo diverso in base alle esigenze dei vari team e dell’impresa.'
      },
      {
        icon: 'careers-reason-4.svg',
        title: 'Cultura',
        desc: 'Densità di talento. Persone giovani ma con know-how internazionale, che ti supportano e ti sfidano, allineate agli stessi valori.'
      }
    ],
    cultureEyebrow: 'La nostra cultura',
    cultureTitle: 'I valori che viviamo ogni giorno',
    dailyValues: [
      {
        title: 'Ambizione',
        desc: 'Ci poniamo sempre obiettivi sfidanti. Non ci accontentiamo dell’“abbastanza buono”: cerchiamo la versione migliore di quello che facciamo.'
      },
      {
        title: 'Pragmatismo',
        desc: 'Azioni concrete, misurabili, orientate ai risultati. Decidiamo sulla base di dati e fatti, non di opinioni.'
      },
      {
        title: 'Efficienza',
        desc: 'Rispettiamo il tempo e l’energia di tutti: niente riunioni inutili, niente processi pesanti.'
      },
      {
        title: 'Integrità',
        desc: 'Decisioni trasparenti e coerenti, senza secondi fini, anche quando risultano scomode.'
      }
    ],
    practiceHeading: 'Come si traducono nella pratica',
    practiceCards: [
      {
        title: 'Nella selezione',
        desc: 'Domande comportamentali e situazionali legate ai valori: vogliamo capire come pensi e come agisci, non solo cosa sai fare.'
      },
      {
        title: 'Nel feedback quotidiano',
        desc: 'Cultura del feedback diretto e non gerarchico: chiunque, a qualsiasi livello, può dare e ricevere feedback.'
      },
      {
        title: 'Nell’onboarding',
        desc: 'Nel primo mese passerai del tempo con i vari team per conoscere i nostri clienti e capire per chi lavoriamo ogni giorno.'
      }
    ],
    processEyebrow: 'Come lavoriamo insieme',
    processTitleBefore: 'Selezione e ',
    processTitleAccent: 'onboarding',
    processTablistLabel: 'Percorso selezione e onboarding',
    tabSelection: 'Selezione',
    tabOnboarding: 'Onboarding',
    selectionDesc: 'Un percorso chiaro, senza sorprese: sai sempre a che punto sei.',
    onboardingDesc:
      'Un inserimento graduale e accompagnato per conoscere team, prodotti e clienti fin dai primi giorni.',
    selectionSteps: [
      {
        n: '1',
        label: 'Candidatura',
        title: 'Invio candidatura',
        desc: 'Invia la tua candidatura online in pochi minuti. Spesso oltre all’invio del CV ti chiediamo anche di rispondere a qualche domanda o di allegare portfolio o track record dei lavori precedenti.',
        file: 'careers-step-sel-1-candidatura.png'
      },
      {
        n: '2',
        label: 'Screening',
        title: 'CV screening',
        desc: 'Il team HR valuta la candidatura e ti ricontatta. Nel caso te lo stessi chiedendo: la selezione è fatta da persone, non dall’AI, ma la tecnologia ci aiuta a rendere i processi più veloci ed efficienti.',
        file: 'careers-step-sel-2-screening.png'
      },
      {
        n: '3',
        label: 'HR',
        title: 'Colloquio con HR',
        desc: 'Una volta contattato da HR, riceverai l’invito per una prima chiamata su motivazioni, valori e aspettative. Questo ci aiuta ad avere una panoramica e capire se possiamo essere un buon “match”.',
        file: 'careers-step-sel-3-hr.png'
      },
      {
        n: '4',
        label: 'Manager',
        title: 'Colloquio con il manager',
        desc: 'In questa fase scendiamo un po’ più in profondità. Il manager ti farà domande per capire meglio la tua esperienza, le tue competenze e le aspettative calate sul ruolo per cui ti stai candidando.',
        file: 'careers-step-sel-4-manager.png'
      },
      {
        n: '5',
        label: 'Tecnico',
        title: 'Colloquio tecnico',
        desc: 'Opzionale in base alla posizione, questo passaggio prevede la discussione di un progetto assegnato al termine dell’ultimo colloquio oppure una serie di domande specifiche più tecniche.',
        file: 'careers-step-sel-5-tecnico.png'
      },
      {
        n: '6',
        label: 'Co-founder',
        title: 'Colloquio con un co-founder',
        desc: 'Ultimo step: conoscerai direttamente uno dei tre fondatori di Nerva (Mattia Montepara, Dario Prencipe o Lorenzo Liguori). Sarà una chiacchierata informale, ma importante. Costruire la cultura aziendale parte soprattutto dalle persone.',
        file: 'careers-step-sel-6-cofounder.png'
      }
    ],
    onboardingSteps: [
      {
        n: '1',
        label: 'Primo giorno',
        title: 'Primo giorno',
        desc: 'Onboarding con HR e IT, e conoscenza del tuo manager e del team con cui lavorerai. Riceverai il kit di benvenuto oltre all’entusiasmo di tutto il team di Nerva.',
        file: 'careers-step-onb-1-primo-giorno.png'
      },
      {
        n: '2',
        label: 'Prime 2 settimane',
        title: 'Prime due settimane',
        desc: 'Saranno dedicate all’ascolto, alla formazione, alle domande e allo shadowing con il tuo team per entrare subito nel vivo delle attività.',
        file: 'careers-step-onb-2-prime-due-settimane.png'
      }
    ],
    prevStepLabel: 'Step precedente',
    nextStepLabel: 'Step successivo',
    dotsLabel: 'Selettore step',
    goToStepLabel: (n) => `Vai allo step ${n}`,
    benefitsEyebrow: 'Benefit aziendali',
    benefitsTitleBefore: 'Oltre ',
    benefitsTitleAccent: 'il lavoro',
    benefitsSub:
      'Come impresa offriamo una serie di benefit che permettano a tutti i dipendenti di conciliare lavoro e vita personale.',
    welfareTitle: 'Budget welfare',
    welfareDesc:
      'Un budget annuale da usare come preferisci per formazione, viaggi o intrattenimento, sì anche per Amazon, Netflix e Spotify.',
    welfareTag: '✓ Per tutto il team',
    officeTitle: 'Ufficio funzionale',
    officeDesc: 'Abbiamo un ufficio in zona Maciachini con sale meeting, cucina e ping pong.',
    mealTitle: 'Buoni pasto',
    mealDesc: 'Hai ticket da 8 euro per ogni giorno lavorativo, anche quando lavori da casa.',
    remoteTitle: 'Remote / ibrido',
    remoteDesc: 'In base al ruolo concorderai con il tuo manager quanto lavorare in remote-working.',
    lifePill: 'Dentro Nerva',
    lifeTitleBefore: 'La vita in ufficio ',
    lifeTitleAccent: '(e non)',
    lifeSub:
      'Momenti di lavoro, confronto e vita quotidiana del team tra Milano, remote e trasferte.',
    lifeMainAlt: 'Vita in ufficio Nerva',
    lifeThumbAlt: (idx) => `Team Nerva ${idx}`,
    ctaTitleBefore: 'Scegli un lavoro dove ',
    ctaTitleAccent: 'crescere, imparare, avere impatto',
    ctaSubtitle:
      'Un posto dove succedono cose nuove ogni giorno, un ambiente dove poter essere te stesso e crescere professionalmente.',
    spontaneousCta: 'Candidatura spontanea',
    privacyNote:
      'Candidandoti dichiari di aver preso visione dell’informativa privacy per i candidati.',
    faqEyebrow: 'Domande frequenti',
    faqTitle: 'Hai delle domande?',
    faqs: [
      {
        q: 'Quanto dura il processo di selezione?',
        a: 'Riceverai un riscontro dopo ogni step, positivo o negativo che sia: è un impegno che prendiamo con ogni candidato. Se una fase richiede tempi più lunghi del previsto, te lo comunichiamo.'
      },
      {
        q: 'I colloqui sono online o in presenza?',
        a: 'Sono sempre online, salvo eccezioni per alcuni ruoli specifici: in quel caso te lo segnaliamo noi in anticipo.'
      },
      {
        q: 'Che percorso di crescita posso aspettarmi?',
        a: 'Abbiamo review periodiche con il/la tuo/a manager dove si parla esplicitamente di avanzamento e obiettivi. Chi arriva junior in un ruolo cresce in base ai risultati.'
      },
      {
        q: 'Come funziona il bonus sales?',
        a: 'Va a obiettivi ed è uncapped: più superi il target, più guadagni.'
      }
    ]
  },

  en: {
    heroBadge: 'Careers',
    heroTitleBefore: 'A talented team where you can grow and ',
    heroTitleAccent: 'make an impact',
    heroSubtitle:
      'Join Nerva to help bring technology-driven digital transformation to thousands of businesses and accounting firms.',
    openPositionsCta: 'Explore open positions',
    reasonsEyebrow: 'Why work at Nerva',
    reasonsTitleBefore: '4 good reasons to work ',
    reasonsTitleAccent: 'at Nerva',
    fourReasons: [
      {
        icon: 'careers-reason-1.svg',
        title: 'Impact',
        desc: 'Your work has a real, tangible effect. We are in full transformation: anyone joining today helps build what Nerva will become in the years ahead.'
      },
      {
        icon: 'careers-reason-2.svg',
        title: 'Growth',
        desc: 'Personal and role growth. You can expand your skills, broaden your scope, and move internally-not just climb a single vertical ladder.'
      },
      {
        icon: 'careers-reason-3.svg',
        title: 'Flexibility',
        desc: 'We believe in and adopt a hybrid working model, tailored in different ways to the needs of each team and the company.'
      },
      {
        icon: 'careers-reason-4.svg',
        title: 'Culture',
        desc: 'High talent density. Young people with international know-how who support and challenge you, aligned around the same values.'
      }
    ],
    cultureEyebrow: 'Our culture',
    cultureTitle: 'The values we live every day',
    dailyValues: [
      {
        title: 'Ambition',
        desc: 'We always set challenging goals. We never settle for “good enough”: we look for the best version of what we do.'
      },
      {
        title: 'Pragmatism',
        desc: 'Concrete, measurable actions focused on outcomes. We decide based on data and facts, not opinions.'
      },
      {
        title: 'Efficiency',
        desc: 'We respect everyone’s time and energy: no useless meetings, no heavy bureaucracy.'
      },
      {
        title: 'Integrity',
        desc: 'Transparent, consistent decisions with no hidden agenda-even when they feel uncomfortable.'
      }
    ],
    practiceHeading: 'How they translate into practice',
    practiceCards: [
      {
        title: 'In hiring',
        desc: 'Behavioral and situational questions tied to our values: we want to understand how you think and act, not just what you know how to do.'
      },
      {
        title: 'In everyday feedback',
        desc: 'A direct, non-hierarchical feedback culture: anyone, at any level, can give and receive feedback.'
      },
      {
        title: 'In onboarding',
        desc: 'During your first month, you will spend time with different teams to get to know our customers and understand who we build for every day.'
      }
    ],
    processEyebrow: 'How we work together',
    processTitleBefore: 'Hiring and ',
    processTitleAccent: 'onboarding',
    processTablistLabel: 'Hiring and onboarding journey',
    tabSelection: 'Hiring',
    tabOnboarding: 'Onboarding',
    selectionDesc: 'A clear path with no surprises: you always know where you stand.',
    onboardingDesc:
      'A gradual, supported ramp-up to get to know teams, products, and customers from day one.',
    selectionSteps: [
      {
        n: '1',
        label: 'Application',
        title: 'Submitting your application',
        desc: 'Submit your application online in just a few minutes. Along with your CV, we often ask you to answer a few questions or share a portfolio or track record of past work.',
        file: 'careers-step-sel-1-candidatura.png'
      },
      {
        n: '2',
        label: 'Screening',
        title: 'CV screening',
        desc: 'Our HR team reviews your application and gets back to you. In case you were wondering: selection is done by people, not AI, though technology helps us make processes faster and more efficient.',
        file: 'careers-step-sel-2-screening.png'
      },
      {
        n: '3',
        label: 'HR',
        title: 'HR interview',
        desc: 'Once contacted by HR, you will receive an invite for an initial call on motivations, values, and expectations. This helps us get the big picture and see if we could be a good match.',
        file: 'careers-step-sel-3-hr.png'
      },
      {
        n: '4',
        label: 'Manager',
        title: 'Hiring manager interview',
        desc: 'At this stage we go a bit deeper. Your manager will ask questions to better understand your experience, skills, and expectations for the specific role you are applying for.',
        file: 'careers-step-sel-4-manager.png'
      },
      {
        n: '5',
        label: 'Technical',
        title: 'Technical interview',
        desc: 'Optional depending on the role, this step involves discussing a project assigned after the previous interview or a set of more specific technical questions.',
        file: 'careers-step-sel-5-tecnico.png'
      },
      {
        n: '6',
        label: 'Co-founder',
        title: 'Co-founder interview',
        desc: 'Final step: you will meet directly with one of Nerva’s three founders (Mattia Montepara, Dario Prencipe, or Lorenzo Liguori). It is an informal conversation, yet an important one-building company culture starts with people.',
        file: 'careers-step-sel-6-cofounder.png'
      }
    ],
    onboardingSteps: [
      {
        n: '1',
        label: 'Day one',
        title: 'Day one',
        desc: 'Onboarding with HR and IT, and meeting your manager and the team you will work with. You will receive your welcome kit along with enthusiasm from the entire Nerva team.',
        file: 'careers-step-onb-1-primo-giorno.png'
      },
      {
        n: '2',
        label: 'First 2 weeks',
        title: 'First two weeks',
        desc: 'Dedicated to listening, training, asking questions, and shadowing your team so you can jump right into day-to-day work.',
        file: 'careers-step-onb-2-prime-due-settimane.png'
      }
    ],
    prevStepLabel: 'Previous step',
    nextStepLabel: 'Next step',
    dotsLabel: 'Step selector',
    goToStepLabel: (n) => `Go to step ${n}`,
    benefitsEyebrow: 'Company benefits',
    benefitsTitleBefore: 'Beyond ',
    benefitsTitleAccent: 'work',
    benefitsSub:
      'As a company, we offer a range of benefits that help every team member balance work and personal life.',
    welfareTitle: 'Welfare budget',
    welfareDesc:
      'An annual budget to spend as you prefer on learning, travel, or entertainment-yes, including Amazon, Netflix, and Spotify.',
    welfareTag: '✓ For the whole team',
    officeTitle: 'Functional office',
    officeDesc: 'We have an office in the Maciachini area with meeting rooms, a kitchen, and ping pong.',
    mealTitle: 'Meal vouchers',
    mealDesc: 'You get an €8 voucher for every working day, even when working from home.',
    remoteTitle: 'Remote / hybrid',
    remoteDesc: 'Depending on the role, you will agree with your manager on how much you work remotely.',
    lifePill: 'Inside Nerva',
    lifeTitleBefore: 'Life in the office ',
    lifeTitleAccent: '(and beyond)',
    lifeSub:
      'Moments of work, collaboration, and daily team life across Milan, remote work, and on-site trips.',
    lifeMainAlt: 'Life at the Nerva office',
    lifeThumbAlt: (idx) => `Nerva team ${idx}`,
    ctaTitleBefore: 'Choose a job where you can ',
    ctaTitleAccent: 'grow, learn, and make an impact',
    ctaSubtitle:
      'A place where new things happen every day, and an environment where you can be yourself and grow professionally.',
    spontaneousCta: 'Spontaneous application',
    privacyNote:
      'By applying, you confirm that you have read the candidate privacy policy.',
    faqEyebrow: 'Frequently asked questions',
    faqTitle: 'Have questions?',
    faqs: [
      {
        q: 'How long does the hiring process take?',
        a: 'You will receive feedback after every step, whether positive or negative: that is a commitment we make to every candidate. If a stage takes longer than expected, we will let you know.'
      },
      {
        q: 'Are interviews online or in person?',
        a: 'They are always online, except for specific roles where an in-person step applies-in which case we let you know in advance.'
      },
      {
        q: 'What kind of growth path can I expect?',
        a: 'We hold regular reviews with your manager where advancement and goals are discussed openly. Anyone joining a role at a junior level grows based on results.'
      },
      {
        q: 'How does the sales bonus work?',
        a: 'It is target-based and uncapped: the more you exceed your target, the more you earn.'
      }
    ]
  },

  pt: {
    heroBadge: 'Carreiras',
    heroTitleBefore: 'Uma equipa de talento onde crescer e ',
    heroTitleAccent: 'fazer a diferença',
    heroSubtitle:
      'Junta-te à Nerva para contribuir para a digitalização de milhares de empresas e contabilistas, através da tecnologia.',
    openPositionsCta: 'Ver vagas abertas',
    reasonsEyebrow: 'Por que trabalhar na Nerva',
    reasonsTitleBefore: '4 bons motivos para trabalhar ',
    reasonsTitleAccent: 'na Nerva',
    fourReasons: [
      {
        icon: 'careers-reason-1.svg',
        title: 'Impacto',
        desc: 'O teu trabalho tem um efeito real e tangível. Estamos em plena transformação: quem entra hoje ajuda a construir o que a Nerva será nos próximos anos.'
      },
      {
        icon: 'careers-reason-2.svg',
        title: 'Crescimento',
        desc: 'Crescimento pessoal e de função. Podes ampliar competências, alargar o teu perímetro e evoluir internamente-não apenas numa linha vertical.'
      },
      {
        icon: 'careers-reason-3.svg',
        title: 'Flexibilidade',
        desc: 'Acreditamos e adotamos um modelo de trabalho híbrido, ajustado de forma diferente às necessidades de cada equipa e da empresa.'
      },
      {
        icon: 'careers-reason-4.svg',
        title: 'Cultura',
        desc: 'Elevada densidade de talento. Pessoas jovens com know-how internacional que te apoiam e desafiam, alinhadas com os mesmos valores.'
      }
    ],
    cultureEyebrow: 'A nossa cultura',
    cultureTitle: 'Os valores que vivemos todos os dias',
    dailyValues: [
      {
        title: 'Ambição',
        desc: 'Definimos sempre objetivos exigentes. Não nos contentamos com o “suficientemente bom”: procuramos a melhor versão daquilo que fazemos.'
      },
      {
        title: 'Pragmatismo',
        desc: 'Ações concretas, mensuráveis e orientadas para resultados. Decidimos com base em dados e factos, não em opiniões.'
      },
      {
        title: 'Eficiência',
        desc: 'Respeitamos o tempo e a energia de todos: sem reuniões inúteis nem processos pesados.'
      },
      {
        title: 'Integridade',
        desc: 'Decisões transparentes e coerentes, sem segundas intenções-mesmo quando são desconfortáveis.'
      }
    ],
    practiceHeading: 'Como se traduzem na prática',
    practiceCards: [
      {
        title: 'No recrutamento',
        desc: 'Perguntas comportamentais e situacionais ligadas aos valores: queremos perceber como pensas e como ages, não apenas o que sabes fazer.'
      },
      {
        title: 'No feedback diário',
        desc: 'Cultura de feedback direto e não hierárquico: qualquer pessoa, a qualquer nível, pode dar e receber feedback.'
      },
      {
        title: 'No onboarding',
        desc: 'No primeiro mês passarás tempo com várias equipas para conhecer os nossos clientes e perceber para quem trabalhamos todos os dias.'
      }
    ],
    processEyebrow: 'Como trabalhamos juntos',
    processTitleBefore: 'Recrutamento e ',
    processTitleAccent: 'onboarding',
    processTablistLabel: 'Percurso de recrutamento e onboarding',
    tabSelection: 'Recrutamento',
    tabOnboarding: 'Onboarding',
    selectionDesc: 'Um percurso claro, sem surpresas: sabes sempre em que fase estás.',
    onboardingDesc:
      'Uma integração gradual e acompanhada para conhecer equipas, produtos e clientes desde os primeiros dias.',
    selectionSteps: [
      {
        n: '1',
        label: 'Candidatura',
        title: 'Envio de candidatura',
        desc: 'Envia a tua candidatura online em poucos minutos. Além do CV, pedimos muitas vezes que respondas a algumas perguntas ou partilhes portfólio ou histórico de trabalhos anteriores.',
        file: 'careers-step-sel-1-candidatura.png'
      },
      {
        n: '2',
        label: 'Triagem',
        title: 'Triagem de CV',
        desc: 'A equipa de RH avalia a candidatura e entra em contacto contigo. Caso te perguntes: a seleção é feita por pessoas, não por IA, mas a tecnologia ajuda-nos a tornar os processos mais rápidos e eficientes.',
        file: 'careers-step-sel-2-screening.png'
      },
      {
        n: '3',
        label: 'RH',
        title: 'Entrevista com RH',
        desc: 'Assim que fores contactado pelos RH, recebes o convite para uma primeira conversa sobre motivações, valores e expectativas. Isto ajuda-nos a ter uma visão geral e perceber se há bom encaixe.',
        file: 'careers-step-sel-3-hr.png'
      },
      {
        n: '4',
        label: 'Manager',
        title: 'Entrevista com o manager',
        desc: 'Nesta fase aprofundamos um pouco mais. O manager vai fazer perguntas para perceber melhor a tua experiência, competências e expectativas para a função a que te candidatas.',
        file: 'careers-step-sel-4-manager.png'
      },
      {
        n: '5',
        label: 'Técnico',
        title: 'Entrevista técnica',
        desc: 'Opcional consoante a função, esta etapa inclui a discussão de um projeto atribuído após a entrevista anterior ou um conjunto de perguntas técnicas mais específicas.',
        file: 'careers-step-sel-5-tecnico.png'
      },
      {
        n: '6',
        label: 'Co-founder',
        title: 'Entrevista com um co-founder',
        desc: 'Último passo: vais conhecer diretamente um dos três fundadores da Nerva (Mattia Montepara, Dario Prencipe ou Lorenzo Liguori). É uma conversa informal, mas importante-construir cultura começa pelas pessoas.',
        file: 'careers-step-sel-6-cofounder.png'
      }
    ],
    onboardingSteps: [
      {
        n: '1',
        label: 'Primeiro dia',
        title: 'Primeiro dia',
        desc: 'Onboarding com RH e TI, e apresentação ao teu manager e à equipa com que vais trabalhar. Receberás o kit de boas-vindas juntamente com o entusiasmo de toda a equipa da Nerva.',
        file: 'careers-step-onb-1-primo-giorno.png'
      },
      {
        n: '2',
        label: 'Primeiras 2 semanas',
        title: 'Primeiras duas semanas',
        desc: 'Dedicadas a ouvir, formar-te, colocar questões e fazer shadowing com a tua equipa para entrares rapidamente no ritmo do dia a dia.',
        file: 'careers-step-onb-2-prime-due-settimane.png'
      }
    ],
    prevStepLabel: 'Passo anterior',
    nextStepLabel: 'Passo seguinte',
    dotsLabel: 'Seletor de passos',
    goToStepLabel: (n) => `Ir para o passo ${n}`,
    benefitsEyebrow: 'Benefícios da empresa',
    benefitsTitleBefore: 'Para além ',
    benefitsTitleAccent: 'do trabalho',
    benefitsSub:
      'Enquanto empresa, oferecemos um conjunto de benefícios que ajudam todos os colaboradores a conciliar trabalho e vida pessoal.',
    welfareTitle: 'Orçamento de bem-estar',
    welfareDesc:
      'Um orçamento anual para usar como preferires em formação, viagens ou entretenimento-sim, incluindo Amazon, Netflix e Spotify.',
    welfareTag: '✓ Para toda a equipa',
    officeTitle: 'Escritório funcional',
    officeDesc: 'Temos um escritório na zona de Maciachini com salas de reunião, cozinha e pingue-pongue.',
    mealTitle: 'Subsídio de refeição',
    mealDesc: 'Tens um vale de 8 euros por cada dia de trabalho, mesmo quando trabalhas a partir de casa.',
    remoteTitle: 'Remoto / híbrido',
    remoteDesc: 'Consoante a função, acordarás com o teu manager o regime de trabalho remoto.',
    lifePill: 'Dentro da Nerva',
    lifeTitleBefore: 'A vida no escritório ',
    lifeTitleAccent: '(e fora dele)',
    lifeSub:
      'Momentos de trabalho, partilha e quotidiano da equipa entre Milão, remoto e deslocações.',
    lifeMainAlt: 'Vida no escritório Nerva',
    lifeThumbAlt: (idx) => `Equipa Nerva ${idx}`,
    ctaTitleBefore: 'Escolhe um trabalho onde ',
    ctaTitleAccent: 'crescer, aprender e ter impacto',
    ctaSubtitle:
      'Um lugar onde acontecem coisas novas todos os dias, e um ambiente onde podes ser tu próprio e crescer profissionalmente.',
    spontaneousCta: 'Candidatura espontânea',
    privacyNote:
      'Ao candidatares-te, declaras que tomaste conhecimento da política de privacidade para candidatos.',
    faqEyebrow: 'Perguntas frequentes',
    faqTitle: 'Tens dúvidas?',
    faqs: [
      {
        q: 'Quanto tempo demora o processo de recrutamento?',
        a: 'Receberás feedback após cada etapa, seja positivo ou negativo: é um compromisso que assumimos com cada candidato. Se alguma fase demorar mais do que o previsto, avisamos-te.'
      },
      {
        q: 'As entrevistas são online ou presenciais?',
        a: 'São sempre online, salvo exceções para funções específicas-nesses casos avisamos-te com antecedência.'
      },
      {
        q: 'Que percurso de crescimento posso esperar?',
        a: 'Temos reuniões de avaliação periódicas com o teu manager onde falamos abertamente de evolução e objetivos. Quem entra numa função em nível júnior cresce com base nos resultados.'
      },
      {
        q: 'Como funciona o bónus de vendas?',
        a: 'É baseado em objetivos e sem teto máximo: quanto mais superares a meta, mais ganhas.'
      }
    ]
  }
};

export default function CareersPage() {
  const { lang } = useSite();
  const c = COPY[lang] || COPY.it;

  const [mode, setMode] = useState('selezione');
  const [activeSelection, setActiveSelection] = useState(0);
  const [activeOnboarding, setActiveOnboarding] = useState(0);

  const isSelection = mode === 'selezione';
  const stepsList = isSelection ? c.selectionSteps : c.onboardingSteps;
  const currentIndex = isSelection ? activeSelection : activeOnboarding;
  const currentStep = stepsList[currentIndex] || stepsList[0];

  function setStepIndex(nextIdx) {
    const wrapped = (nextIdx + stepsList.length) % stepsList.length;
    if (isSelection) setActiveSelection(wrapped);
    else setActiveOnboarding(wrapped);
  }

  return (
    <main className="car-page">
      <section className="car-hero">
        <div className="car-hero-inner">
          <div className="car-hero-badge-card">
            <IconSlot file="careers-hero.svg" className="car-hero-badge-icon" />
            <span className="car-hero-badge-label">{c.heroBadge}</span>
          </div>
          <h1>
            <span className="car-navy">{c.heroTitleBefore}</span>
            <span className="car-cobalt">{c.heroTitleAccent}</span>
          </h1>
          <p>{c.heroSubtitle}</p>
          <div className="car-hero-actions">
            <Link
              className="button car-cta-btn-navy"
              href="/open-positions/"
              style={{ backgroundColor: '#0b1f4b', borderColor: '#0b1f4b', color: '#ffffff' }}
            >
              {c.openPositionsCta}
            </Link>
          </div>
          <div className="car-hero-photo">
            <Slot file="careers-01-team.png" />
          </div>
        </div>
      </section>

      <section className="car-reasons car-reasons-centered">
        <p className="car-eyebrow car-eyebrow-normalcase">{c.reasonsEyebrow}</p>
        <h2>
          {c.reasonsTitleBefore}
          <span>{c.reasonsTitleAccent}</span>
        </h2>

        <div className="car-reasons-grid">
          {c.fourReasons.map((r) => (
            <article className="car-reason-card" key={r.title}>
              <span className="car-why-icon-slot">
                <span>public/assets/icons/{r.icon}</span>
              </span>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="car-culture-navy-band">
        <div className="car-culture-navy-inner">
          <div className="car-culture-header-block">
            <p className="car-eyebrow car-eyebrow-light">{c.cultureEyebrow}</p>
            <h2 className="car-culture-white-title">{c.cultureTitle}</h2>
          </div>

          <div className="car-values-ruled-list">
            {c.dailyValues.map((v) => (
              <div className="car-value-ruled-row" key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>

          <div className="car-practice-centered">
            <h3>{c.practiceHeading}</h3>
            <div className="car-practice-grid">
              {c.practiceCards.map((p) => (
                <article className="car-practice-card" key={p.title}>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="car-process">
        <p className="car-eyebrow car-center">{c.processEyebrow}</p>
        <h2 className="car-center">
          {c.processTitleBefore}
          <span>{c.processTitleAccent}</span>
        </h2>

        <div className="car-mode-switch" role="tablist" aria-label={c.processTablistLabel}>
          <button
            type="button"
            role="tab"
            aria-selected={isSelection}
            className={`car-mode-btn ${isSelection ? 'is-active' : ''}`}
            onClick={() => setMode('selezione')}
          >
            {c.tabSelection}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isSelection}
            className={`car-mode-btn ${!isSelection ? 'is-active' : ''}`}
            onClick={() => setMode('onboarding')}
          >
            {c.tabOnboarding}
          </button>
        </div>

        <p className="car-mode-desc">{isSelection ? c.selectionDesc : c.onboardingDesc}</p>

        <div className="car-steps-bar">
          {stepsList.map((step, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                type="button"
                key={`${mode}-${step.n}-${step.label}`}
                className={`car-step-pill ${active ? 'is-active' : ''}`}
                onClick={() => setStepIndex(idx)}
              >
                <span className="car-step-pill-num">{step.n}</span>
                <span>{step.label}</span>
              </button>
            );
          })}
        </div>

        <div className="car-step-stage-wrap">
          <button
            type="button"
            className="car-step-arrow"
            aria-label={c.prevStepLabel}
            onClick={() => setStepIndex(currentIndex - 1)}
          >
            ←
          </button>

          <div className="car-step-card">
            <div className="car-step-copy">
              <IconSlot file="careers-step-icon.svg" className="car-step-icon-slot" />
              <h3>{currentStep.title}</h3>
              <p>{currentStep.desc}</p>
            </div>
            <div className="car-step-media">
              <Slot file={currentStep.file} alt={currentStep.title} />
            </div>
          </div>

          <button
            type="button"
            className="car-step-arrow"
            aria-label={c.nextStepLabel}
            onClick={() => setStepIndex(currentIndex + 1)}
          >
            →
          </button>
        </div>

        <div className="car-step-dots" aria-label={c.dotsLabel}>
          {stepsList.map((step, idx) => (
            <button
              type="button"
              key={`dot-${mode}-${step.n}`}
              aria-label={c.goToStepLabel(step.n)}
              className={`car-step-dot ${idx === currentIndex ? 'is-active' : ''}`}
              onClick={() => setStepIndex(idx)}
            />
          ))}
        </div>

        <div className="car-center-cta">
          <Link className="button dark" href="/open-positions/">
            {c.openPositionsCta}
          </Link>
        </div>
      </section>

      <div className="car-section-divider" aria-hidden="true" />
      <section className="car-benefits">
        <p className="car-eyebrow">{c.benefitsEyebrow}</p>
        <h2>
          <span className="car-title-navy" style={{ color: '#0b1f4b' }}>{c.benefitsTitleBefore}</span>
          <span className="car-title-cobalt" style={{ color: '#0047ab' }}>{c.benefitsTitleAccent}</span>
        </h2>
        <p className="car-benefits-sub">{c.benefitsSub}</p>

        <div className="car-benefits-grid">
          <article className="car-benefit-dark car-benefit-welfare">
            <span className="car-benefit-icon-slot" aria-hidden="true">
              <span>public/assets/icons/careers-benefit-welfare.svg</span>
            </span>
            <h3>{c.welfareTitle}</h3>
            <p>{c.welfareDesc}</p>
            <span
              className="car-benefit-tag car-tag-navy"
              style={{
                backgroundColor: '#0b1f4b',
                color: '#ffffff',
                borderColor: 'rgba(255, 255, 255, 0.28)'
              }}
            >
              {c.welfareTag}
            </span>
          </article>

          <div className="car-benefits-right">
            <article className="car-benefit-soft car-benefit-wide car-benefit-office">
              <span className="car-benefit-icon-slot" aria-hidden="true">
                <span>public/assets/icons/careers-benefit-office.svg</span>
              </span>
              <div>
                <h3>{c.officeTitle}</h3>
                <p>{c.officeDesc}</p>
              </div>
            </article>

            <div className="car-benefits-pair">
              <article className="car-benefit-soft car-benefit-meal">
                <span className="car-benefit-icon-slot" aria-hidden="true">
                  <span>public/assets/icons/careers-benefit-meal.svg</span>
                </span>
                <h3>{c.mealTitle}</h3>
                <p>{c.mealDesc}</p>
              </article>

              <article className="car-benefit-card">
                <IconSlot file="careers-benefit-remote.svg" className="car-benefit-icon-slot" />
                <h3>{c.remoteTitle}</h3>
                <p>{c.remoteDesc}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <div className="car-section-divider" aria-hidden="true" />
      <section className="car-life-band">
        <div className="car-life-inner">
          <span className="car-life-pill">{c.lifePill}</span>
          <h2>
            <span className="car-life-white">{c.lifeTitleBefore}</span>
            <span className="car-life-sky">{c.lifeTitleAccent}</span>
          </h2>
          <p className="car-life-sub">{c.lifeSub}</p>

          <div className="car-life-collage">
            <div className="car-life-main">
              <Slot file="careers-life-1.png" alt={c.lifeMainAlt} className="car-life-slot" />
            </div>
            <div className="car-life-side-grid">
              <div className="car-life-thumb">
                <Slot file="careers-life-2.png" alt={c.lifeThumbAlt(2)} className="car-life-slot" />
              </div>
              <div className="car-life-thumb">
                <Slot file="careers-life-3.png" alt={c.lifeThumbAlt(3)} className="car-life-slot" />
              </div>
              <div className="car-life-thumb">
                <Slot file="careers-life-4.png" alt={c.lifeThumbAlt(4)} className="car-life-slot" />
              </div>
              <div className="car-life-thumb">
                <Slot file="careers-life-5.png" alt={c.lifeThumbAlt(5)} className="car-life-slot" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="car-cta" id="posizioni-aperte">
        <div className="car-cta-inner">
          <h2>
            <span className="car-navy">{c.ctaTitleBefore}</span>
            <span className="car-cobalt">{c.ctaTitleAccent}</span>
          </h2>
          <p>{c.ctaSubtitle}</p>
          <div className="car-cta-actions">
            <Link
              className="button car-cta-btn-navy"
              href="/open-positions/"
              style={{ backgroundColor: '#0b1f4b', borderColor: '#0b1f4b', color: '#ffffff' }}
            >
              {c.openPositionsCta}
            </Link>
            <Link
              className="button car-cta-btn-white"
              href="/spontaneous-application/"
              style={{
                backgroundColor: '#ffffff',
                borderColor: 'rgba(11, 31, 75, 0.22)',
                color: '#0b1f4b'
              }}
            >
              {c.spontaneousCta}
            </Link>
          </div>
          <p className="car-privacy-note">{c.privacyNote}</p>
        </div>
      </section>

      <section className="p-faq">
        <p className="p-eyebrow">{c.faqEyebrow}</p>
        <h2>{c.faqTitle}</h2>
        {c.faqs.map((item, idx) => (
          <details key={item.q} open={idx === 0}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </section>
    </main>
  );
}
