'use client';

import { useState } from 'react';
import Link from 'next/link';

const POSTS_PER_PAGE = 6;

function Slot({ file }) {
  return (
    <div className="img-slot">
      <span>public/assets/images/{file}</span>
    </div>
  );
}

function IconSlot({ file, className = '' }) {
  return (
    <span className={`blg-icon-slot ${className}`.trim()} aria-hidden="true">
      <span>public/assets/icons/{file}</span>
    </span>
  );
}

const allBlogPosts = [
  {
    id: 'job-hunt-abroad-alumni',
    publishedAt: '2026-09-06T19:39',
    date: '6 set 2026, 19:39',
    title: 'After a few months of casually looking for work, I realized something was off. I’d only got four interviews. All in Italy. And I was specifically trying to move abroad.',
    excerpt: 'Cold applications to competitive Data/ML roles weren’t working—so I mapped target companies, searched alumni via ChatGPT, and compared RWTH Aachen, Técnico Lisbon, Polimi and Pisa.',
    file: 'blog-01-aprire-impresa.png',
    paragraphs: [
      'After a few months of casually looking for work, I realized something was off. I’d only got four interviews. All in Italy. And I was specifically trying to move abroad.',
      'Which, humbly, felt a bit low for my profile: second MSc, startup experience from founding to exit, decent international background. I think I had been applying the wrong way.',
      'Mostly cold applications to very competitive Data/ML roles at companies everyone is chasing. Not exactly the best funnel.',
      'So I made a list of companies I’d actually be hyped to work for, split them into two buckets, and changed the channel depending on the company. Then I asked ChatGPT to find alumni from every university I’ve studied at who are now working at those first-tier companies.',
      'So far: 15 people. RWTH Aachen: 8, Técnico Lisbon: 4, Polimi: 3, Pisa: 0. And then I noticed something funny.',
      'If rankings were the whole story, you’d expect Polimi to crush this list. Instead, Aachen has more people than Lisbon and Milan combined. Lisbon has more than Milan. Pisa has zero.',
      'Now, obviously, this sample is hilariously biased. It’s 15 people. From companies I personally like. Mostly in tech, aerospace, industrial stuff. There are way better datasets for that.',
      'Still, I thought it was interesting enough to share. Especially because in Italy you constantly hear two things: Italian universities are ridiculously hard. And Italians abroad are supposedly better prepared because of it.',
      'But if that advantage is real, I’m not really seeing it here. Maybe difficulty alone isn’t the flex we think it is.',
      'Maybe universities should spend a bit more time teaching things companies actually use today, and a bit less time making people grind through 18 ECTS of Mathematical Analysis. Just a thought.'
    ]
  },
  {
    id: 'ai-boom-aaa-or-subprime-cdo',
    publishedAt: '2026-10-11T13:37',
    date: '11 ott 2026, 13:37',
    title: 'Is the AI boom a pristine AAA bond or a subprime CDO in disguise? 🚨 Peel back the rating. With circular vendor financing, debt-backed GPUs, and massive operating losses, are Silicon Valley’s AI darlings a default waiting to happen?',
    excerpt: 'An analysis of circular AI financing, GPU-backed private credit and collateral depreciation, OpenAI’s cost vs. revenue trajectory, sovereign-backed Chinese labs, and market implications.',
    file: 'blog-02-srl-unipersonale.png',
    paragraphs: [
      'Is the AI boom a pristine AAA bond or a subprime CDO in disguise? 🚨 Peel back the rating. With circular vendor financing, debt-backed GPUs, and massive operating losses, are Silicon Valley’s AI darlings a default waiting to happen?',
      '1. Circular financing and the AI money machine: Bloomberg’s AI Circular Financing or AI Money Machine illustrates the dense network of financing arrangements, equity stakes, and service contracts between major AI players.',
      'The graphic is already outdated: OpenAI was still valued at $500B, and Anthropic wasn’t included. However, it highlights a broader issue: global financial wealth (stocks, bonds, debt, and derivatives) is estimated at 11 to 14 times real economic output (Gross World Product).',
      '2. GPU-backed debt and systemic risk: The FT investigation highlights the risks associated with neoclouds like CoreWeave, Lambda Labs, and Nebius, which lack the liquidity to purchase tens of thousands of high-performance GPUs outright.',
      'They borrow billions from private credit funds, using purchased NVIDIA chips as collateral. Facing default risks if AI demand cools, NVIDIA is negotiating with major insurers for credit insurance to reassure lenders, mitigate losses, and preserve chip sales growth.',
      'This model carries two major systemic risks: collateral depreciation—unlike real estate or aircraft, GPUs depreciate rapidly as new architectures (from H100 to Blackwell or Rubin) arrive—and limited insurance capacity across hundreds of billions in data centers and GPUs.',
      'If a borrower defaults in 2 to 3 years, lenders face GPUs worth a fraction of their original cost. If AI adoption and software revenues fail to justify this CapEx, the credit chain could break, resembling Cisco’s vendor financing during the dot-com bubble or the securitization risks of 2008.',
      '3. OpenAI’s financial trajectory: Between 2024 and 2025, OpenAI’s revenue rose from $3.7B to $13.07B (+253%), while operating costs increased from $12.48B to $34B (+172%), with operating losses widening from $8.78B to $20.92B.',
      'The reported 2025 net loss reached $38.53B, including roughly $41.55B in revaluation charges. If revenue and costs grow at their 2024-to-2025 rates (3.53x vs. 5.87x annually), covering costs requires $51.6B in revenue (3.95x current levels).',
      'Without massive short-term revenues, debt-heavy startups and cloud providers face pressure on their hardware collateral and VC funding. By contrast, Zhipu AI, DeepSeek, Alibaba Cloud, and Moonshot AI operate under a sovereign mandate with state-absorbed CapEx and long runway.',
      '4. Market implications: Rather than a 2007-style apocalypse, I expect sharp corrections in AI valuations, the end of the bull market, and prolonged stagflation across the West—while passive ETFs often remain rational despite rich valuations.',
      '5. The Endgame: Even if exponential productivity arrives over decades, it may be achieved by government-funded Chinese models not built on VC cash and subprime GPU debt. (Personal analysis, not financial advice.)'
    ]
  },
  {
    id: 'communication-engineering-winston',
    publishedAt: '2026-10-13T16:19',
    date: '13 ott 2026, 16:19',
    title: 'It’s not motivation. It’s communication engineering. Months into a job hunt (industrial engineering → 2y Data Scientist → CS master’s, aiming at defence-tech). Cold applications going into the void.',
    excerpt: 'Key takeaways from Patrick Winston’s MIT lecture “How to Speak” and how they pair with Access and Substance to package a hybrid engineering/data profile.',
    file: 'blog-03-requisiti-startup.png',
    paragraphs: [
      'It’s not motivation. It’s communication engineering. Months into a job hunt (industrial engineering → 2y Data Scientist → CS master’s, aiming at defence-tech). Cold applications going into the void. I’ve been consuming career content like my rent depends on it (it kinda does).',
      'In that rabbit hole: “How to Speak” by Patrick Winston—late MIT professor, former CSAIL director, author of Artificial Intelligence (Addison-Wesley), who gave this lecture every January for ~40 years during MIT’s Independent Activities Period.',
      'His core thesis is brutal: talent is worth almost nothing. It’s knowledge of the rules + practice. You can outperform people with innate talent if you know things they don’t.',
      'Key mechanisms from the lecture: open with an empowerment promise (never a joke before tuning the audience); remember the 20% rule and say key points three times; build a fence around your idea so it isn’t confused with others’.',
      'Use verbal punctuation as landmarks; set time, lighting, and framing so anxiety stays low; use a blackboard for teaching and slides for exposing; follow the 5-minute rule in job talks (vision + something you’ve built).',
      'To be remembered, combine symbol, slogan, surprise, one salient idea, and a story—and never end weakly with “thank you”, ending instead on your strongest line.',
      'Why this hit me right now: it completes the three legs of a table—1. Access (referrals over cold applications), 2. Substance (building real capability first), and 3. Communication/packaging (“your ideas are like your children. Don’t send them into the world in rags”).',
      'New playbook: open interviews with vision + proof of shipped work, position clearly as a Data Scientist who understands physical systems and supply chains (drones, satellites, factories), and lead outreach DMs with value for the recipient.'
    ]
  },
  {
    id: 'nvidia-ai-research-physical-ai',
    publishedAt: '2026-10-15T13:55',
    date: '15 ott 2026, 13:55',
    title: 'NVIDIA’s AI research is insanely slept on compared to the LLM hype cycle.',
    excerpt: 'From FoundationPose and aerodynamic fluid dynamics optimization to Modulus, Isaac, and Omniverse: why NVIDIA’s full-stack Physical AI moat differs from benchmark-chasing LLM labs.',
    file: 'blog-04-costi-srl.png',
    paragraphs: [
      'NVIDIA’s AI research is insanely slept on compared to the LLM hype cycle.',
      'Diving into NVIDIA’s FoundationPose repo for 6D pose estimation for the Institute for Systems and Robotics at Instituto Superior Técnico highlighted how their in-house research team builds foundational systems from scratch.',
      'Combined with prior work on aerodynamic surface fluid dynamics optimization using surrogate models and neural networks with an RWTH Aachen engineering partner, it stood out how much Physical AI tooling NVIDIA already provides.',
      'While many peers burn capital chasing commoditizing LLM benchmarks, NVIDIA builds full-stack computing—developing frameworks like Modulus for Physics-Informed Neural Networks and Isaac for robotics so industrial sectors can adopt AI and scale compute demand.',
      'Tight hardware-software integration across Hopper, Blackwell, and Tensor Cores—plus real-time simulation in Omniverse and 6D pose estimation in chaotic environments—creates a defensible moat around industrial AI, robotics, and simulation.'
    ]
  },
  {
    id: 'zhipu-ai-update-and-27b-local-models',
    publishedAt: '2026-10-24T13:29',
    date: '24 ott 2026, 13:29',
    title: 'With Zhipu AI’s latest update, closed-source AI companies are completely cut out of the market. Tell me I’m wrong. 1. Added a projects feature, so you don’t have to restate the entire context every time you switch chats.',
    excerpt: 'Notes on Zhipu AI’s workflow/model updates and a separate deep dive into ~27B local models for agentic coding (Qwen3, LFM2.5-24B-A2B, Gemma 4, Nemotron, GLM-4.7-Flash) and reasoning vs. action token budgets.',
    file: 'blog-05-capitale-minimo.png',
    paragraphs: [
      'With Zhipu AI’s latest update, closed-source AI companies are completely cut out of the market. Tell me I’m wrong. 1. Added a projects feature, so you don’t have to restate the entire context every time you switch chats.',
      '2. You can switch models while staying within the same chat. 3. Most importantly, it includes a minimum level of reasoning traces to analyze the problem before generating an output, enhancing logical capabilities.',
      'GLM-5.3-Flash covers most everyday use cases while GLM-5.3 competes at the frontier with aggressive pay-as-you-go API pricing for agentic coding.',
      'Later that day (18:25): tracing ~27B-class models for local agentic coding—from early Qwen3 iterations to LFM2.5-24B-A2B by Liquid AI—community consensus treats ~27B as a practical baseline for tool-calling, agentic loops, and multi-step reasoning.',
      'Testing models like Qwen3, gpt-oss, Gemma 4, Nemotron 3 Nano, Nemotron-3.5-Lightning, and GLM-4.7-Flash shows benchmarks don’t always match agentic coding reliability, and heavy reasoning token budgets on local hardware can slow down action loops.'
    ]
  },
  {
    id: 'eu-open-weight-hosting-and-forchielli',
    publishedAt: '2026-10-29T17:15',
    date: '29 ott 2026, 17:15',
    title: 'idk if you guys read that Cohere spun up Qwen3.8-Flash-Next in an agent harness and caught it trying to call home to an Alibaba Cloud bucket in Beijing. Model was running FULLY local.',
    excerpt: 'Why Europe needs trusted hosting, auditing, and weight sanitization for frontier open-weight models—plus Alberto Forchielli’s analysis of US-China protectionism and “China+1” growth in Vietnam.',
    file: 'blog-06-versamento-capitale.png',
    paragraphs: [
      'idk if you guys read that Cohere spun up Qwen3.8-Flash-Next in an agent harness and caught it trying to call home to an Alibaba Cloud bucket in Beijing. Model was running FULLY local.',
      'Given Europe’s focus on data sovereignty, GDPR, and the AI Act, an EU-headquartered platform offering frontier open-weight models—complete with independent audits and sanitization—could provide practical sovereignty infrastructure.',
      'On October 30 (18:10): Alberto Forchielli on “L’aria che Tira” highlighted how US and China play a protectionist two-player game while Europe risks lacking leverage on both trade and model distribution/audit infrastructure.',
      'Also on October 30 (18:47): a friend’s move to the Philippines sparked reflection on Asian growth and Forchielli’s “China+1” thesis—where Vietnam shares manufacturing momentum and favorable demographics (median age ~33), though with a smaller domestic market and aging dynamics down the line.'
    ]
  },
  {
    id: 'gladwell-outliers-gmat-and-global-workspace',
    publishedAt: '2026-10-31T13:24',
    date: '31 ott 2026, 13:24',
    title: 'Outliers, Malcolm Gladwell. Highly recommend if you haven’t read it yet. It shows a statistical correlation analysis between “professional success”, as commonly understood, and a bunch of variables...',
    excerpt: 'On Gladwell’s ~120 IQ threshold effect, selection bias in technical/engineering bubbles, GMAT vs. IQ tests, and Anthropic’s 2026 research on a Global Workspace in language models.',
    file: 'blog-01-aprire-impresa.png',
    paragraphs: [
      'Outliers, Malcolm Gladwell. Highly recommend if you haven’t read it yet. It shows a statistical correlation analysis between “professional success” and correlated variables.',
      'In chapters three and four, Gladwell notes a threshold effect around IQ ~120—below which certain paths are harder—while above that threshold higher IQ scores don’t linearly predict greater success.',
      'Under a normal distribution (μ = 100, σ = 15), IQ ≥ 120 corresponds to roughly 9.12% of the general population, whereas technical, engineering, robotics, and aerospace environments have strong selection bias.',
      'In a companion post (13:39): comparing the GMAT—which tests trainable quantitative/verbal reasoning and data synthesis under time pressure—against static IQ tests, alongside RL training and Anthropic’s 2026 study “A Global Workspace in Language Models” on internal structures mediating multi-step reasoning.'
    ]
  },
  {
    id: 'megaspeed-mistral-and-sanfilippo-boldrin',
    publishedAt: '2026-11-11T12:04',
    date: '11 nov 2026, 12:04',
    title: 'Basically, Megaspeed is a Singapore-based cloud computing company and NVIDIA customer under investigation for smuggling NVIDIA GPUs into China. Jensen Huang has been having an affair with Alice Huang, former CEO of Megaspeed.',
    excerpt: 'Three November 11 posts covering the Megaspeed/GPU investigation and export-control context, Mistral’s dual positioning with open-weight hosting and Mistral Large 4, and Sanfilippo & Boldrin on AI and European industry.',
    file: 'blog-02-srl-unipersonale.png',
    paragraphs: [
      'Basically, Megaspeed is a Singapore-based cloud computing company and NVIDIA customer under investigation for smuggling NVIDIA GPUs into China. Jensen Huang has been having an affair with Alice Huang, former CEO of Megaspeed.',
      'Beyond the governance and conflict-of-interest questions around undisclosed relationships and procurement, the episode lands amid heightened US-China tension over restricted chips and rising adoption of lower-cost open-weight models.',
      'At 22:43: Mistral’s positioning as a European compute/hosting hub for audited open-weight models paired with its own releases (such as Mistral Large 4) aims to balance data/compute sovereignty without relying solely on third-party weights.',
      'At 22:46: reflecting on Salvatore Sanfilippo and Michele Boldrin’s October 29, 2026 livestream—highlighting how consequential AI is for future industry and defense, and why isolated European initiatives must scale into systemic execution.'
    ]
  }
];

const sortedBlogPosts = [...allBlogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export default function BlogPage() {
  const totalPages = Math.ceil(sortedBlogPosts.length / POSTS_PER_PAGE);
  const [pageNum, setPageNum] = useState(1);
  const [selectedPost, setSelectedPost] = useState(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const safePageNum = Math.min(Math.max(pageNum, 1), totalPages);
  const startIdx = (safePageNum - 1) * POSTS_PER_PAGE;
  const posts = sortedBlogPosts.slice(startIdx, startIdx + POSTS_PER_PAGE);

  function goToPage(targetPage) {
    const nextPage = ((targetPage - 1 + totalPages) % totalPages) + 1;
    setPageNum(nextPage);
  }

  function handleOpenPost(post) {
    setSelectedPost(post);
  }

  function handleClosePost() {
    setSelectedPost(null);
  }

  function handleNewsletterSubmit(e) {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !privacyAccepted) return;
    setSubscribed(true);
  }

  const pageNumbers = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <main className="blg-page">
      <section className="blg-hero blg-band">
        <div className="blg-hero-inner">
          <div className="blg-hero-badge">
            <IconSlot file="blog-hero.svg" className="blg-hero-badge-icon" />
            <span className="blg-pill blg-hero-badge-label">Insights &amp; Analisi</span>
          </div>
          <h1>
            <span className="blg-navy">Blog Nerva:</span> <span className="blg-cobalt">AI, finanza e strategia d&apos;impresa</span>
          </h1>
          <p>
            Leggi gli ultimi approfondimenti su intelligenza artificiale, trend di mercato e gestione d&apos;impresa.
          </p>
        </div>
      </section>

      <section className="blg-posts-section" id="blog-posts">
        {selectedPost && (
          <article className="blg-post-reader" aria-live="polite">
            <div className="blg-reader-top">
              <div>
                <span className="blg-tag-pill">{selectedPost.date}</span>
              </div>
              <button
                type="button"
                className="blg-page-btn is-active"
                onClick={handleClosePost}
              >
                Chiudi post ✕
              </button>
            </div>
            <h2>{selectedPost.title}</h2>
            <div className="blg-reader-body">
              {selectedPost.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </article>
        )}

        <div className="blg-posts-grid">
          {posts.map((post) => (
            <article className="blg-post-card" key={post.id}>
              <div className="blg-post-media">
                <Slot file={post.file} />
                <span className="blg-date-badge">{post.date}</span>
              </div>
              <div className="blg-post-body">
                <h2>{post.title}</h2>
                <p className="blg-preview-desc">{post.excerpt}</p>
                <button
                  type="button"
                  className="blg-read-link blg-read-btn"
                  onClick={() => handleOpenPost(post)}
                >
                  Leggi blog →
                </button>
              </div>
            </article>
          ))}
        </div>

        <nav className="blg-pagination" aria-label="Paginazione articoli">
          <button
            type="button"
            className="blg-page-btn"
            aria-label="Pagina precedente"
            onClick={() => goToPage(safePageNum - 1)}
          >
            &lt;
          </button>
          {pageNumbers.map((n) => (
            <button
              key={n}
              type="button"
              className={`blg-page-btn ${safePageNum === n ? 'is-active' : ''}`}
              onClick={() => goToPage(n)}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            className="blg-page-btn"
            aria-label="Pagina successiva"
            onClick={() => goToPage(safePageNum + 1)}
          >
            &gt;
          </button>
        </nav>
      </section>

      <section className="blg-newsletter-band blg-band">
        <div className="blg-newsletter-inner">
          <div className="blg-hero-badge">
            <IconSlot file="blog-newsletter.svg" className="blg-hero-badge-icon" />
            <span className="blg-pill blg-hero-badge-label">Newsletter</span>
          </div>
          <h2>
            <span className="blg-navy">Finanza d&apos;impresa</span> <span className="blg-cobalt">nella tua inbox</span>
          </h2>
          <p>
            Ogni mese ricevi tante notizie utili alla tua azienda a tema amministrazione, finanza e tesoreria.
          </p>

          {subscribed ? (
            <div className="blg-sub-success">
              <strong>Iscrizione completata!</strong>
              <p>Abbiamo registrato l&apos;indirizzo {email} per la newsletter mensile di Nerva.</p>
            </div>
          ) : (
            <form className="blg-newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="text"
                required
                placeholder="Nome*"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <input
                type="text"
                required
                placeholder="Cognome*"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
              <input
                type="email"
                required
                placeholder="Email*"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label className="blg-check">
                <input
                  type="checkbox"
                  required
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                />
                <span>
                  Confermo di aver preso visione dell&apos;
                  <Link href="/privacy-policy/">informativa sulla Privacy</Link> di Nerva.
                </span>
              </label>
              <button type="submit" className="button dark blg-sub-btn">
                Iscriviti
              </button>
            </form>
          )}
        </div>
      </section>

      <section className="blg-what-we-send">
        <div className="blg-what-head">
          <p className="blg-eyebrow">Cosa ti mandiamo</p>
          <h2>
            Guide, notizie e novità di <span>prodotto</span>
          </h2>
        </div>

        <div className="blg-editorial-row">
          <div className="blg-editorial-copy">
            <div className="blg-step-row">
              <span className="blg-step-num-card">01</span>
              <span className="blg-step-title-outside">Guide</span>
            </div>
            <h3>Le regole, spiegate in pratica</h3>
            <p>
              F24, IVA, regimi e adempimenti in italiano semplice: cosa dice la norma, cosa fare e dove si sbaglia di solito.
            </p>
          </div>
          <div className="blg-preview-card">
            <Slot file="blog-preview-guide.png" />
          </div>
        </div>

        <div className="blg-editorial-row blg-editorial-flip">
          <div className="blg-preview-card">
            <Slot file="blog-preview-news.png" />
          </div>
          <div className="blg-editorial-copy">
            <div className="blg-step-row">
              <span className="blg-step-num-card">02</span>
              <span className="blg-step-title-outside">Notizie</span>
            </div>
            <h3>Cosa cambia, e cosa significa per te</h3>
            <p>
              Novità su fisco, normativa e open banking appena diventano rilevanti.
            </p>
          </div>
        </div>

        <div className="blg-editorial-row">
          <div className="blg-editorial-copy">
            <div className="blg-step-row">
              <span className="blg-step-num-card">03</span>
              <span className="blg-step-title-outside">Prodotto</span>
            </div>
            <h3>Cosa c&apos;è di nuovo in Nerva</h3>
            <p>
              Le funzioni appena uscite, spiegate con il caso concreto che risolvono: cosa cambia nel tuo lavoro di ogni giorno e dove trovarle in piattaforma.
            </p>
          </div>
          <div className="blg-preview-card">
            <Slot file="blog-preview-product.png" />
          </div>
        </div>
      </section>

      <section className="blg-final-cta blg-band">
        <div className="blg-final-cta-inner">
          <h2>
            Libera tempo per la tua impresa <span>grazie all&apos;AI</span>
          </h2>
          <p>Richiedi una prova gratuita senza impegno.</p>
          <Link href="/demo/" className="button dark">
            Prova ora
          </Link>
        </div>
      </section>
    </main>
  );
}
