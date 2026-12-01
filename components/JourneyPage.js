'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, LineChart, Cpu, Compass } from 'lucide-react';

function Slot({ file }) {
  return (
    <div className="img-slot">
      <span>public/assets/images/{file}</span>
    </div>
  );
}

const journeyStages = [
  {
    id: 'foundation',
    step: '01',
    tab: '01 · Core Platform',
    badge: 'STARTING FROM €9/MONTH',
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
    tab: '02 · Data Diagnostic',
    badge: 'BOTTLENECK & MARGIN AUDIT',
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
    tab: '03 · Custom Execution',
    badge: 'BESPOKE ENGINEERING & ADVISORY',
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
    tab: '04 · Continuous Scale',
    badge: 'KPI GOVERNANCE & EXPANSION',
    title: 'Scale across locations, markets, and product lines with control',
    desc: 'As your company grows into new markets or multi-entity operations, Nerva evolves with you. Weekly KPI alignment, custom executive dashboards, and ongoing technical and financial iterations ensure growth never breaks your margins.',
    deliverables: [
      'Weekly executive alignment across finance, marketing, sales, and engineering',
      'Unified reporting stack (Nerva Treasury + GA4 + Search Console + CRM + Looker Studio)',
      'Expansion readiness: new market entry, geomarketing, and capital allocation modeling'
    ],
    file: 'journey-04-governance.png'
  }
];

const pillars = [
  {
    icon: Cpu,
    tag: 'PILLAR 01',
    title: 'Digital Infrastructure, AI & Custom Software',
    desc: 'From high-converting web platforms and technical SEO to custom AI agents, voice/chat automation, CRM setups, and bespoke enterprise software engineered around your workflow.'
  },
  {
    icon: LineChart,
    tag: 'PILLAR 02',
    title: 'Corporate Finance & Cash Flow Advisory',
    desc: 'Turn raw Nerva accounting and banking data into executive decisions: liquidity management, cost reduction, zero-based budgeting, and multi-scenario free cash flow forecasting.'
  },
  {
    icon: Compass,
    tag: 'PILLAR 03',
    title: 'Market Strategy & Commercial Operations',
    desc: 'End-to-end revenue execution: customer & competitor intelligence, multi-channel lead generation, B2B partnerships, inbound CRM sales ops, and expansion/geomarketing analysis.'
  }
];

const comparisonRows = [
  {
    criterion: 'ENTRY COST & SPEED',
    nerva: '€9–€99/mo live SaaS on day one; pay for custom work only when ROI is clear',
    consulting: '€10k+ upfront retainers before seeing a single working tool',
    saas: 'Rigid features; expensive custom tiers or complex ERP migrations'
  },
  {
    criterion: 'DATA & CONTEXT',
    nerva: 'Advisory and custom builds sit directly on top of your live Nerva financial data',
    consulting: 'Disconnected slide decks built from static, outdated exports',
    saas: 'Gives you raw charts, but leaves you alone to interpret and act on them'
  },
  {
    criterion: 'CUSTOMIZATION',
    nerva: 'Modular AI agents, integrations, CRM, and workflows tailored to your exact bottleneck',
    consulting: 'Everything built from scratch—slow to ship and expensive to maintain',
    saas: 'One-size-fits-all; forces your team to adapt to software limitations'
  },
  {
    criterion: 'EXECUTION SCOPE',
    nerva: 'Unified Software + Finance + Go-to-Market execution from one partner',
    consulting: 'Siloed vendors (dev shop vs. CFO advisor vs. marketing agency)',
    saas: 'Software license only—zero operational or strategic execution'
  }
];

export default function JourneyPage() {
  const [activeStage, setActiveStage] = useState(0);
  const current = journeyStages[activeStage];

  return (
    <main className="jny-page">
      <section className="jny-hero">
        <div className="jny-hero-copy">
          <span className="jny-pill">THE NERVA JOURNEY</span>
          <h1>
            Start with €9/mo software. <span>Scale with tailored execution.</span>
          </h1>
          <p>
            Most companies are forced to choose between rigid off-the-shelf SaaS and overpriced consulting retainers. The Nerva Journey gives you an instant operational backbone first—then layers custom AI, financial strategy, and commercial execution directly onto your live data.
          </p>
          <div className="jny-hero-actions">
            <Link className="button primary" href="/demo/">
              Start with Nerva <ArrowRight size={18} />
            </Link>
            <a className="button jny-btn-ghost" href="#roadmap">
              Explore the 4 stages
            </a>
          </div>
          <div className="jny-hero-metrics">
            <div>
              <strong>€9 / mo</strong>
              <span>Micro-enterprises (&lt;€1M)</span>
            </div>
            <div>
              <strong>€99 / mo</strong>
              <span>Growing SMEs (&gt;€1M)</span>
            </div>
            <div>
              <strong>3-in-1</strong>
              <span>Tech · Finance · Growth</span>
            </div>
          </div>
        </div>
        <Slot file="journey-00-hero.png" />
      </section>

      <section className="jny-thesis">
        <div className="jny-thesis-head">
          <p className="jny-eyebrow">OUR METHODOLOGY</p>
          <h2>Why software comes before consulting</h2>
          <p>
            Buying a complex ERP before structuring your processes wastes capital. Hiring consultants before centralizing your numbers produces theory. By anchoring your business on Nerva first, every custom build, financial intervention, and growth campaign is driven by real operational data.
          </p>
        </div>

        <div className="jny-pillars-grid">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <article className="jny-pillar-card" key={p.tag}>
                <div className="jny-pillar-top">
                  <span className="jny-pillar-tag">{p.tag}</span>
                  <Icon size={20} />
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </article>
            );
          })}
        </div>

        <div className="jny-pillars-cta">
          <Link href="/consulting/" className="jny-text-link">
            Explore our full Consulting &amp; Custom Development capabilities <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="jny-roadmap" id="roadmap">
        <div className="jny-roadmap-head">
          <p className="jny-eyebrow">STEP-BY-STEP PROGRESSION</p>
          <h2>How the Nerva Journey works</h2>
          <p>Move at your own pace—use Nerva purely as a self-serve platform, or activate custom engineering and advisory at any stage.</p>
        </div>

        <div className="jny-tabs" role="tablist">
          {journeyStages.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={activeStage === idx}
              className={`jny-tab ${activeStage === idx ? 'is-active' : ''}`}
              onClick={() => setActiveStage(idx)}
            >
              {s.tab}
            </button>
          ))}
        </div>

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
              <Link className="button dark" href="/demo/">
                Book a diagnostic call
              </Link>
              <Link className="button jny-btn-outline" href="/consulting/">
                View all services
              </Link>
            </div>
          </div>
          <Slot file={current.file} />
        </div>
      </section>

      <section className="jny-compare">
        <p className="jny-eyebrow">THE DIFFERENCE</p>
        <h2>Built to outperform agencies and rigid ERPs</h2>
        <p className="jny-compare-sub">
          Get the immediate utility of modern financial software with the execution power of an embedded technical, financial, and commercial team.
        </p>

        <div className="jny-table">
          <div className="jny-table-head">
            <span />
            <h3 className="is-nerva">The Nerva Journey</h3>
            <h3>Traditional Consulting</h3>
            <h3>Standalone SaaS / ERP</h3>
          </div>
          {comparisonRows.map((row) => (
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
        <p className="p-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
        <h2>Questions about the Nerva Journey</h2>
        <details open>
          <summary>Do I have to buy consulting to use Nerva?</summary>
          <p>
            No. You can use Nerva purely as a standalone SaaS platform starting at €9/month (for companies under €1M in revenue) or €99/month (for SMEs over €1M). Custom engineering, financial advisory, and commercial execution are completely modular and activated only if and when you want hands-on support.
          </p>
        </details>
        <details>
          <summary>Why is the Nerva software priced so competitively compared to legacy ERPs?</summary>
          <p>
            Modern AI-assisted engineering allows us to deliver core treasury, invoicing, and cash-flow software without bloated legacy overhead. Rather than locking you into €350+/month licenses before proving value, we make the platform accessible to every SME and partner with you on high-impact custom projects as you scale.
          </p>
        </details>
        <details>
          <summary>What kind of custom projects can you build on top of Nerva?</summary>
          <p>
            Everything across three integrated areas: (1) Digital &amp; AI Infrastructure—custom AI agents, web/mobile apps, CRM implementations, integrations, and technical SEO; (2) Financial Advisory—cash-flow forecasting, liquidity management, budgeting, and cost optimization; (3) Commercial Operations—go-to-market strategy, paid acquisition, B2B partnerships, and expansion/geomarketing analysis.
          </p>
        </details>
        <details>
          <summary>Can you work with multi-entity or multi-location businesses?</summary>
          <p>
            Yes. Nerva supports multi-company and multi-venue structures with consolidated visibility, custom permissions, and tailored reporting across every entity.
          </p>
        </details>
      </section>

      <section className="p-cta">
        <h2>
          Ready to streamline operations and <span>scale faster?</span>
        </h2>
        <p>Start on Nerva today or schedule a session to map your custom roadmap.</p>
        <div className="p-cta-trust">
          <span>✓ From €9/month</span>
          <span>✓ Custom AI, Finance &amp; Growth</span>
          <span>✓ No lock-in retainers</span>
        </div>
        <Link className="button primary" href="/demo/">
          Get started now
        </Link>
      </section>
    </main>
  );
}
