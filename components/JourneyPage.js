'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, LineChart, Cpu, Compass } from 'lucide-react';
import { useSite } from './SiteProvider';

function Slot({ file }) {
  return (
    <div className="img-slot">
      <span>public/assets/images/{file}</span>
    </div>
  );
}

const COPY = {
  en: {
    heroPill: 'The Nerva journey',
    heroTitleLead: 'Start with €9/mo software.',
    heroTitleHighlight: 'Scale with tailored execution.',
    heroDesc:
      'Most companies are forced to choose between rigid off-the-shelf SaaS and overpriced consulting retainers. The Nerva Journey gives you an instant operational backbone first—then layers custom AI, financial strategy, and commercial execution directly onto your live data.',
    heroPrimaryCta: 'Get started',
    heroSecondaryCta: 'Explore the 4 stages',
    heroMetrics: [
      { value: '€9 / mo', label: 'Micro-enterprises (<€1M)' },
      { value: '€99 / mo', label: 'Growing SMEs (>€1M)' },
      { value: '3-in-1', label: 'Tech, Finance & Growth' }
    ],
    thesisEyebrow: 'Our methodology',
    thesisTitle: 'Why software comes before consulting',
    thesisDesc:
      'Buying a complex ERP before structuring your processes wastes capital. Hiring consultants before centralizing your numbers produces theory. By anchoring your business on Nerva first, every custom build, financial intervention, and growth campaign is driven by real operational data.',
    pillars: [
      {
        icon: Cpu,
        tag: 'Pillar 01',
        title: 'Digital Infrastructure, AI & Custom Software',
        desc: 'From high-converting web platforms and technical SEO to custom AI agents, voice/chat automation, CRM setups, and bespoke enterprise software engineered around your workflow.'
      },
      {
        icon: LineChart,
        tag: 'Pillar 02',
        title: 'Corporate Finance & Cash Flow Advisory',
        desc: 'Turn raw Nerva accounting and banking data into executive decisions: liquidity management, cost reduction, zero-based budgeting, and multi-scenario free cash flow forecasting.'
      },
      {
        icon: Compass,
        tag: 'Pillar 03',
        title: 'Market Strategy & Commercial Operations',
        desc: 'End-to-end revenue execution: customer & competitor intelligence, multi-channel lead generation, B2B partnerships, inbound CRM sales ops, and expansion/geomarketing analysis.'
      }
    ],
    pillarsCta: 'Explore our full Consulting & Custom Development capabilities',
    roadmapEyebrow: 'Step-by-step progression',
    roadmapTitle: 'How the Nerva Journey works',
    roadmapDesc:
      'Move at your own pace—use Nerva purely as a self-serve platform, or activate custom engineering and advisory at any stage.',
    prevAria: 'Previous stage',
    nextAria: 'Next stage',
    dotsAria: 'Stage progress',
    goToStageAria: (step, tab) => `Go to stage ${step}: ${tab}`,
    stagePrimaryCta: 'Get started',
    stageSecondaryCta: 'View plans',
    journeyStages: [
      {
        id: 'foundation',
        step: '01',
        tab: 'Core Platform',
        badge: 'Starting from €9/month',
        title: 'Centralize operations in minutes—not months',
        desc: 'Start with Nerva’s core treasury, invoicing, and cash-flow platform at a fraction of traditional ERP costs (€9/mo for micro-enterprises under €1M, €99/mo for SMEs over €1M). Connect your accounts, automate reconciliation, and establish a single source of truth immediately.',
        deliverables: [
          'Live multi-bank treasury, invoicing, and deadline tracking out of the box',
          'Zero setup friction: operational on day one without internal engineering overhead',
          'Clean, structured financial and operational data ready for decision-making'
        ],
        file: 'journey-01-foundation.png'
      },
      {
        id: 'diagnostic',
        step: '02',
        tab: 'Data Diagnostic',
        badge: 'Bottleneck & margin audit',
        title: 'Let your real numbers reveal what to fix next',
        desc: 'Generic consultants guess; Nerva reads your live cash flows, cost structures, and acquisition funnels. Once your baseline runs on Nerva, we identify where liquidity is trapped, which workflows waste hours, and where commercial conversion drops off.',
        deliverables: [
          'Cash-flow, cost-structure, and unit-economics diagnostic directly from live data',
          'Technical audit of manual processes, disconnected tools, and AI automation gaps',
          'Prioritized roadmap ranked by immediate ROI and payback period'
        ],
        file: 'journey-02-diagnostic.png'
      },
      {
        id: 'execution',
        step: '03',
        tab: 'Custom Execution',
        badge: 'Bespoke engineering & advisory',
        title: 'Build only the custom systems and strategy you actually need',
        desc: 'When standard software reaches its limit, our team steps in to build and execute on top of Nerva—combining custom software/AI development, hands-on financial optimization, and full-funnel commercial operations under one roof.',
        deliverables: [
          'Custom AI agents, internal web/mobile apps, ERP/CRM integrations, and technical SEO',
          'Liquidity management, cost optimization, budgeting, and free cash flow forecasting',
          'Go-to-market execution, paid acquisition, B2B partnerships, and CRM sales pipelines'
        ],
        file: 'journey-03-execution.png'
      },
      {
        id: 'governance',
        step: '04',
        tab: 'Continuous Scale',
        badge: 'KPI governance & expansion',
        title: 'Scale across locations, markets, and product lines with control',
        desc: 'As your company grows into new markets or multi-entity operations, Nerva evolves with you. Weekly KPI alignment, custom executive dashboards, and ongoing technical and financial iterations ensure growth never breaks your margins.',
        deliverables: [
          'Weekly executive alignment across finance, marketing, sales, and engineering',
          'Unified reporting stack (Nerva Treasury + GA4 + Search Console + CRM + Looker Studio)',
          'Expansion readiness: new market entry, geomarketing, and capital allocation modeling'
        ],
        file: 'journey-04-governance.png'
      }
    ],
    compareEyebrow: 'The difference',
    compareTitle: 'Built to outperform agencies and rigid ERPs',
    compareDesc:
      'Get the immediate utility of modern financial software with the execution power of an embedded technical, financial, and commercial team.',
    colNerva: 'The Nerva Journey',
    colConsulting: 'Traditional Consulting',
    colSaas: 'Standalone SaaS / ERP',
    comparisonRows: [
      {
        criterion: 'Entry cost & speed',
        nerva: '€9–€99/mo live SaaS on day one; pay for custom work only when ROI is clear',
        consulting: '€10k+ upfront retainers before seeing a single working tool',
        saas: 'Rigid features; expensive custom tiers or complex ERP migrations'
      },
      {
        criterion: 'Data & context',
        nerva: 'Advisory and custom builds sit directly on top of your live Nerva financial data',
        consulting: 'Disconnected slide decks built from static, outdated exports',
        saas: 'Gives you raw charts, but leaves you alone to interpret and act on them'
      },
      {
        criterion: 'Customization',
        nerva: 'Modular AI agents, integrations, CRM, and workflows tailored to your exact bottleneck',
        consulting: 'Everything built from scratch—slow to ship and expensive to maintain',
        saas: 'One-size-fits-all; forces your team to adapt to software limitations'
      },
      {
        criterion: 'Execution scope',
        nerva: 'Unified Software + Finance + Go-to-Market execution from one partner',
        consulting: 'Siloed vendors (dev shop vs. CFO advisor vs. marketing agency)',
        saas: 'Software license only—zero operational or strategic execution'
      }
    ],
    faqEyebrow: 'Frequently asked questions',
    faqTitle: 'Questions about the Nerva Journey',
    faqs: [
      {
        open: true,
        q: 'Do I have to buy consulting to use Nerva?',
        a: 'No. You can use Nerva purely as a standalone SaaS platform starting at €9/month (for companies under €1M in revenue) or €99/month (for SMEs over €1M). Custom engineering, financial advisory, and commercial execution are completely modular and activated only if and when you want hands-on support.'
      },
      {
        open: false,
        q: 'Why is the Nerva software priced so competitively compared to legacy ERPs?',
        a: 'Modern AI-assisted engineering allows us to deliver core treasury, invoicing, and cash-flow software without bloated legacy overhead. Rather than locking you into €350+/month licenses before proving value, we make the platform accessible to every SME and partner with you on high-impact custom projects as you scale.'
      },
      {
        open: false,
        q: 'What kind of custom projects can you build on top of Nerva?',
        a: 'Everything across three integrated areas: (1) Digital & AI Infrastructure—custom AI agents, web/mobile apps, CRM implementations, integrations, and technical SEO; (2) Financial Advisory—cash-flow forecasting, liquidity management, budgeting, and cost optimization; (3) Commercial Operations—go-to-market strategy, paid acquisition, B2B partnerships, and expansion/geomarketing analysis.'
      },
      {
        open: false,
        q: 'Can you work with multi-entity or multi-location businesses?',
        a: 'Yes. Nerva supports multi-company and multi-venue structures with consolidated visibility, custom permissions, and tailored reporting across every entity.'
      }
    ],
    finalTitleLead: 'Free up time for your business',
    finalTitleHighlight: 'with AI',
    finalDesc: 'Request a free trial with no commitment.',
    finalCta: 'Get started'
  },
  it: {
    heroPill: 'Il percorso Nerva',
    heroTitleLead: 'Parti dal software.',
    heroTitleHighlight: 'Scala con l’esecuzione su misura.',
    heroDesc:
      'Il percorso Nerva ti dà subito una base operativa chiara per cassa, fatture e scadenze, e aggiunge sviluppo AI, finanza e strategia commerciale direttamente sui tuoi dati reali solo quando ti serve.',
    heroPrimaryCta: 'Prova ora',
    heroSecondaryCta: 'Scopri le 4 fasi',
    heroMetrics: [
      { value: '€9 / mese', label: 'Aziende neo costituite' },
      { value: '€19–€99 / mese', label: 'Micro-imprese e PMI' },
      { value: '3 ambiti', label: 'Tech, Finanza e Crescita' }
    ],
    thesisEyebrow: 'Il nostro metodo',
    thesisTitle: 'Perché il software viene prima della consulenza',
    thesisDesc:
      'Avviare un ERP complesso prima di ordinare i processi fa perdere tempo e risorse. Centralizzando prima i numeri su Nerva, ogni intervento tecnico, finanziario o commerciale nasce da dati concreti.',
    pillars: [
      {
        icon: Cpu,
        tag: 'Pillar 01',
        title: 'Infrastruttura digitale, AI e software su misura',
        desc: 'Dalle piattaforme web orientate alla conversione e SEO tecnica fino ad agenti AI su misura, automazioni vocali/chat, configurazione CRM e software dedicati progettati sui tuoi flussi.'
      },
      {
        icon: LineChart,
        tag: 'Pillar 02',
        title: 'Finanza aziendale e gestione dei flussi di cassa',
        desc: 'Trasforma i dati contabili e bancari su Nerva in decisioni operative: gestione della liquidità, riduzione costi, budget e previsioni di free cash flow su più scenari.'
      },
      {
        icon: Compass,
        tag: 'Pillar 03',
        title: 'Strategia di mercato e sviluppo commerciale',
        desc: 'Esecuzione commerciale end-to-end: analisi clienti e competitor, generazione lead multicanale, partnership B2B, pipeline CRM e analisi di espansione e geomarketing.'
      }
    ],
    pillarsCta: 'Esplora le nostre capacità di Consulting e sviluppo su misura',
    roadmapEyebrow: 'Progressione step by step',
    roadmapTitle: 'Come funziona il percorso Nerva',
    roadmapDesc:
      'Avanza al tuo ritmo: puoi usare Nerva in autonomia oppure attivare supporto tecnico, finanziario o commerciale in qualsiasi fase.',
    prevAria: 'Fase precedente',
    nextAria: 'Fase successiva',
    dotsAria: 'Stato avanzamento fasi',
    goToStageAria: (step, tab) => `Vai alla fase ${step}: ${tab}`,
    stagePrimaryCta: 'Prova ora',
    stageSecondaryCta: 'Vedi i piani',
    journeyStages: [
      {
        id: 'foundation',
        step: '01',
        tab: 'Piattaforma base',
        badge: 'A partire da €9/mese',
        title: 'Centralizza le operazioni in pochi minuti, non in mesi',
        desc: 'Parti dalla piattaforma Nerva per tesoreria, fatturazione e flussi di cassa a una frazione dei costi di un ERP tradizionale (€9/mese per micro-imprese sotto 1M€, €99/mese per PMI sopra 1M€). Collega i conti, automatizza la riconciliazione e crea subito un’unica fonte di verità.',
        deliverables: [
          'Tesoreria multibanca, fatturazione e scadenzario attivi fin da subito',
          'Zero complessità di avvio: operativo dal primo giorno senza carico tecnico interno',
          'Dati finanziari e operativi puliti e strutturati per decidere meglio'
        ],
        file: 'journey-01-foundation.png'
      },
      {
        id: 'diagnostic',
        step: '02',
        tab: 'Analisi dati',
        badge: 'Audit colli di bottiglia e margini',
        title: 'Lascia che i numeri reali mostrino dove intervenire',
        desc: 'Una volta avviata la base su Nerva, analizziamo flussi di cassa, struttura dei costi e funnel commerciali per individuare dove si blocca la liquidità, quali attività fanno perdere ore e dove cala la conversione.',
        deliverables: [
          'Diagnosi di cassa, costi e unit economics direttamente dai dati reali',
          'Verifica di processi manuali, strumenti scollegati e margini di automazione AI',
          'Roadmap prioritaria ordinata per impatto e ritorno sull’investimento'
        ],
        file: 'journey-02-diagnostic.png'
      },
      {
        id: 'execution',
        step: '03',
        tab: 'Esecuzione su misura',
        badge: 'Sviluppo AI, finanza e crescita',
        title: 'Realizza solo i sistemi e la strategia che servono davvero',
        desc: 'Quando il software standard arriva al limite, interveniamo sopra Nerva unendo sviluppo AI/software su misura, ottimizzazione finanziaria e attività commerciali in un unico team.',
        deliverables: [
          'Agenti AI su misura, web/app interne, integrazioni CRM/ERP e SEO tecnica',
          'Gestione liquidità, riduzione costi, budget e previsioni di free cash flow',
          'Attivazione commerciale, acquisizione, partnership B2B e pipeline CRM'
        ],
        file: 'journey-03-execution.png'
      },
      {
        id: 'governance',
        step: '04',
        tab: 'Scala continua',
        badge: 'Governance KPI ed espansione',
        title: 'Cresci su nuovi mercati, sedi e linee con controllo',
        desc: 'Man mano che l’azienda cresce su nuove sedi o mercati, il percorso evolve con te: allineamento periodico sui KPI, dashboard dedicate e miglioramenti tecnici e finanziari continui senza erodere i margini.',
        deliverables: [
          'Allineamento periodico su finanza, acquisizione, vendite e sviluppo',
          'Vista unificata dei KPI tra tesoreria Nerva, analytics, CRM e reporting',
          'Supporto all’espansione: nuovi mercati, geomarketing e allocazione risorse'
        ],
        file: 'journey-04-governance.png'
      }
    ],
    compareEyebrow: 'La differenza',
    compareTitle: 'Pensato per superare software rigidi e consulenze frammentate',
    compareDesc:
      'Unisci la praticità di una piattaforma gestionale moderna al supporto operativo su tecnologia, finanza e sviluppo commerciale.',
    colNerva: 'Percorso Nerva',
    colConsulting: 'Consulenza tradizionale',
    colSaas: 'Software / ERP standard',
    comparisonRows: [
      {
        criterion: 'Costo d’ingresso e tempi',
        nerva: 'SaaS attivo da subito da €9–€99/mese; attivi lavori su misura solo quando serve',
        consulting: 'Retainer elevati prima ancora di avere uno strumento operativo',
        saas: 'Funzionalità rigide o migrazioni ERP lunghe e costose'
      },
      {
        criterion: 'Dati e contesto',
        nerva: 'Consulenza e sviluppi partono dai dati vivi già centralizzati su Nerva',
        consulting: 'Report statici basati su esportazioni manuali non aggiornate',
        saas: 'Mostra grafici grezzi senza accompagnarti nelle azioni successive'
      },
      {
        criterion: 'Personalizzazione',
        nerva: 'Moduli, agenti AI, integrazioni e flussi costruiti sul tuo collo di bottiglia',
        consulting: 'Sviluppi lenti da zero e onerosi da mantenere nel tempo',
        saas: 'Approccio standard che costringe il team ad adattarsi ai limiti del tool'
      },
      {
        criterion: 'Copertura operativa',
        nerva: 'Software, finanza e sviluppo commerciale coordinati da un unico referente',
        consulting: 'Fornitori separati tra sviluppo, consulenza finanziaria e marketing',
        saas: 'Solo licenza software, senza supporto operativo o strategico'
      }
    ],
    faqEyebrow: 'Domande frequenti',
    faqTitle: 'Domande sul percorso Nerva',
    faqs: [
      {
        open: true,
        q: 'Devo attivare per forza la consulenza per usare Nerva?',
        a: 'No. Puoi usare Nerva anche solo come piattaforma software a partire da €9/mese. Sviluppo AI/software, consulenza finanziaria e supporto commerciale sono modulari e si attivano solo quando ti servono.'
      },
      {
        open: false,
        q: 'Come si integra la parte software con i moduli su misura?',
        a: 'La piattaforma mette subito in ordine tesoreria, fatturazione, scadenze e movimenti; quando vuoi intervenire su automazioni, flussi di cassa o crescita commerciale, il lavoro si appoggia direttamente ai dati già presenti.'
      },
      {
        open: false,
        q: 'Quali attività su misura si possono attivare?',
        a: 'Interventi mirati su infrastruttura digitale e AI (agenti AI, web/app, integrazioni, CRM e SEO tecnica), finanza aziendale (previsioni di cassa, liquidità, budget e controllo costi) e strategia commerciale (acquisizione, partnership B2B, funnel ed espansione).'
      },
      {
        open: false,
        q: 'Funziona anche per aziende con più conti, sedi o società?',
        a: 'Sì. Puoi monitorare più conti, sedi o realtà operative in modo centralizzato e scalare la configurazione man mano che l’attività cresce.'
      }
    ],
    finalTitleLead: 'Libera tempo per la tua impresa',
    finalTitleHighlight: 'grazie all’AI',
    finalDesc: 'Richiedi una prova gratuita senza impegno.',
    finalCta: 'Prova ora'
  },
  pt: {
    heroPill: 'O percurso Nerva',
    heroTitleLead: 'Comece com o software.',
    heroTitleHighlight: 'Escale com execução à medida.',
    heroDesc:
      'O percurso Nerva dá-lhe de imediato uma base operacional clara para tesouraria, faturação e prazos, e acrescenta desenvolvimento de IA, finanças e estratégia comercial diretamente sobre os seus dados reais apenas quando precisar.',
    heroPrimaryCta: 'Começar agora',
    heroSecondaryCta: 'Explorar as 4 fases',
    heroMetrics: [
      { value: '€9 / mês', label: 'Empresas recém-constituídas' },
      { value: '€19–€99 / mês', label: 'Microempresas e PME' },
      { value: '3 áreas', label: 'Tech, Finanças e Crescimento' }
    ],
    thesisEyebrow: 'A nossa metodologia',
    thesisTitle: 'Porque o software vem antes da consultoria',
    thesisDesc:
      'Implementar um ERP complexo antes de estruturar os processos desperdiça tempo e recursos. Ao centralizar primeiro os números na Nerva, cada intervenção técnica, financeira ou comercial parte de dados concretos.',
    pillars: [
      {
        icon: Cpu,
        tag: 'Pilar 01',
        title: 'Infraestrutura digital, IA e software à medida',
        desc: 'De plataformas web orientadas para a conversão e SEO técnico a agentes de IA à medida, automações de voz/chat, configuração de CRM e software dedicado desenhado para os seus fluxos.'
      },
      {
        icon: LineChart,
        tag: 'Pilar 02',
        title: 'Finanças empresariais e gestão de fluxos de caixa',
        desc: 'Transforme os dados contabilísticos e bancários na Nerva em decisões de gestão: gestão de liquidez, redução de custos, orçamento e previsões de free cash flow em vários cenários.'
      },
      {
        icon: Compass,
        tag: 'Pilar 03',
        title: 'Estratégia de mercado e operações comerciais',
        desc: 'Execução comercial ponta a ponta: inteligência de clientes e concorrência, geração de leads multicanal, parcerias B2B, pipeline de CRM e análise de expansão e geomarketing.'
      }
    ],
    pillarsCta: 'Explore as nossas capacidades de Consulting e desenvolvimento à medida',
    roadmapEyebrow: 'Progressão passo a passo',
    roadmapTitle: 'Como funciona o percurso Nerva',
    roadmapDesc:
      'Avance ao seu ritmo: pode utilizar a Nerva de forma autónoma ou ativar apoio técnico, financeiro ou comercial em qualquer fase.',
    prevAria: 'Fase anterior',
    nextAria: 'Fase seguinte',
    dotsAria: 'Progresso das fases',
    goToStageAria: (step, tab) => `Ir para a fase ${step}: ${tab}`,
    stagePrimaryCta: 'Começar agora',
    stageSecondaryCta: 'Ver planos',
    journeyStages: [
      {
        id: 'foundation',
        step: '01',
        tab: 'Plataforma base',
        badge: 'A partir de €9/mês',
        title: 'Centralize as operações em minutos, não em meses',
        desc: 'Comece com a plataforma Nerva para tesouraria, faturação e fluxos de caixa por uma fração do custo de um ERP tradicional (€9/mês para microempresas abaixo de 1M€, €99/mês para PME acima de 1M€). Ligue as contas, automatize a reconciliação e crie de imediato uma fonte única de verdade.',
        deliverables: [
          'Tesouraria multibanco, faturação e agenda de vencimentos ativos desde o início',
          'Sem complexidade de arranque: operacional no primeiro dia sem sobrecarga técnica interna',
          'Dados financeiros e operacionais limpos e estruturados para decidir melhor'
        ],
        file: 'journey-01-foundation.png'
      },
      {
        id: 'diagnostic',
        step: '02',
        tab: 'Análise de dados',
        badge: 'Auditoria de estrangulamentos e margens',
        title: 'Deixe que os números reais mostrem onde intervir',
        desc: 'Assim que a base arranca na Nerva, analisamos fluxos de caixa, estrutura de custos e funis comerciais para identificar onde fica presa a liquidez, que tarefas consomem horas e onde cai a conversão.',
        deliverables: [
          'Diagnóstico de caixa, custos e unit economics diretamente a partir de dados reais',
          'Verificação de processos manuais, ferramentas desconexas e oportunidades de automação com IA',
          'Roteiro prioritário ordenado por impacto e retorno do investimento'
        ],
        file: 'journey-02-diagnostic.png'
      },
      {
        id: 'execution',
        step: '03',
        tab: 'Execução à medida',
        badge: 'Desenvolvimento IA, finanças e crescimento',
        title: 'Construa apenas os sistemas e a estratégia de que realmente precisa',
        desc: 'Quando o software padrão chega ao limite, intervimos sobre a Nerva reunindo desenvolvimento de IA/software à medida, otimização financeira e atividades comerciais numa única equipa.',
        deliverables: [
          'Agentes de IA à medida, aplicações web/internas, integrações CRM/ERP e SEO técnico',
          'Gestão de liquidez, redução de custos, orçamento e previsões de free cash flow',
          'Ativação comercial, aquisição, parcerias B2B e pipeline de CRM'
        ],
        file: 'journey-03-execution.png'
      },
      {
        id: 'governance',
        step: '04',
        tab: 'Escala contínua',
        badge: 'Governação de KPI e expansão',
        title: 'Cresça em novos mercados, localizações e linhas com controlo',
        desc: 'À medida que a empresa cresce para novas localizações ou mercados, o percurso evolui consigo: alinhamento periódico de KPI, painéis dedicados e melhorias técnicas e financeiras contínuas sem erodir as margens.',
        deliverables: [
          'Alinhamento periódico sobre finanças, aquisição, vendas e desenvolvimento',
          'Visão unificada de KPI entre tesouraria Nerva, analytics, CRM e reporting',
          'Apoio à expansão: novos mercados, geomarketing e alocação de recursos'
        ],
        file: 'journey-04-governance.png'
      }
    ],
    compareEyebrow: 'A diferença',
    compareTitle: 'Criado para superar software rígido e consultorias fragmentadas',
    compareDesc:
      'Una a praticidade de uma plataforma de gestão moderna ao apoio operacional em tecnologia, finanças e desenvolvimento comercial.',
    colNerva: 'Percurso Nerva',
    colConsulting: 'Consultoria tradicional',
    colSaas: 'Software / ERP padrão',
    comparisonRows: [
      {
        criterion: 'Custo de entrada e prazos',
        nerva: 'SaaS ativo de imediato desde €9–€99/mês; ative trabalhos à medida apenas quando fizer sentido',
        consulting: 'Avenças elevadas antes mesmo de ter uma ferramenta operacional',
        saas: 'Funcionalidades rígidas ou migrações de ERP longas e dispendiosas'
      },
      {
        criterion: 'Dados e contexto',
        nerva: 'Consultoria e desenvolvimentos partem dos dados vivos já centralizados na Nerva',
        consulting: 'Relatórios estáticos baseados em exportações manuais desatualizadas',
        saas: 'Mostra gráficos em bruto sem o acompanhar nas ações seguintes'
      },
      {
        criterion: 'Personalização',
        nerva: 'Módulos, agentes de IA, integrações e fluxos construídos sobre o seu estrangulamento',
        consulting: 'Desenvolvimentos lentos do zero e difíceis de manter ao longo do tempo',
        saas: 'Abordagem padrão que obriga a equipa a adaptar-se aos limites da ferramenta'
      },
      {
        criterion: 'Cobertura operacional',
        nerva: 'Software, finanças e desenvolvimento comercial coordenados por um único interlocutor',
        consulting: 'Fornecedores separados entre desenvolvimento, consultoria financeira e marketing',
        saas: 'Apenas licença de software, sem apoio operacional ou estratégico'
      }
    ],
    faqEyebrow: 'Perguntas frequentes',
    faqTitle: 'Perguntas sobre o percurso Nerva',
    faqs: [
      {
        open: true,
        q: 'Tenho de ativar obrigatoriamente a consultoria para usar a Nerva?',
        a: 'Não. Pode utilizar a Nerva apenas como plataforma de software a partir de €9/mês. O desenvolvimento de IA/software, a consultoria financeira e o apoio comercial são modulares e ativam-se apenas quando precisar.'
      },
      {
        open: false,
        q: 'Como se integra a componente de software com os módulos à medida?',
        a: 'A plataforma organiza de imediato tesouraria, faturação, vencimentos e movimentos; quando quiser intervir em automações, fluxos de caixa ou crescimento comercial, o trabalho apoia-se diretamente nos dados já existentes.'
      },
      {
        open: false,
        q: 'Que atividades à medida podem ser ativadas?',
        a: 'Intervenções direcionadas em infraestrutura digital e IA (agentes de IA, web/apps, integrações, CRM e SEO técnico), finanças empresariais (previsões de caixa, liquidez, orçamento e controlo de custos) e estratégia comercial (aquisição, parcerias B2B, funis e expansão).'
      },
      {
        open: false,
        q: 'Funciona também para empresas com várias contas, localizações ou sociedades?',
        a: 'Sim. Pode acompanhar várias contas, localizações ou entidades operacionais de forma centralizada e escalar a configuração à medida que a atividade cresce.'
      }
    ],
    finalTitleLead: 'Liberte tempo para a sua empresa',
    finalTitleHighlight: 'com a IA',
    finalDesc: 'Peça um teste gratuito sem compromisso.',
    finalCta: 'Começar agora'
  }
};

export default function JourneyPage() {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.en;
  const [activeStage, setActiveStage] = useState(0);
  const current = d.journeyStages[activeStage] || d.journeyStages[0];

  return (
    <main className="jny-page">
      <section className="jny-hero">
        <div className="jny-hero-copy">
          <span className="jny-pill">{d.heroPill}</span>
          <h1>
            {d.heroTitleLead}{' '}
            <span className="txt-cobalt">{d.heroTitleHighlight}</span>
          </h1>
          <p>{d.heroDesc}</p>
          <div className="jny-hero-actions">
            <Link className="button primary" href="/how-it-works/">
              {d.heroPrimaryCta} <ArrowRight size={18} />
            </Link>
            <a className="button jny-btn-ghost" href="#roadmap">
              {d.heroSecondaryCta}
            </a>
          </div>
          <div className="jny-hero-metrics">
            {d.heroMetrics.map((m) => (
              <div key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
        <Slot file="journey-00-hero.png" />
      </section>

      <section className="jny-thesis">
        <div className="jny-thesis-head">
          <p className="jny-eyebrow">{d.thesisEyebrow}</p>
          <h2>{d.thesisTitle}</h2>
          <p>{d.thesisDesc}</p>
        </div>

        <div className="jny-pillars-grid">
          {d.pillars.map((p) => {
            const Icon = p.icon;
            return (
              <article className="jny-pillar-card" key={p.tag}>
                <div className="jny-pillar-top">
                  <span className="jny-pillar-tag">{p.tag}</span>
                  <span className="jny-pillar-side-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </article>
            );
          })}
        </div>

        <div className="jny-pillars-cta">
          <Link href="/consulting/" className="jny-text-link">
            {d.pillarsCta} <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="jny-roadmap" id="roadmap">
        <div className="jny-roadmap-head">
          <p className="jny-eyebrow">{d.roadmapEyebrow}</p>
          <h2>{d.roadmapTitle}</h2>
          <p>{d.roadmapDesc}</p>
        </div>

        <div className="jny-tabs" role="tablist">
          {d.journeyStages.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={activeStage === idx}
              className={`jny-tab ${activeStage === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStage(idx)}
            >
              <span className="jny-tab-num">{idx + 1}</span>
              <span>{s.tab}</span>
            </button>
          ))}
        </div>

        <div className="jny-step-carousel">
          <button
            type="button"
            className="jny-step-arrow jny-step-prev"
            aria-label={d.prevAria}
            onClick={() =>
              setActiveStage((prev) => (prev - 1 + d.journeyStages.length) % d.journeyStages.length)
            }
          >
            &lsaquo;
          </button>

          <div className="jny-stage-panel">
            <div className="jny-stage-copy">
              <span className="jny-stage-badge">{current.badge}</span>
              <h3>{current.title}</h3>
              <p>{current.desc}</p>
              <ul className="jny-deliverables">
                {current.deliverables.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="jny-stage-actions">
                <Link className="button dark" href="https://app.avren.it/login">
                  {d.stagePrimaryCta}
                </Link>
                <Link className="button jny-btn-outline" href="/pricing/">
                  {d.stageSecondaryCta}
                </Link>
              </div>
            </div>
            <Slot file={current.file} />
          </div>

          <button
            type="button"
            className="jny-step-arrow jny-step-next"
            aria-label={d.nextAria}
            onClick={() => setActiveStage((prev) => (prev + 1) % d.journeyStages.length)}
          >
            &rsaquo;
          </button>
        </div>

        <div className="jny-step-dots" role="group" aria-label={d.dotsAria}>
          {d.journeyStages.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={d.goToStageAria(s.step, s.tab)}
              aria-pressed={activeStage === idx}
              className={`jny-step-dot ${activeStage === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStage(idx)}
            />
          ))}
        </div>
      </section>

      <section className="jny-compare">
        <p className="jny-eyebrow">{d.compareEyebrow}</p>
        <h2>{d.compareTitle}</h2>
        <p className="jny-compare-sub">{d.compareDesc}</p>

        <div className="jny-table">
          <div className="jny-table-head">
            <span />
            <h3 className="is-nerva">{d.colNerva}</h3>
            <h3>{d.colConsulting}</h3>
            <h3>{d.colSaas}</h3>
          </div>
          {d.comparisonRows.map((row) => (
            <div className="jny-table-row" key={row.criterion}>
              <span className="jny-crit">{row.criterion}</span>
              <div className="jny-cell is-nerva">{row.nerva}</div>
              <div className="jny-cell">{row.consulting}</div>
              <div className="jny-cell">{row.saas}</div>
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

      <section className="jny-final-cta">
        <h2>
          {d.finalTitleLead}{' '}
          <span className="txt-cobalt">{d.finalTitleHighlight}</span>
        </h2>
        <p>{d.finalDesc}</p>
        <Link className="button dark" href="https://app.avren.it/login">
          {d.finalCta}
        </Link>
      </section>
    </main>
  );
}
