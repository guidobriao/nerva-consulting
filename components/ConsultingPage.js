'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  LineChart,
  Compass,
  Layers,
  ShieldCheck,
  BarChart3
} from 'lucide-react';
import { useSite } from '@/components/SiteProvider';

const basePrefix = process.env.NODE_ENV === 'production' ? '/nerva-consulting' : '';

function Slot({ file, alt = file, loading = 'lazy' }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="img-slot">
        <span>public/assets/images/{file}</span>
      </div>
    );
  }

  return (
    <div className="img-slot cns-asset-slot">
      <img
        src={`${basePrefix}/assets/images/${file}`}
        alt={alt}
        loading={loading}
        onError={() => setFailed(true)}
      />
    </div>
  );
}

const CONSULTING_COPY = {
  en: {
    hero: {
      pill: 'Nerva Consulting & Engineering',
      titleLead: 'One integrated partner for ',
      titleHighlight: 'software, finance, and growth.',
      lead: 'Most SMEs are forced to coordinate disconnected dev shops, financial advisors, and marketing agencies. We bring enterprise AI & software engineering, corporate cash-flow advisory, and commercial execution into a single operating team.',
      primaryCta: 'Schedule a consultation',
      secondaryCta: 'Explore practice areas',
      strip: [
        { strong: 'Area 01', span: 'Digital Infrastructure, AI & Software' },
        { strong: 'Area 02', span: 'Corporate Finance & Cash Flow' },
        { strong: 'Area 03', span: 'Market Strategy & Sales Operations' }
      ]
    },
    value: {
      eyebrow: 'Why Nerva Consulting',
      title: 'Built for operators who want execution, not slide decks',
      lead: 'Technology decisions affect unit economics; financial structure determines how fast you can acquire customers; commercial strategy dictates what software you actually need. Working across all three disciplines eliminates blind spots.',
      cards: [
        {
          icon: Cpu,
          title: 'Production Engineering',
          desc: 'From bilingual acquisition websites and technical SEO to AI agents, CRMs, and enterprise applications shipped to production.'
        },
        {
          icon: LineChart,
          title: 'Financial Rigor',
          desc: 'Every technical build and expansion plan is grounded in liquidity protection, cost efficiency, and free cash flow discipline.'
        },
        {
          icon: Compass,
          title: 'Commercial Accountability',
          desc: 'We stay involved from market sizing and paid acquisition through CRM automation, lead qualification, and deal closing.'
        }
      ]
    },
    areasSection: {
      eyebrow: 'Practice Areas',
      title: 'Three specialized disciplines under one roof',
      lead: 'Engage us on a single focused workstream or combine technical, financial, and commercial execution into a unified growth program.',
      prevAria: 'Previous practice area',
      nextAria: 'Next practice area',
      dotsAria: 'Practice areas progress',
      dotItemAria: (code, title) => `Go to ${code}: ${title}`
    },
    practiceAreas: [
      {
        id: 'digital-ai',
        ctaLabel: 'Discuss Digital, AI & Software with our team',
        code: 'AREA 01',
        tab: '01 · Digital, AI & Software',
        badge: 'AI Systems, Software & Search',
        title: 'Digital Infrastructure, AI & Bespoke Software',
        lead: 'We design, build, and manage the technical backbone your company runs on-combining conversion-engineered web platforms, search authority, enterprise software, and production AI systems.',
        file: 'consulting-01-digital-ai.webp',
        pillars: [
          {
            heading: 'AI Systems, Agents & Data Science',
            summary:
              'Deploy production-grade intelligence across customer operations, internal workflows, and executive decision-making.',
            points: [
              'Enterprise AI & agentic workflows: autonomous AI agents, conversational chatbots, and natural-language voice agents integrated with your internal tools',
              'AI product & software engineering: end-to-end AI consulting, workflow automation, generative AI pipelines, machine learning models, and applied data science',
              'Advanced & AI-powered analytics: unified sales analytics, operational intelligence, and automated reporting pipelines'
            ]
          },
          {
            heading: 'Web, Mobile & Enterprise Software Engineering',
            summary:
              'Build fast, scalable digital products and internal platforms tailored to how your teams actually operate.',
            points: [
              'Conversion-oriented UX/UI & product design: information architecture, bilingual web platforms (IT/EN), vertical landing pages, and integrated lead-capture funnels',
              'Full-stack software delivery: web applications, native/cross-platform mobile apps, enterprise software, and dedicated engineering outsourcing',
              'Core operational systems & managed IT: CRM, CMS, and CMMS implementation, cloud hosting, institutional email setup, and ongoing IT consulting & managed services'
            ]
          },
          {
            heading: 'Technical SEO, Search Authority & Local Presence',
            summary:
              'Capture high-intent demand across national, international, and local search channels with measurable technical precision.',
            points: [
              'Demand & keyword architecture: clustering by commercial, transactional, and informational intent with priority roadmaps mapped to dedicated landing pages',
              'Technical SEO & structured data: Core Web Vitals optimization (LCP, INP, CLS), hreflang setup, sitemaps, canonicals, and schema markup (LocalBusiness, BreadcrumbList)',
              'Digital PR & Local SEO: authoritative link outreach, Google Business Profile optimization, map-provider citations, and systematic review-generation workflows'
            ]
          }
        ]
      },
      {
        id: 'corporate-finance',
        ctaLabel: 'Discuss Corporate Finance & Cash Flow with our team',
        code: 'AREA 02',
        tab: '02 · Corporate Finance & Cash Flow',
        badge: 'Cash Flow, Margins & Treasury',
        title: 'Corporate Finance & Cash Flow Advisory',
        lead: 'Turn raw accounting and banking figures into forward-looking financial control. We help leadership teams protect liquidity, eliminate structural cost drag, and forecast cash with confidence.',
        file: 'consulting-02-finance.webp',
        pillars: [
          {
            heading: 'Liquidity Management & Working Capital Control',
            summary:
              'Maintain clear visibility over short- and medium-term cash positions across every account, entity, and payment obligation.',
            points: [
              'Centralized cash-position monitoring across bank accounts, tax schedules, payroll, and supplier maturities',
              'Receivables and payables timing alignment to prevent liquidity bottlenecks before they emerge',
              'Treasury governance frameworks built for single-entity SMEs as well as multi-location groups'
            ]
          },
          {
            heading: 'Cost Optimization & Structured Budgeting',
            summary:
              'Identify margin leakage across vendor contracts and operating overhead while establishing disciplined budget accountability.',
            points: [
              'Granular spend audits across suppliers, recurring software, and operational cost centers to uncover immediate savings',
              'Departmental and company-wide budgeting frameworks with clear variance tracking against actuals',
              'Unit-economics and margin diagnostics by product line, service tier, or operating venue'
            ]
          },
          {
            heading: 'Free Cash Flow Optimization & Forecasting',
            summary:
              'Move from reactive bookkeeping to multi-scenario cash flow modeling that supports sustainable self-funded growth.',
            points: [
              'Rolling cash flow forecasts built on historical seasonality, recurring commitments, and pipeline conversion',
              'Optimization of operating financial flows to maximize free cash flow generation',
              'Stress-testing and scenario planning for hiring, capital expenditure, and pricing adjustments'
            ]
          }
        ]
      },
      {
        id: 'market-commercial',
        ctaLabel: 'Discuss Market Strategy & Sales Ops with our team',
        code: 'AREA 03',
        tab: '03 · Market Strategy & Sales Ops',
        badge: 'Market Expansion & Revenue Ops',
        title: 'Market Strategy, Commercial Operations & Sales Enablement',
        lead: 'From validating new markets and physical locations to running daily lead pipelines, we build and operate the commercial engine that turns market demand into signed contracts.',
        file: 'consulting-03-commercial.webp',
        pillars: [
          {
            heading: 'Market Intelligence, Expansion & Geomarketing',
            summary:
              'Back strategic growth, capital allocation, and territorial expansion with rigorous quantitative and competitive evidence.',
            points: [
              'Customer-Problem-Solution (CPS) research, market sizing, revenue modeling, SWOT diagnostics, and multivariate competitor benchmarking',
              'Catchment-area & buyer-persona segmentation across geographic, demographic, behavioral, and sector variables',
              'Expansion & investment decision support: feasibility modeling for new openings, territory selection, and geomarketing analysis'
            ]
          },
          {
            heading: 'Multi-Channel Acquisition, Community & B2B Partnerships',
            summary:
              'Activate every relevant digital, vertical, and territorial channel where your target buyers research and compare solutions.',
            points: [
              'Paid acquisition (Meta Ads), vertical marketplace and B2B/B2C directory management, and targeted community/social commercialization',
              'Field activations & industry presence: trade fairs, open days, local networking events, and on-site promotional execution',
              'Strategic partnerships & value-added bundling: negotiating co-marketing agreements with industry associations, intermediaries, and local partners'
            ]
          },
          {
            heading: 'CRM Sales Operations & KPI Governance',
            summary:
              'Ensure no inbound opportunity stalls-combining automated CRM workflows, rapid human follow-up, and weekly executive reporting.',
            points: [
              'CRM architecture & automation: business-hours vs. after-hours routing, commercial email sequences, documentation checklists, and 7-day automated follow-ups',
              'Hands-on sales enablement: phone and email lead qualification within 24 hours and end-to-end support through closing',
              'Weekly alignment & unified analytics: executive tracking across Google Search Console, GA4, Google Business Profile, PageSpeed, CRM, and Looker Studio'
            ]
          }
        ]
      }
    ],
    matrix: {
      eyebrow: 'Full Capability Matrix',
      title: 'End-to-end operational coverage',
      cols: [
        {
          icon: Layers,
          title: 'Digital, AI & Software',
          items: [
            'Enterprise & Agentic AI Development',
            'AI Chatbots, Voice Agents & Automation',
            'Generative AI, ML & Data Science',
            'Web, Mobile & Enterprise App Engineering',
            'UX/UI & Product Design',
            'Software & IT Consulting / Managed IT',
            'CRM, CMS & CMMS Implementation',
            'Technical SEO, Local SEO & AI Analytics'
          ]
        },
        {
          icon: ShieldCheck,
          title: 'Corporate Finance & Cash Flow',
          items: [
            'Liquidity & Treasury Management',
            'Operating Cost & Vendor Optimization',
            'Departmental & Company Budgeting',
            'Free Cash Flow (FCF) Optimization',
            'Multi-Scenario Cash Flow Forecasting',
            'Working Capital & Margin Diagnostics'
          ]
        },
        {
          icon: BarChart3,
          title: 'Market Strategy & Sales Ops',
          items: [
            'CPS Studies, SWOT & Competitor Benchmarks',
            'Multivariate Catchment & Persona Analysis',
            'Investment, Expansion & Geomarketing',
            'Paid Ads, Marketplaces & Community Ops',
            'Fairs, Open Days & Field Activations',
            'B2B Partnerships & Value-Added Bundling',
            'CRM Automation & Inbound Lead Closing',
            'Weekly KPI Governance & Looker Dashboards'
          ]
        }
      ]
    },
    process: {
      eyebrow: 'Engagement Model',
      title: 'How we work with your team',
      steps: [
        {
          num: '01',
          title: 'Operational & Data Diagnostic',
          desc: 'We audit your current software stack, financial flows, and commercial funnel to isolate the highest-leverage bottlenecks.'
        },
        {
          num: '02',
          title: 'Scoped Roadmap & Architecture',
          desc: 'You receive a concrete execution plan with clear deliverables, timelines, and measurable KPIs across technology, finance, or growth.'
        },
        {
          num: '03',
          title: 'Hands-On Build & Execution',
          desc: 'Our engineers, financial advisors, and commercial operators implement the systems alongside your team-not from the sidelines.'
        },
        {
          num: '04',
          title: 'Weekly Governance & Handover',
          desc: 'Weekly KPI reviews track live performance across dashboards and pipelines, ensuring full internal ownership as you scale.'
        }
      ]
    },
    faq: {
      eyebrow: 'Frequently Asked Questions',
      title: 'Common questions about our advisory & engineering services',
      items: [
        {
          open: true,
          q: 'Can we engage Nerva for a single area, such as AI development or cash flow advisory?',
          a: 'Yes. Each practice area can be activated independently based on your immediate priorities, or combined into a cross-functional engagement where software engineering, financial modeling, and commercial operations reinforce one another.'
        },
        {
          open: false,
          q: 'How do you structure deliverables and governance during a project?',
          a: 'Every engagement begins with a scoped diagnostic and a concrete deliverable roadmap. During execution, we hold weekly alignment meetings across leadership, marketing, sales, and technical stakeholders, backed by live KPI dashboards in Looker Studio, GA4, Search Console, and your CRM.'
        },
        {
          open: false,
          q: 'Do you only advise, or do you also build and operate the systems?',
          a: 'We execute hands-on. Whether that means shipping a bilingual web platform with full technical SEO, deploying AI agents and CRM automations, structuring cash flow forecasts, or managing inbound leads through closing, our team delivers working operational infrastructure.'
        },
        {
          open: false,
          q: 'What types of companies do you work with?',
          a: 'We work with ambitious micro-enterprises, growing SMEs, and multi-location businesses across sectors-helping founders and management teams modernize operations, protect margins, and scale into new markets.'
        }
      ]
    },
    cta: {
      titleLead: 'Ready to align technology, finance, and ',
      titleHighlight: 'commercial execution?',
      desc: 'Tell us where your biggest operational bottleneck sits and we will map a concrete plan.',
      button: 'Book a strategy session'
    }
  },
  it: {
    hero: {
      pill: 'Nerva Consulting & Engineering',
      titleLead: 'Un unico partner integrato per ',
      titleHighlight: 'software, finanza e crescita.',
      lead: 'Molte PMI sono costrette a coordinare software house scollegate, consulenti finanziari e agenzie marketing. Noi uniamo ingegneria AI e software enterprise, consulenza su cash flow aziendale ed esecuzione commerciale in un unico team operativo.',
      primaryCta: 'Prenota una consulenza',
      secondaryCta: 'Esplora le aree',
      strip: [
        { strong: 'Area 01', span: 'Infrastruttura Digitale, AI & Software' },
        { strong: 'Area 02', span: 'Finanza Aziendale & Cash Flow' },
        { strong: 'Area 03', span: 'Strategia di Mercato & Sales Ops' }
      ]
    },
    value: {
      eyebrow: 'Perché Nerva Consulting',
      title: 'Pensato per chi vuole esecuzione concreta, non slide',
      lead: 'Le scelte tecnologiche incidono sugli unit economics; la struttura finanziaria determina la velocità di acquisizione; la strategia commerciale definisce quale software serve davvero. Lavorare sulle tre discipline elimina i punti ciechi.',
      cards: [
        {
          icon: Cpu,
          title: 'Ingegneria in Produzione',
          desc: 'Dai siti bilingue orientati alla conversione e SEO tecnica fino ad agenti AI, CRM e applicazioni enterprise rilasciate in produzione.'
        },
        {
          icon: LineChart,
          title: 'Rigore Finanziario',
          desc: 'Ogni sviluppo tecnico e piano di espansione si basa su tutela della liquidità, efficienza dei costi e disciplina sul free cash flow.'
        },
        {
          icon: Compass,
          title: 'Responsabilità Commerciale',
          desc: 'Restiamo al tuo fianco dal dimensionamento del mercato e paid acquisition fino ad automazione CRM, qualificazione lead e chiusura.'
        }
      ]
    },
    areasSection: {
      eyebrow: 'Aree di Pratica',
      title: 'Tre discipline specialistiche sotto lo stesso tetto',
      lead: 'Attiva una singola linea di lavoro mirata oppure combina esecuzione tecnica, finanziaria e commerciale in un programma di crescita unificato.',
      prevAria: 'Area precedente',
      nextAria: 'Area successiva',
      dotsAria: 'Avanzamento aree di pratica',
      dotItemAria: (code, title) => `Vai a ${code}: ${title}`
    },
    practiceAreas: [
      {
        id: 'digital-ai',
        ctaLabel: 'Parla con il team di Digital, AI & Software',
        code: 'AREA 01',
        tab: '01 · Digital, AI & Software',
        badge: 'AI Systems, Software & Search',
        title: 'Infrastruttura Digitale, AI & Software su Misura',
        lead: 'Progettiamo, sviluppiamo e gestiamo la spina dorsale tecnica della tua azienda-combinando piattaforme web progettate per convertire, autorevolezza sui motori di ricerca, software enterprise e sistemi AI in produzione.',
        file: 'consulting-01-digital-ai.webp',
        pillars: [
          {
            heading: 'Sistemi AI, Agenti & Data Science',
            summary:
              'Porta intelligenza in produzione su operazioni clienti, flussi interni e decisioni direzionali.',
            points: [
              'AI enterprise e workflow agentici: agenti AI autonomi, chatbot conversazionali e voice agent in linguaggio naturale integrati con i tuoi strumenti interni',
              'Ingegneria prodotto e software AI: consulenza AI end-to-end, automazione workflow, pipeline AI generativa, modelli di machine learning e data science applicata',
              'Analytics avanzata e AI-powered: analytics vendite unificata, operational intelligence e pipeline di reportistica automatizzate'
            ]
          },
          {
            heading: 'Ingegneria Software Web, Mobile & Enterprise',
            summary:
              'Realizza prodotti digitali rapidi e scalabili e piattaforme interne costruite sul modo reale in cui lavorano i tuoi team.',
            points: [
              'UX/UI e product design orientato alla conversione: architettura dell’informazione, piattaforme web bilingue (IT/EN), landing page verticali e funnel di acquisizione lead',
              'Sviluppo software full-stack: applicazioni web, app mobile native/cross-platform, software enterprise e engineering outsourcing dedicato',
              'Sistemi operativi core e IT gestito: implementazione CRM, CMS e CMMS, cloud hosting, configurazione email istituzionali e consulenza/servizi IT continuativi'
            ]
          },
          {
            heading: 'SEO Tecnica, Autorevolezza di Ricerca & Presenza Locale',
            summary:
              'Intercetta domanda ad alta intenzione su canali di ricerca nazionali, internazionali e locali con precisione tecnica misurabile.',
            points: [
              'Architettura della domanda e keyword: clustering per intento commerciale, transazionale e informativo con roadmap prioritarie mappate su landing dedicate',
              'SEO tecnica e dati strutturati: ottimizzazione Core Web Vitals (LCP, INP, CLS), configurazione hreflang, sitemap, canonical e markup schema (LocalBusiness, BreadcrumbList)',
              'Digital PR e Local SEO: link outreach autorevole, ottimizzazione Google Business Profile, citazioni sulle mappe e flussi sistematici di raccolta recensioni'
            ]
          }
        ]
      },
      {
        id: 'corporate-finance',
        ctaLabel: 'Parla con il team di Corporate Finance & Cash Flow',
        code: 'AREA 02',
        tab: '02 · Corporate Finance & Cash Flow',
        badge: 'Cash Flow, Margins & Treasury',
        title: 'Consulenza Finanza Aziendale & Cash Flow',
        lead: 'Trasforma i dati contabili e bancari in controllo finanziario prospettico. Aiutiamo il management a proteggere la liquidità, eliminare le inefficienze di costo e prevedere la cassa con sicurezza.',
        file: 'consulting-02-finance.webp',
        pillars: [
          {
            heading: 'Gestione Liquidità & Controllo Capitale Circolante',
            summary:
              'Mantieni visibilità chiara sulle posizioni di cassa a breve e medio termine su ogni conto, società e scadenza.',
            points: [
              'Monitoraggio centralizzato della posizione di cassa tra conti bancari, scadenze fiscali, payroll e scadenze fornitori',
              'Allineamento delle tempistiche tra incassi e pagamenti per prevenire tensioni di liquidità prima che si manifestino',
              'Framework di governance della tesoreria pensati sia per PMI monomandato sia per gruppi multi-sede'
            ]
          },
          {
            heading: 'Ottimizzazione Costi & Budgeting Strutturato',
            summary:
              'Individua le dispersioni di margine tra contratti fornitori e costi operativi strutturando una responsabilità di budget rigorosa.',
            points: [
              'Audit granulare della spesa su fornitori, software ricorrenti e centri di costo operativi per risparmi immediati',
              'Framework di budgeting dipartimentale e aziendale con tracciamento puntuale degli scostamenti a consuntivo',
              'Analisi unit-economics e marginalità per linea di prodotto, fascia di servizio o sede operativa'
            ]
          },
          {
            heading: 'Ottimizzazione Free Cash Flow & Previsioni',
            summary:
              'Passa da una gestione reattiva a modelli di cash flow multi-scenario che sostengono una crescita autofinanziata.',
            points: [
              'Previsioni rolling di cash flow basate su stagionalità storica, impegni ricorrenti e conversione della pipeline',
              'Ottimizzazione dei flussi finanziari operativi per massimizzare la generazione di free cash flow',
              'Stress-test e simulazione di scenari per assunzioni, investimenti in capex e revisioni di prezzo'
            ]
          }
        ]
      },
      {
        id: 'market-commercial',
        ctaLabel: 'Parla con il team di Market Strategy & Sales Ops',
        code: 'AREA 03',
        tab: '03 · Market Strategy & Sales Ops',
        badge: 'Market Expansion & Revenue Ops',
        title: 'Strategia di Mercato, Operazioni Commerciali & Sales Enablement',
        lead: 'Dalla validazione di nuovi mercati e sedi fisiche alla gestione quotidiana della pipeline lead, costruiamo e operiamo il motore commerciale che trasforma la domanda in contratti firmati.',
        file: 'consulting-03-commercial.webp',
        pillars: [
          {
            heading: 'Market Intelligence, Espansione & Geomarketing',
            summary:
              'Fonda crescita strategica, allocazione del capitale ed espansione territoriale su evidenze quantitative e competitive.',
            points: [
              'Ricerche Customer-Problem-Solution (CPS), dimensionamento del mercato, modellazione ricavi, analisi SWOT e benchmark competitivo multivariato',
              'Segmentazione del bacino di utenza e buyer persona su variabili geografiche, demografiche, comportamentali e settoriali',
              'Supporto alle decisioni di espansione e investimento: studi di fattibilità per nuove aperture, selezione territori e analisi di geomarketing'
            ]
          },
          {
            heading: 'Acquisizione Multi-Canale, Community & Partnership B2B',
            summary:
              'Attiva ogni canale digitale, verticale e territoriale rilevante dove i potenziali clienti cercano e confrontano soluzioni.',
            points: [
              'Acquisizione a pagamento (Meta Ads), gestione marketplace verticali e directory B2B/B2C e commercializzazione mirata su community e social',
              'Attivazioni sul campo e presenza di settore: fiere, open day, eventi di networking locale e presidio promozionale in loco',
              'Partnership strategiche e bundling a valore aggiunto: negoziazione di accordi di co-marketing con associazioni di categoria, intermediari e partner locali'
            ]
          },
          {
            heading: 'Sales Operations CRM & Governance KPI',
            summary:
              'Evita che le opportunità in ingresso si fermino-combinando workflow CRM automatizzati, follow-up umano rapido e reporting settimanale.',
            points: [
              'Architettura e automazione CRM: instradamento in orario e fuori orario, sequenze email commerciali, checklist documentali e follow-up automatici a 7 giorni',
              'Sales enablement operativo: qualificazione telefonica ed email dei lead entro 24 ore e supporto end-to-end fino alla chiusura',
              'Allineamento settimanale e analytics unificata: monitoraggio direzionale su Google Search Console, GA4, Google Business Profile, PageSpeed, CRM e Looker Studio'
            ]
          }
        ]
      }
    ],
    matrix: {
      eyebrow: 'Matrice Completa delle Capacità',
      title: 'Copertura operativa end-to-end',
      cols: [
        {
          icon: Layers,
          title: 'Digital, AI & Software',
          items: [
            'Sviluppo AI Enterprise & Agentica',
            'Chatbot AI, Voice Agent & Automazione',
            'AI Generativa, ML & Data Science',
            'Ingegneria App Web, Mobile & Enterprise',
            'UX/UI & Product Design',
            'Consulenza Software & IT / Managed IT',
            'Implementazione CRM, CMS & CMMS',
            'SEO Tecnica, Local SEO & AI Analytics'
          ]
        },
        {
          icon: ShieldCheck,
          title: 'Corporate Finance & Cash Flow',
          items: [
            'Gestione Liquidità & Tesoreria',
            'Ottimizzazione Costi Operativi & Fornitori',
            'Budgeting Dipartimentale & Aziendale',
            'Ottimizzazione Free Cash Flow (FCF)',
            'Previsioni Cash Flow Multi-Scenario',
            'Diagnosi Capitale Circolante & Margini'
          ]
        },
        {
          icon: BarChart3,
          title: 'Market Strategy & Sales Ops',
          items: [
            'Studi CPS, SWOT & Benchmark Competitor',
            'Analisi Bacino Multivariato & Persona',
            'Investimenti, Espansione & Geomarketing',
            'Paid Ads, Marketplace & Community Ops',
            'Fiere, Open Day & Attivazioni sul Campo',
            'Partnership B2B & Bundling a Valore',
            'Automazione CRM & Chiusura Lead Inbound',
            'Governance KPI Settimanale & Dashboard Looker'
          ]
        }
      ]
    },
    process: {
      eyebrow: 'Modello di Collaborazione',
      title: 'Come lavoriamo con il tuo team',
      steps: [
        {
          num: '01',
          title: 'Diagnostica Operativa & Dati',
          desc: 'Analizziamo stack software, flussi finanziari e funnel commerciale per isolare i colli di bottiglia a maggior impatto.'
        },
        {
          num: '02',
          title: 'Roadmap Definita & Architettura',
          desc: 'Ricevi un piano esecutivo concreto con deliverable chiari, tempistiche e KPI misurabili su tecnologia, finanza o crescita.'
        },
        {
          num: '03',
          title: 'Sviluppo Operativo & Esecuzione',
          desc: 'I nostri ingegneri, consulenti finanziari e operatori commerciali implementano i sistemi insieme al tuo team-non a distanza.'
        },
        {
          num: '04',
          title: 'Governance Settimanale & Handover',
          desc: 'Revisioni KPI settimanali monitorano le performance live su dashboard e pipeline, garantendo piena autonomia interna nella crescita.'
        }
      ]
    },
    faq: {
      eyebrow: 'Domande Frequenti',
      title: 'Domande comuni sui nostri servizi di consulenza e ingegneria',
      items: [
        {
          open: true,
          q: 'Possiamo attivare Nerva per una singola area, come sviluppo AI o consulenza cash flow?',
          a: 'Sì. Ogni area di pratica può essere attivata in modo indipendente in base alle priorità immediate, oppure combinata in un incarico trasversale in cui ingegneria software, modellazione finanziaria e operazioni commerciali si rafforzano a vicenda.'
        },
        {
          open: false,
          q: 'Come strutturate deliverable e governance durante un progetto?',
          a: 'Ogni percorso inizia con una diagnostica perimetrata e una roadmap di deliverable concreta. Durante l’esecuzione teniamo incontri settimanali di allineamento tra direzione, marketing, vendite e area tecnica, supportati da dashboard KPI live su Looker Studio, GA4, Search Console e CRM.'
        },
        {
          open: false,
          q: 'Vi limitate alla consulenza o sviluppate e gestite anche i sistemi?',
          a: 'Eseguiamo in prima persona. Che si tratti di rilasciare una piattaforma web bilingue con SEO tecnica completa, attivare agenti AI e automazioni CRM, strutturare previsioni di cash flow o gestire i lead in ingresso fino alla chiusura, forniamo infrastruttura operativa funzionante.'
        },
        {
          open: false,
          q: 'Con quali tipologie di aziende lavorate?',
          a: 'Collaboriamo con microimprese ambiziose, PMI in crescita e realtà multi-sede in diversi settori-aiutando founder e management a modernizzare i processi, proteggere i margini e scalare su nuovi mercati.'
        }
      ]
    },
    cta: {
      titleLead: 'Pronto ad allineare tecnologia, finanza ed ',
      titleHighlight: 'esecuzione commerciale?',
      desc: 'Raccontaci dov’è il tuo principale collo di bottiglia operativo e definiremo un piano concreto.',
      button: 'Prenota una sessione strategica'
    }
  },
  pt: {
    hero: {
      pill: 'Nerva Consulting & Engineering',
      titleLead: 'Um parceiro integrado para ',
      titleHighlight: 'software, finanças e crescimento.',
      lead: 'Muitas PME são obrigadas a coordenar equipas de desenvolvimento desconexas, consultores financeiros e agências de marketing. Reunimos engenharia de IA e software empresarial, consultoria de cash flow e execução comercial numa única equipa operacional.',
      primaryCta: 'Agendar uma consulta',
      secondaryCta: 'Explorar áreas de prática',
      strip: [
        { strong: 'Área 01', span: 'Infraestrutura Digital, IA & Software' },
        { strong: 'Área 02', span: 'Finanças Empresariais & Cash Flow' },
        { strong: 'Área 03', span: 'Estratégia de Mercado & Sales Ops' }
      ]
    },
    value: {
      eyebrow: 'Porquê a Nerva Consulting',
      title: 'Feito para gestores que querem execução, não apresentações',
      lead: 'As decisões tecnológicas afetam os unit economics; a estrutura financeira determina a velocidade de aquisição; a estratégia comercial define o software de que realmente precisa. Atuar nas três frentes elimina pontos cegos.',
      cards: [
        {
          icon: Cpu,
          title: 'Engenharia em Produção',
          desc: 'De sites bilingues focados na conversão e SEO técnico a agentes de IA, CRM e aplicações empresariais em produção.'
        },
        {
          icon: LineChart,
          title: 'Rigor Financeiro',
          desc: 'Cada projeto técnico e plano de expansão assenta na proteção da liquidez, eficiência de custos e disciplina de free cash flow.'
        },
        {
          icon: Compass,
          title: 'Responsabilidade Comercial',
          desc: 'Acompanhamos desde o dimensionamento de mercado e aquisição paga até à automação de CRM, qualificação de leads e fecho.'
        }
      ]
    },
    areasSection: {
      eyebrow: 'Áreas de Prática',
      title: 'Três disciplinas especializadas sob o mesmo teto',
      lead: 'Contrate uma frente focada ou combine execução técnica, financeira e comercial num programa de crescimento unificado.',
      prevAria: 'Área de prática anterior',
      nextAria: 'Próxima área de prática',
      dotsAria: 'Progresso das áreas de prática',
      dotItemAria: (code, title) => `Ir para ${code}: ${title}`
    },
    practiceAreas: [
      {
        id: 'digital-ai',
        ctaLabel: 'Falar com a equipa de Digital, IA & Software',
        code: 'ÁREA 01',
        tab: '01 · Digital, IA & Software',
        badge: 'Sistemas de IA, Software & Pesquisa',
        title: 'Infraestrutura Digital, IA & Software à Medida',
        lead: 'Concebe­mos, desenvolvemos e gerimos a base técnica da sua empresa-combinando plataformas web orientadas à conversão, autoridade de pesquisa, software empresarial e sistemas de IA em produção.',
        file: 'consulting-01-digital-ai.webp',
        pillars: [
          {
            heading: 'Sistemas de IA, Agentes & Data Science',
            summary:
              'Implemente inteligência em produção nas operações de clientes, fluxos internos e decisão executiva.',
            points: [
              'IA empresarial e fluxos agênticos: agentes de IA autónomos, chatbots conversacionais e agentes de voz em linguagem natural integrados nas suas ferramentas internas',
              'Engenharia de produto e software com IA: consultoria de IA end-to-end, automação de fluxos, pipelines de IA generativa, modelos de machine learning e data science aplicada',
              'Analytics avançada e orientada por IA: analytics de vendas unificada, operational intelligence e pipelines automatizados de reporte'
            ]
          },
          {
            heading: 'Engenharia de Software Web, Mobile & Empresarial',
            summary:
              'Construa produtos digitais rápidos e escaláveis e plataformas internas adaptadas à forma como as suas equipas trabalham.',
            points: [
              'UX/UI e product design focado na conversão: arquitetura de informação, plataformas web bilingues (IT/EN), landing pages verticais e funis de captação de leads',
              'Entrega de software full-stack: aplicações web, apps mobile nativas/cross-platform, software empresarial e outsourcing de engenharia dedicado',
              'Sistemas operacionais core e IT gerido: implementação de CRM, CMS e CMMS, cloud hosting, configuração de email institucional e consultoria/serviços IT contínuos'
            ]
          },
          {
            heading: 'SEO Técnico, Autoridade de Pesquisa & Presença Local',
            summary:
              'Capte procura de elevada intenção em canais de pesquisa nacionais, internacionais e locais com precisão técnica mensurável.',
            points: [
              'Arquitetura de procura e palavras-chave: clustering por intenção comercial, transacional e informacional com roadmaps prioritários mapeados para landing pages',
              'SEO técnico e dados estruturados: otimização de Core Web Vitals (LCP, INP, CLS), configuração hreflang, sitemaps, canonicals e schema markup (LocalBusiness, BreadcrumbList)',
              'Digital PR e Local SEO: link outreach de autoridade, otimização do Google Business Profile, citações em mapas e fluxos sistemáticos de geração de avaliações'
            ]
          }
        ]
      },
      {
        id: 'corporate-finance',
        ctaLabel: 'Falar com a equipa de Finanças Empresariais & Cash Flow',
        code: 'ÁREA 02',
        tab: '02 · Finanças Empresariais & Cash Flow',
        badge: 'Cash Flow, Margins & Treasury',
        title: 'Consultoria de Finanças Empresariais & Cash Flow',
        lead: 'Transforme dados contabilísticos e bancários em controlo financeiro previsional. Ajudamos a liderança a proteger a liquidez, eliminar ineficiências de custos e prever o caixa com confiança.',
        file: 'consulting-02-finance.webp',
        pillars: [
          {
            heading: 'Gestão de Liquidez & Controlo de Fundo de Maneio',
            summary:
              'Mantenha visibilidade clara sobre as posições de caixa a curto e médio prazo em cada conta, entidade e obrigação.',
            points: [
              'Monitorização centralizada da posição de caixa entre contas bancárias, calendário fiscal, processamento salarial e vencimentos de fornecedores',
              'Alinhamento de prazos entre recebimentos e pagamentos para prevenir estrangulamentos de liquidez antes de ocorrerem',
              'Estruturas de governação de tesouraria para PME de entidade única bem como grupos multi-localização'
            ]
          },
          {
            heading: 'Otimização de Custos & Orçamentação Estruturada',
            summary:
              'Identifique fugas de margem em contratos de fornecedores e custos operacionais estabelecendo responsabilidade orçamental rigorosa.',
            points: [
              'Auditorias granulares de gastos em fornecedores, software recorrente e centros de custo operacionais para poupanças imediatas',
              'Modelos de orçamentação departamental e global com acompanhamento claro de desvios face ao realizado',
              'Diagnóstico de unit-economics e margens por linha de produto, nível de serviço ou unidade operacional'
            ]
          },
          {
            heading: 'Otimização de Free Cash Flow & Previsões',
            summary:
              'Passe de uma abordagem reativa para modelação de cash flow multi-cenário que sustente um crescimento autofinanciado.',
            points: [
              'Previsões rolling de cash flow baseadas em sazonalidade histórica, compromissos recorrentes e conversão de pipeline',
              'Otimização dos fluxos financeiros operacionais para maximizar a geração de free cash flow',
              'Testes de esforço e planeamento de cenários para contratações, capex e ajustamentos de preço'
            ]
          }
        ]
      },
      {
        id: 'market-commercial',
        ctaLabel: 'Falar com a equipa de Estratégia de Mercado & Sales Ops',
        code: 'ÁREA 03',
        tab: '03 · Estratégia de Mercado & Sales Ops',
        badge: 'Market Expansion & Revenue Ops',
        title: 'Estratégia de Mercado, Operações Comerciais & Sales Enablement',
        lead: 'Da validação de novos mercados e localizações físicas à gestão diária de pipelines de leads, construímos e operamos o motor comercial que converte procura em contratos assinados.',
        file: 'consulting-03-commercial.webp',
        pillars: [
          {
            heading: 'Market Intelligence, Expansão & Geomarketing',
            summary:
              'Sustente o crescimento estratégico, a alocação de capital e a expansão territorial com evidência quantitativa e competitiva.',
            points: [
              'Estudos Customer-Problem-Solution (CPS), dimensionamento de mercado, modelação de receitas, diagnóstico SWOT e benchmark competitivo multivariado',
              'Segmentação de área de influência e buyer persona por variáveis geográficas, demográficas, comportamentais e setoriais',
              'Apoio à decisão de expansão e investimento: modelação de viabilidade para novas aberturas, seleção de territórios e análise de geomarketing'
            ]
          },
          {
            heading: 'Aquisição Multi-Canal, Comunidade & Parcerias B2B',
            summary:
              'Ative cada canal digital, vertical e territorial relevante onde os seus clientes-alvo pesquisam e comparam soluções.',
            points: [
              'Aquisição paga (Meta Ads), gestão de marketplaces verticais e diretórios B2B/B2C e comercialização direcionada em comunidades e redes sociais',
              'Ativações no terreno e presença setorial: feiras, open days, eventos de networking local e execução promocional presencial',
              'Parcerias estratégicas e bundling de valor acrescentado: negociação de acordos de co-marketing com associações setoriais, intermediários e parceiros locais'
            ]
          },
          {
            heading: 'Sales Operations de CRM & Governação de KPIs',
            summary:
              'Evite que oportunidades de entrada estagnem-combinando fluxos automatizados no CRM, acompanhamento humano rápido e reporte semanal.',
            points: [
              'Arquitetura e automação de CRM: encaminhamento em horário laboral e fora de horas, sequências de email comerciais, checklists documentais e follow-up automático em 7 dias',
              'Sales enablement operacional: qualificação de leads por telefone e email em 24 horas e acompanhamento ponta a ponta até ao fecho',
              'Alinhamento semanal e analytics unificada: acompanhamento executivo no Google Search Console, GA4, Google Business Profile, PageSpeed, CRM e Looker Studio'
            ]
          }
        ]
      }
    ],
    matrix: {
      eyebrow: 'Matriz Completa de Capacidades',
      title: 'Cobertura operacional ponta a ponta',
      cols: [
        {
          icon: Layers,
          title: 'Digital, IA & Software',
          items: [
            'Desenvolvimento de IA Empresarial & Agêntica',
            'Chatbots de IA, Agentes de Voz & Automação',
            'IA Generativa, ML & Data Science',
            'Engenharia de Apps Web, Mobile & Empresariais',
            'UX/UI & Product Design',
            'Consultoria de Software & IT / Managed IT',
            'Implementação de CRM, CMS & CMMS',
            'SEO Técnico, Local SEO & AI Analytics'
          ]
        },
        {
          icon: ShieldCheck,
          title: 'Finanças Empresariais & Cash Flow',
          items: [
            'Gestão de Liquidez & Tesouraria',
            'Otimização de Custos Operacionais & Fornecedores',
            'Orçamentação Departamental & Global',
            'Otimização de Free Cash Flow (FCF)',
            'Previsão de Cash Flow Multi-Cenário',
            'Diagnóstico de Fundo de Maneio & Margens'
          ]
        },
        {
          icon: BarChart3,
          title: 'Estratégia de Mercado & Sales Ops',
          items: [
            'Estudos CPS, SWOT & Benchmarks de Concorrência',
            'Análise Multivariada de Área & Persona',
            'Investimento, Expansão & Geomarketing',
            'Paid Ads, Marketplaces & Operações de Comunidade',
            'Feiras, Open Days & Ativações no Terreno',
            'Parcerias B2B & Bundling de Valor Acrescentado',
            'Automação de CRM & Fecho de Leads Inbound',
            'Governação Semanal de KPIs & Dashboards Looker'
          ]
        }
      ]
    },
    process: {
      eyebrow: 'Modelo de Colaboração',
      title: 'Como trabalhamos com a sua equipa',
      steps: [
        {
          num: '01',
          title: 'Diagnóstico Operacional & de Dados',
          desc: 'Auditamos o stack de software, fluxos financeiros e funil comercial para isolar os estrangulamentos de maior impacto.'
        },
        {
          num: '02',
          title: 'Roadmap Definido & Arquitetura',
          desc: 'Recebe um plano de execução concreto com entregáveis claros, prazos e KPIs mensuráveis em tecnologia, finanças ou crescimento.'
        },
        {
          num: '03',
          title: 'Construção & Execução no Terreno',
          desc: 'Os nossos engenheiros, consultores financeiros e operadores comerciais implementam os sistemas com a sua equipa-não à distância.'
        },
        {
          num: '04',
          title: 'Governação Semanal & Transição',
          desc: 'Revisões semanais de KPIs acompanham a performance ao vivo em dashboards e pipelines, garantindo autonomia interna à medida que escala.'
        }
      ]
    },
    faq: {
      eyebrow: 'Perguntas Frequentes',
      title: 'Dúvidas comuns sobre os nossos serviços de consultoria e engenharia',
      items: [
        {
          open: true,
          q: 'Podemos contratar a Nerva apenas para uma área, como desenvolvimento de IA ou consultoria de cash flow?',
          a: 'Sim. Cada área de prática pode ser ativada de forma independente de acordo com as suas prioridades imediatas, ou combinada num acompanhamento multifuncional onde engenharia de software, modelação financeira e operações comerciais se reforçam mutuamente.'
        },
        {
          open: false,
          q: 'Como estruturam os entregáveis e a governação durante um projeto?',
          a: 'Cada acompanhamento começa com um diagnóstico delimitado e um roadmap concreto de entregáveis. Durante a execução realizamos reuniões semanais de alinhamento entre liderança, marketing, vendas e equipa técnica, apoiadas por dashboards de KPI ao vivo no Looker Studio, GA4, Search Console e CRM.'
        },
        {
          open: false,
          q: 'Apenas aconselham ou também constroem e operam os sistemas?',
          a: 'Executamos no terreno. Seja lançar uma plataforma web bilingue com SEO técnico completo, implementar agentes de IA e automações de CRM, estruturar previsões de cash flow ou gerir leads inbound até ao fecho, a nossa equipa entrega infraestrutura operacional a funcionar.'
        },
        {
          open: false,
          q: 'Com que tipos de empresas trabalham?',
          a: 'Trabalhamos com microempresas ambiciosas, PME em crescimento e negócios multi-localização de vários setores-ajudando fundadores e equipas de gestão a modernizar operações, proteger margens e escalar para novos mercados.'
        }
      ]
    },
    cta: {
      titleLead: 'Pronto para alinhar tecnologia, finanças e ',
      titleHighlight: 'execução comercial?',
      desc: 'Diga-nos onde está o seu maior estrangulamento operacional e traçaremos um plano concreto.',
      button: 'Agendar uma sessão estratégica'
    }
  }
};

export default function ConsultingPage() {
  const { lang } = useSite();
  const copy = CONSULTING_COPY[lang] || CONSULTING_COPY.en;
  const [activeArea, setActiveArea] = useState(0);
  const current = copy.practiceAreas[activeArea] || copy.practiceAreas[0];

  return (
    <main className="cns-page">
      <section className="cns-hero">
        <div className="cns-hero-copy">
          <span className="cns-pill">{copy.hero.pill}</span>
          <h1>
            {copy.hero.titleLead}
            <span>{copy.hero.titleHighlight}</span>
          </h1>
          <p>{copy.hero.lead}</p>
          <div className="cns-hero-actions">
            <Link className="button primary cns-btn-white" href="/how-it-works/">
              {copy.hero.primaryCta} <ArrowRight size={18} />
            </Link>
            <a className="button cns-btn-navy" href="#areas">
              {copy.hero.secondaryCta}
            </a>
          </div>
          <div className="cns-hero-strip">
            {copy.hero.strip.map((item) => (
              <div key={item.strong}>
                <strong>{item.strong}</strong>
                <span>{item.span}</span>
              </div>
            ))}
          </div>
        </div>
        <Slot
          file="consulting-00-hero.webp"
          alt="Operational growth analytics"
          loading="eager"
        />
      </section>

      <section className="cns-value">
        <div className="cns-section-head">
          <p className="cns-eyebrow">{copy.value.eyebrow}</p>
          <h2>{copy.value.title}</h2>
          <p>{copy.value.lead}</p>
        </div>

        <div className="cns-value-grid">
          {copy.value.cards.map((card) => {
            const Icon = card.icon;
            return (
              <article className="cns-value-card" key={card.title}>
                <Icon size={22} />
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="cns-areas" id="areas">
        <div className="cns-section-head">
          <p className="cns-eyebrow">{copy.areasSection.eyebrow}</p>
          <h2>{copy.areasSection.title}</h2>
          <p>{copy.areasSection.lead}</p>
        </div>

        <div className="cns-tabs" role="tablist">
          {copy.practiceAreas.map((area, idx) => {
            const parts = area.tab.split('·');
            const rawNum =
              (parts[0] || String(idx + 1)).trim().replace(/^0+/, '') || String(idx + 1);
            const titleLabel = parts.slice(1).join('·').trim() || area.tab;
            return (
              <button
                key={area.id}
                type="button"
                role="tab"
                aria-selected={activeArea === idx}
                className={`cns-tab ${activeArea === idx ? 'is-active' : ''}`}
                onClick={() => setActiveArea(idx)}
              >
                <span className="cns-tab-num">{rawNum}</span>
                <span>{titleLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="cns-carousel-wrap">
          <button
            type="button"
            className="cns-step-arrow cns-step-prev"
            aria-label={copy.areasSection.prevAria}
            onClick={() =>
              setActiveArea(
                (prev) => (prev - 1 + copy.practiceAreas.length) % copy.practiceAreas.length
              )
            }
          >
            &lsaquo;
          </button>

          <div className="cns-area-showcase">
            <div className="cns-area-top">
              <div className="cns-area-intro">
                <span className="cns-area-badge">{current.badge}</span>
                <h3>{current.title}</h3>
                <p>{current.lead}</p>
                <Link className="button dark" href="/how-it-works/">
                  {current.ctaLabel}
                </Link>
              </div>
              <div className="img-slot">
                <span>public/assets/images/{current.file}</span>
              </div>
            </div>

            <div className="cns-pillars-grid">
              {current.pillars.map((pillar) => (
                <article className="cns-pillar-card" key={pillar.heading}>
                  <h4>{pillar.heading}</h4>
                  <p className="cns-pillar-summary">{pillar.summary}</p>
                  <ul className="cns-point-list">
                    {pillar.points.map((pt) => (
                      <li key={pt}>
                        <CheckCircle2 size={17} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="cns-step-arrow cns-step-next"
            aria-label={copy.areasSection.nextAria}
            onClick={() => setActiveArea((prev) => (prev + 1) % copy.practiceAreas.length)}
          >
            &rsaquo;
          </button>
        </div>

        <div className="cns-step-dots" role="group" aria-label={copy.areasSection.dotsAria}>
          {copy.practiceAreas.map((area, idx) => (
            <button
              key={area.id}
              type="button"
              aria-label={copy.areasSection.dotItemAria(area.code, area.title)}
              aria-pressed={activeArea === idx}
              className={`cns-step-dot ${activeArea === idx ? 'is-active' : ''}`}
              onClick={() => setActiveArea(idx)}
            />
          ))}
        </div>
      </section>

      <section className="cns-overview-matrix">
        <div className="cns-section-head">
          <p className="cns-eyebrow">{copy.matrix.eyebrow}</p>
          <h2>{copy.matrix.title}</h2>
        </div>

        <div className="cns-matrix-grid">
          {copy.matrix.cols.map((col) => {
            const Icon = col.icon;
            return (
              <div className="cns-matrix-col" key={col.title}>
                <div className="cns-matrix-head">
                  <Icon size={18} />
                  <span>{col.title}</span>
                </div>
                <ul>
                  {col.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="cns-process">
        <div className="cns-section-head">
          <p className="cns-eyebrow">{copy.process.eyebrow}</p>
          <h2>{copy.process.title}</h2>
        </div>
        <div className="cns-process-grid">
          {copy.process.steps.map((step) => (
            <article className="cns-process-card" key={step.num}>
              <span className="cns-step-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="p-faq">
        <p className="p-eyebrow">{copy.faq.eyebrow}</p>
        <h2>{copy.faq.title}</h2>
        {copy.faq.items.map((item) => (
          <details key={item.q} open={item.open || undefined}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </section>

      <section className="p-cta">
        <h2>
          {copy.cta.titleLead}
          <span>{copy.cta.titleHighlight}</span>
        </h2>
        <p>{copy.cta.desc}</p>
        <Link className="button primary" href="/how-it-works/">
          {copy.cta.button}
        </Link>
      </section>
    </main>
  );
}
