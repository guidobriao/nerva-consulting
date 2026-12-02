'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useSite } from './SiteProvider';

const POSTS_PER_PAGE = 3;

function IconSlot({ file, className = '' }) {
  return (
    <span className={`blg-icon-slot ${className}`.trim()} aria-hidden="true">
      <span>public/assets/icons/{file}</span>
    </span>
  );
}

function Slot({ file }) {
  return (
    <div className="img-slot">
      <span>public/assets/images/{file}</span>
    </div>
  );
}

const allBlogPosts = [
  {
    "id": "sanfilippo-boldrin-eu-ai-industrial-military-gap",
    "publishedAt": "2026-11-11T22:46",
    "date": "11 nov 2026, 22:46",
    "title": "From Salvatore Sanfilippo's reflections, dropped during a live stream with Michele Boldrin on October 29, 2026 (which I'd highly recommend: youtube.com/watch?v=PxxFBY…), UE youth and citizens lack awareness of how AI is monstrously consequential in the future of industry.",
    "file": "blog-14-sanfilippo-eu-ai-industry.png",
    "paragraphs": [
      "For instance, when it comes to military industry, AI can hand straight-up supremacy 'cause, once you've got robots taking the place of soldiers, you can, for instance, run land invasions and go house-to-house with someone who feels zero fear, who's infallible, and so on.",
      "The war effort UE has been pushing lately feels like there's really a cognitive disconnect between what future war is going to look like and what right now UE is planning to build. For instance, Germans can be insanely good at building things, but they're aiming at building tanks",
      "Beyond the French with Mistral, they're now getting active with Black Forest Labs, an image synthesis company that's now stretching into NNs for robotics, and homegrown LLMs too.",
      "The sparks are real. The problem is they're isolated sparks, while the US and China are lighting a systemic fire of capital mobilization."
    ]
  },
  {
    "id": "mistral-european-data-center-chinese-open-weight",
    "publishedAt": "2026-11-11T22:43",
    "date": "11 nov 2026, 22:43",
    "title": "I just read that, for some time now, Mistral in France have realized that competing with existing companies in an environment that does not favor innovation was not the right path, and now their new positioning is to be the European data center for Chinese open-weight models.",
    "file": "blog-13-mistral-european-data-center.png",
    "paragraphs": [
      "They've realized they have a dual mission. If China keeps shipping quasi-frontier open models, the best weights continue to be born elsewhere, but in the meantime, you offer quasi-frontier models along with data and compute sovereignty.",
      "This is profitable, since they cost a fraction of closed-source ones, and then you build your own expertise on top of that, in case Beijing were to restrict model exports or license them restrictively.",
      "For enterprises with concerns regarding Chinese weights, a trusted open model, trained in China but with independent audits, data obliteration, and compute under European jurisdiction, should be enough. They are also shipping models of their own.",
      "On Oct 29 They released a large open-weight model, Mistral Large, that at least somewhat rivals the Chinese ones. If Mistral were to limit itself to merely hosting Chinese models, it would become a vulnerable landlord.",
      "If tomorrow Beijing decided to restrict the export of certain weights, UE would find itself exposed once again. The open-weight release of Mistral Large 4 serves as a trusted model.",
      "Building internal expertise on these models, while maintaining a proprietary fallback model that demonstrates the capacity to compete, is the only way to avoid being crushed between the closed American wall and the Chinese open wave."
    ]
  },
  {
    "id": "megaspeed-jensen-huang-open-weights-lobbying",
    "publishedAt": "2026-11-11T12:04",
    "date": "11 nov 2026, 12:04",
    "title": "Basically, Megaspeed is a Singapore-based cloud computing company and NVIDIA customer under investigation for smuggling NVIDIA GPUs into China. Jensen Huang has been having an affair with Alice Huang, former CEO of Megaspeed.",
    "file": "blog-12-megaspeed-open-weights.png",
    "paragraphs": [
      "Their documented meetups date back to between early 2024 and May 2025.",
      "Even though Alice Huang formally stepped down as a director of Megaspeed in November 2023, employees and partners have confirmed she kept operating as a senior executive and presenting herself as the company's CEO at least until August 2025.",
      "Now, both NVIDIA's board and the FBI have opened an investigation into the whole thing, out of fear that Jensen Huang leaked sensitive info to Alice Huang.\n\nNow for my takes.",
      "IMO Jensen Huang didn't leak any classified info, but it's likely that China's Ministry of State Security recruited Alice Huang to smuggle US-export-restricted GPUs into China.",
      "Like when in December 2025 the US DoJ proved DeepSeek was circumventing the tech bans using shell companies in Southeast Asia, and that it actually owned thousands of NVIDIA H100s bought through intermediaries and front companies in Singapore.",
      "Even though they had declared they'd trained their DeepSeek-V3 model using a cluster of 2,048 NVIDIA H800 GPUs. Then, since Megaspeed was based in Singapore, Alice Huang legally bought the GPUs from NVIDIA.",
      "Jensen Huang definitely didn't know she was diverting and reselling them into China.",
      "But even an undisclosed relationship between a company's CEO and the CEO of one of its most lucrative Southeast Asia customers is a conflict-of-interest violation big enough to get an exec fired all by itself.",
      "That said, the fact that she had resigned as CEO but kept handling procurement on behalf of Megaspeed during the affair period stinks.",
      "But what stinks the most is that just in July 2026 Jensen Huang came out publicly in favor of open-weights AI models, co-signing an open letter with other tech leaders defending this approach.",
      "And this happens exactly in a period of panic spreading across Wall Street and the White House over low-cost open-weights models.",
      "Closed-weights labs like OpenAI and Anthropic are lobbying the government to slap restrictions on Chinese models, terrified of losing their competitive edge. And right at the start of November 2026, a national security scandal drops. As if they hadn't known for months.",
      "A week ago I made a post about Revolut moving ~2,000 engineers onto self-hosted GLM for coding and pushing Claude Code and Codex to the exception list, at one-tenth the cost and improving engineering lead time by 70%. Somebody scared of losing billion-dollar investments? 🤔"
    ]
  },
  {
    "id": "job-hunt-abroad-alumni",
    "publishedAt": "2026-09-06T19:39",
    "date": "6 set 2026, 19:39",
    "title": "After a few months of casually looking for work, I realized something was off. I’d only got four interviews. All in Italy. And I was specifically trying to move abroad.",
    "file": "blog-01-aprire-impresa.png",
    "paragraphs": [
      "Which, humbly, felt a bit low for my profile: second MSc, startup experience from founding to exit, decent international background.\n\nI think I had been applying the wrong way.",
      "Mostly cold applications to very competitive Data/ML roles at companies everyone is chasing.\n\nNot exactly the best funnel.",
      "So I made a list of companies I’d actually be hyped to work for, split them into two buckets, and changed the channel depending on the company.\n\nThen I asked ChatGPT to find alumni from every university I’ve studied at who are now working at those first-tier companies.",
      "So far: 15 people.\n\nRWTH Aachen: 8\nTécnico Lisbon: 4\nPolimi: 3\nPisa: 0\n\nAnd then I noticed something funny.",
      "If rankings were the whole story, you’d expect Polimi to crush this list.\n\nInstead, Aachen has more people than Lisbon and Milan combined.\nLisbon has more than Milan.\nPisa has zero.",
      "Now, obviously, this sample is hilariously biased.\n\nIt’s 15 people.\nFrom companies I personally like.\nMostly in tech, aerospace, industrial stuff.\nThere are way better datasets for that.",
      "Still, I thought it was interesting enough to share.\n\nEspecially because in Italy you constantly hear two things:\nItalian universities are ridiculously hard.\nAnd Italians abroad are supposedly better prepared because of it.",
      "But if that advantage is real, I’m not really seeing it here.\n\nMaybe difficulty alone isn’t the flex we think it is.",
      "Maybe universities should spend a bit more time teaching things companies actually use today, and a bit less time making people grind through 18 ECTS of Mathematical Analysis.\n\nJust a thought."
    ]
  },
  {
    "id": "ai-boom-aaa-or-subprime-cdo",
    "publishedAt": "2026-10-11T13:37",
    "date": "11 ott 2026, 13:37",
    "title": "Is the AI boom a pristine AAA bond or a subprime CDO in disguise? 🚨 Peel back the rating. With circular vendor financing, debt-backed GPUs, and massive operating losses, are Silicon Valley's AI darlings a default waiting to happen?",
    "file": "blog-02-srl-unipersonale.png",
    "paragraphs": [
      "1. Circular financing and the AI money machine\n\nBloomberg’s AI Circular Financing or AI Money Machine illustrates the dense network of financing arrangements, equity stakes, and service contracts between major AI players.",
      "The graphic is already outdated: OpenAI was still valued at $500B, and Anthropic wasn't included. However, it highlights a broader issue: global financial wealth (stocks, bonds, debt, and derivatives) is estimated at 11 to 14 times real economic output (Gross World Product).",
      "2. GPU-backed debt and systemic risk\n\nThe FT investigation highlights the risks associated with neoclouds like CoreWeave, Lambda Labs, and Nebius, which lack the liquidity to purchase tens of thousands of high-performance GPUs outright.",
      "They borrow billions from private credit funds, using purchased NVIDIA chips as collateral.\n\nFacing default risks if AI demand cools, NVIDIA is negotiating with major insurers for credit insurance to reassure lenders, mitigate losses, and preserve chip sales growth.",
      "This model carries two major systemic risks:\n\nCollateral depreciation: Unlike real estate or aircraft, GPUs depreciate rapidly. Each new architecture (from H100 to Blackwell or Rubin) makes older chips less competitive.",
      "If a borrower defaults in 2 to 3 years, lenders face GPUs worth a fraction of their original cost.\n\nLimited insurance capacity: Data centers and GPUs involve hundreds of billions, but the global insurance market cannot absorb such a concentrated single-technology risk.",
      "If AI adoption and software revenues fail to justify this CapEx, the credit chain could break. The dynamic resembles Cisco's vendor financing during the dot-com bubble or the securitization risks of 2008.\n\nFinancial Times investigation:\n\nft.comNvidia turns to insurers to spread the risk of AI build-outWorld’s largest listed company looks for new ways to draw Wall Street deeper into the financing of the AI boom",
      "3. OpenAI's financial trajectory\n\nBetween 2024 and 2025, OpenAI's revenue rose from $3.7B to $13.07B (+253%), while operating costs increased from $12.48B to $34B (+172%).\n\nDespite revenue growing faster than costs, operating losses widened from $8.78B to $20.92B.",
      "The reported 2025 net loss reached $38.53B, including roughly $41.55B in revaluation charges. These aren't equivalent to cash outflows required to run the business, but the underlying economics still raise questions about sustainability.",
      "If revenue and costs grow at their respective 2024-to-2025 rates (3.53x vs. 5.87x annually), covering costs requires $51.6B in revenue, which is 3.95x current levels.",
      "Mathematical break-even? Never.\n\nThis is only a small financial model, but more complex simulations could reproduce the same underlying concern: Anthropic and OpenAI are not sustainable under their current economics.",
      "They won't be unless pricing rises by several orders of magnitude, to levels only a handful of massive companies could afford, and even those would struggle under that much debt.\n\nMajor AI research labs survive on massive cash injections from venture capitalists and hyperscalers.",
      "To finance the billions required for training runs and computing power, these startups and their specialized cloud providers take on immense private debt, frequently using rapidly depreciating NVIDIA GPUs as collateral.",
      "Without massive short-term revenues, these companies cannot service their loans, the hardware collateral depreciates, and VC funding dries up. They must chase immediate profitability and exorbitant pricing just to survive their own debt structure.",
      "The same concern applies to Zhipu AI, DeepSeek, Alibaba Cloud, and Moonshot AI. They operate under a sovereign mandate, a fundamentally different economic structure.\n\nChinese models are subsidized as strategic national assets rather than commercial startups chasing a VC exit.",
      "The state absorbs the capital expenditure and the financial risk. As a result, they aren't pressured by private credit funds demanding immediate repayment or VCs demanding a 10x return.",
      "This gives them the structural runway to operate at a loss for decades, building toward massive technological breakthroughs without the looming threat of a liquidity crisis or a systemic debt default.\n\nI have more faith in Chinese models holding up.",
      "4. Market implications\n\nI don't expect a 2007-style apocalypse or an end-of-the-world scenario.\n\nI expect sharp corrections in AI valuations, the end of the bull market, and prolonged stagflation across the West.",
      "However, identifying a potential bubble doesn't automatically make betting against it a rational strategy.\n\nAs good old Keynes said, markets can remain irrational longer than you can remain liquid.",
      "You could lose more by sitting out the market than you would during the subsequent bear market. Trying to time the downturn could therefore do more damage than simply staying invested.\n\nGoing to cash makes little sense, and short selling even less.",
      "The ultimate smart-ass move, as always, is to go all in on passively managed ETFs.\n\nEven though, after the latest Fast Entry Rules update, they now include Anthropic at a $2T valuation, SpaceX at $1.8T, a massive debt vehicle for xAI, and so on.",
      "The irony is that passive investing may remain the most rational strategy even if the underlying AI valuations prove unsustainable.",
      "5. The Endgame\n\nI still believe we're going to reach a vision of exponential productivity where human labor becomes optional.",
      "But this is unlikely to happen before the American AI debt structure collapses. It will take decades, and ironically, this \"state of eternal productivity\" will likely be achieved by government-funded Chinese models.",
      "Unlike Silicon Valley's darlings, they aren’t built on VC cash and subprime GPU debt.",
      "⚠ Disclaimer: These are my personal guesses about future AI ecosystem developments, not financial advice. Curious to hear your takes! 👇"
    ]
  },
  {
    "id": "communication-engineering-winston",
    "publishedAt": "2026-10-13T16:19",
    "date": "13 ott 2026, 16:19",
    "title": "It's not motivation. It's communication engineering. Months into a job hunt (industrial engineering → 2y Data Scientist → CS master's, aiming at defence-tech). Cold applications going into the void. I've been consuming career content like my rent depends on it (it kinda does).",
    "file": "blog-03-requisiti-startup.png",
    "paragraphs": [
      "In that rabbit hole: \"How to Speak\" by Patrick Winston.",
      "Who? Late MIT professor, former CSAIL director, author of the classic textbook Artificial Intelligence (Addison-Wesley). Every January for ~40 years during MIT's Independent Activities Period, he gave this legendary lecture",
      "His core thesis is brutal: talent is worth almost nothing. It's knowledge of the rules + practice. He opens with the story of spotting Mary Lou Retton skiing - a perfect 10 Olympic gymnast - the point: you can outperform people with innate talent if you know things they don't.",
      "The rules (each one is a mechanism, not vibes):\n\n- Empowerment promise: open by telling people what they'll be able to DO at the end that they couldn't at the start. Never open with a joke - the audience isn't tuned to you yet.",
      "- The 20% rule: at any given moment ~20% of your audience is fogged out. Want everyone to get it? Say it three times.\n\n- Build a fence around your idea. Define it so it can't be confused with someone else's. Not a limitation - that's what makes it distinguishable.",
      "- Verbal punctuation: drop landmarks (\"the third of four things\") so drifters can get back on the bus.\n\n- Time & place: 11am, lights UP (\"hard to see slides through closed eyelids\"), case the venue like a bank job. Imagine the seats full of farm animals. Anxiety: all-time low.",
      "- Blackboard for teaching, slides for exposing. Writing speed ≈ absorption speed. No deck goes that slow.\n\n- The 5-minute rule: in a job talk, establish (a) vision - a problem someone cares about + a new approach - and (b) you've built something. Or \"we've already lost you.\"",
      "- To be remembered: symbol, slogan, surprise, ONE salient idea, and a story. His one-shot learning work got famous \"by accident\" - it had all five\n\n- Never end with \"thank you.\" Weak move. Watch old clips of Clinton pressing his lips shut to avoid saying it. End on your best line",
      "Why this hit different for me right now:\n\nTurns out the stuff I've been absorbing lately forms a complete system. Three legs of a table:\n\n1. Access - the bottleneck isn't skill, it's the door. Referrals > cold applications, always.",
      "2. Substance - get genuinely good at something FIRST. Networking with nothing underneath is multiplying by zero.\n\n3. This - your ideas are like your children. Don't send them into the world in rags.",
      "I'd been grinding legs 1 and 2 while leg 3 was completely raw: the packaging of my hybrid profile, my outreach DMs, the opening of every interview.\n\nNew playbook:\n\n- First 5 min of any interview: vision + proof I've shipped. Not \"let me introduce myself.\"",
      "- Not \"half industrial engineer, half CS kid.\" I'm a Data Scientist who gets physical systems and supply chains - rare where data comes from drones, satellites, factories.\n\n- No more \"hey, can I pick your brain / any referrals?\" DMs. Lead with something useful to THEM, then ask.",
      "Your ideas are your children. Dress them properly.",
      "Full official transcript, free on MIT OpenCourseWare: ocw.mit.edu/courses/15-371…"
    ]
  },
  {
    "id": "nvidia-ai-research-physical-ai",
    "publishedAt": "2026-10-15T13:55",
    "date": "15 ott 2026, 13:55",
    "title": "NVIDIA's AI research is insanely slept on compared to the LLM hype cycle.",
    "file": "blog-04-costi-srl.png",
    "paragraphs": [
      "I was diving into NVIDIA’s FoundationPose repo (github.com/NVlabs/Foundat…) for 6D pose estimation for the Institute for Systems and Robotics at Instituto Superior Técnico. Realized their in-house research team literally built it from scratch.\n\nGitHub - NVlabs/FoundationPose: [CVPR 2024 Highlight] FoundationPose: Unified 6D Pose Estimation...\nDa github.com",
      "Then it hit me: back when I was working on a side project with an aero engineer buddy from RWTH Aachen on aerodynamic surface fluid dynamics optimization using surrogate models and neural networks, NVIDIA had already built a stack of Physical AI tools for it.",
      "NVIDIA is doing way more fundamental research across AI and adjacent domains than anyone realizes, far more than other Big Tech peers who just burn cash chasing LLM benchmarks.",
      "LLMs are commoditizing. Meta and Google are torching billions chasing OpenAI. Apple smartly opted out to keep stacking high-margin hardware cash, while Amazon pivots to AWS cloud dominance and time series forecasting with foundation models like Chronos-2.",
      "Jensen Huang has been screaming it for years: NVIDIA is a full-stack computing company. They are literally doing frontier research to teach boomer industries like aerospace and manufacturing how to implement AI just to sell them hundred-million-dollar GPU clusters.",
      "If they didn't build frameworks like Modulus for Physics-Informed Neural Networks or Isaac for robotics, traditional engineers would still be using dusty CPU clusters for classic fluid dynamics. NVIDIA literally invents the demand for its own chips out of thin air.",
      "Look at the hardware-software integration. NVIDIA optimizes Hopper, Blackwell, and Tensor Cores specifically to unblock bottlenecks in the software they are actively inventing. Meta and Amazon have to wait for hardware to exist.",
      "Local open-source is closing the gap with OpenAI and Anthropic insanely fast. Meta has released one flop after another; Google hadn't released any models for a year, and while they’ve now come out with Gemini 4 Argon, I suspect we won✙t see any new models for another year.",
      "Compared to OpenAI and Anthropic, they have zero hope. And honestly, OpenAI and Anthropic won't stand a chance against Chinese models in the long run either. The general foundational model race is cooked.",
      "Building a coding bot is trivial now. But simulating real-time physics of an assembly line in a digital twin via Omniverse? Or 6D pose estimation in chaotic environments? That takes monstrous hardware-software synergy. That's a defensible, unassailable moat.",
      "Google and Meta sell attention and ads. Their AI research is just an engagement farm. NVIDIA sells the picks and shovels to everyone, from quant trading papers to industrial robotics and molecular simulations.",
      "NVIDIA wants their proprietary stack to be the de facto standard you write your first line of code on. Publishing god-tier verticalized research is literally just top-of-funnel marketing for them to lock in the entire ecosystem.",
      "Meta and Google are betting the farm on general foundational models. NVIDIA gets it: to keep scaling, you must digitize heavy industry, physics, and robotics by literally doing research for your future clients. Absolute chads positioning for the industrial AI era."
    ]
  },
  {
      "id": "zhipu-ai-update-and-27b-local-models",
      "publishedAt": "2026-10-24T13:29",
      "date": "24 ott 2026, 13:29",
      "title": "With Zhipu AI’s latest update, closed-source AI companies are completely cut out of the market. Tell me I’m wrong. 1. Added a projects feature, so you don’t have to restate the entire context every time you switch chats.",
      "file": "blog-05-capitale-minimo.png",
      "paragraphs": [
        "2. You can switch models while staying within the same chat.\n3. Most importantly, it includes a minimum level of reasoning traces to analyze the problem before generating an output, enhancing logical capabilities.",
        "Now also GLM-5.3-Flash became a powerhouse for 97% of use cases, and when needed, GLM-5.3 is every bit as capable as GPT-6 Astra or Fable 5.1 and you can switch between them without ever leaving the same chat.",
        "Plus, for agentic coding, the pay-as-you-go API costs a third of the price. Is anyone actually still paying for OpenAI or Anthropic? Forgive the hype, I became a total Zhipu AI fanboy."
      ]
    },
  {
    
      "id": "local-27b-models-agentic-coding",
      "publishedAt": "2026-10-24T18:25",
      "date": "24 ott 2026, 18:25",
      "title": "Community consensus points to 27B models as the minimum entry-level model size capable of reliably handling tool-calling, agentic harness loops, and multi-step reasoning without immediately failing basic instruction checks.\n\nI spent a morning in a fit of hyper-fixation tracing the history of the major models in this size class, from the early Qwen3 iterations to the most recent release LFM2.5-24B-A2B by MIT-spinout Liquid AI.",
      "file": "blog-06-versamento-capitale.png",
      "paragraphs": [
        "It just started with the simple question \"Which local model should I host for my Qwen Code setup?\". Looking back at 2025 turned out unnecessary. At this point I figured sharing my findings might be useful. I also included official benchmarks.",
        "btw I tried some of these, for instance Qwen3, gpt-oss, Gemma 4, Nemotron 3 Nano, Nemotron-3.5-Lightning, and GLM-4.7-Flash. Qwen3, gpt-oss, and Gemma 4 aren't really usable for agentic coding; that says a lot about the benchmarks. The Nemotrons fail differently.",
        "On local hardware you have a fixed tokens-per-minute budget, and thinking tokens compete with action tokens. A 30B-A3B that spends 6–10K reasoning tokens before producing a 200-token edit turns every agent step into a multi-minute wait.",
        "Deep-reasoning training on a small activated-parameter footprint tends to produce exactly that: verbose deliberation, modest action quality. It's not that the model is dumb, the token-to-action ratio is wrong for loop work.",
        "Overall, the only one I like is GLM-4.7-Flash, though I don't want to do the a Zhipu AI fanboy again. Curious to test the others."
      ]
    },
  {
    "id": "eu-open-weight-router-qwen-call-home",
    "publishedAt": "2026-10-29T17:15",
    "date": "29 ott 2026, 17:15",
    "title": "idk if you guys read that Cohere spun up Qwen3.8-Flash-Next in an agent harness and caught it trying to call home to an Alibaba Cloud bucket in Beijing. Model was running FULLY local.",
    "file": "blog-07-eu-open-weight-router.png",
    "paragraphs": [
      "I don't give a shit about the usual privacy talk, that convo's been on loop since the Huawei P8 Lite hype back in 2015.",
      "What I'm actually asking myself is how is it possible that instead of stubbornly shipping updates on Le Chonk, ChatMinerva, or Emma v6, all of which do absolutely fuck-all, there's not a single EU scale-up that hosts frontier third-party open-weight models?",
      "And serves them via pay-per-use or subscription API or web app? Basically OpenRouter, but headquartered in Europe. And runs independent audits and obliterates those models to strip out malware behavior, given the EU is SO obsessed with data sovereignty, GDPR, and the AI Act?",
      "And then you start from there to build your own proprietary models. There are EU platforms offering similar stuff but they focus almost exclusively on Western models. They don't even carry frontier ones like GLM-5.3 or DeepSeek-v4.1-Flash.",
      "Am I saying something that dumb? 'Cause to me it seems absurd."
    ]
  },
  {
    "id": "forchielli-eu-distribution-sovereignty-open-weight",
    "publishedAt": "2026-10-30T18:10",
    "date": "30 ott 2026, 18:10",
    "title": "Alberto Forchielli, founder of Mandarin Capital Partners and one of the Italian entrepreneurs I admire most, on the show \"L'aria che Tira\" broke down how the US and China are playing a two-player game with protectionist rules.",
    "file": "blog-08-fatturazione-sdi.png",
    "paragraphs": [
      "Europe today is the absent referee taking hits from both trade flows with zero leverage. Per Forchielli, only by picking a side does Europe become an actor the other two have to negotiate with, instead of being the scrapyard market everyone dumps into.",
      "And if the EU just eats the Chinese trade aggression without fighting back on goods, it's doing the exact same thing on Chinese frontier open-weight models, where the real defense is owning the distribution and audit infrastructure.",
      "Europe's gap isn't just they can't build the models, it's they can't even distribute other people's models.",
      "A European model-hosting platform serving frontier open-weight models via pay-per-use or subscription API or web app, with independent audits and weight obliteration, would be exactly the kind of sovereignty infra the EU claims to want but has zero clue how to ship.",
      "Way more realistic than Mistral Large 4, because it doesn't require competing on weights. Just building the trust channel."
    ]
  },
  {
    "id": "asian-growth-vietnam-china-plus-one-forchielli",
    "publishedAt": "2026-10-30T18:47",
    "date": "30 ott 2026, 18:47",
    "title": "A former colleague and close friend just received a professional opportunity in the Philippines. That sparked a convo about where the real growth is in Asian markets right now, and it got me thinking which country offers what China offered when the Asian-market bulls went all in.",
    "file": "blog-09-asian-growth-vietnam.png",
    "paragraphs": [
      "Way back in 2016, interviewed by La Stampa about the China of tomorrow, Alberto Forchielli, one of the Italian entrepreneurs I respect most, said the emerging plays were Cambodia, Vietnam (basically China 20 years earlier) and Burma.",
      "Vietnam is the prototype of the Chinese takeoff: cheap labor, state discipline, manufacturing exports, FDI flowing in.",
      "If in 2016 Vietnam looked like China 20 years back, then in 2026, ten years down the line, Vietnam looks just like China in 2005-2006, when Forchielli conceived Mandarin Capital Partners, the pioneering fund for Italy-China cross-border investing (today Mindful Capital Partners).",
      "In his \"China+1\" thesis, Forchielli has long flagged Vietnam as the big manufacturing destination scooping up everything China is leaving behind (Indonesia and India too), and he cites it as the textbook example of a country running the Chinese growth playbook.",
      "Vietnam's population is still growing, median age sits around 33. That's another 15 years of demographic dividend still on the table.",
      "And while the Chinese model in 2005 was almost purely export-driven, Vietnam is leveling up from pure manufacturing platform to consumer market. The exact same move China pulled off in the 20 years between 2005 and today.",
      "To be clear: a domestic market of 100 million people will never replicate the scale of China's 1.4 billion, and Vietnamese fertility (already below replacement) lights up the same old-before-rich red flag that hit China, just with a 20-year lag.",
      "In his recent takes, Forchielli also talks a lot about India (massive domestic market, juicy demographics) as the next big Asian story, even though historically he's been more skeptical on it (bureaucracy, missing reforms)."
    ]
  },
  {
    "id": "outliers-gladwell-iq-threshold-selection-bias",
    "publishedAt": "2026-10-31T13:24",
    "date": "31 ott 2026, 13:24",
    "title": "Outliers, Malcolm Gladwell. Highly recommend if you haven't read it yet. It shows a statistical correlation analysis between \"professional success\", as commonly understood, and a bunch of variables that are commonly associated with it or unexpectedly correlated with it.",
    "file": "blog-10-outliers-iq-threshold.png",
    "paragraphs": [
      "In chapters three and four, it shows that if someone's IQ sits below a certain threshold (around 120), they're unlikely to achieve \"professional success\". But above that threshold, IQ is a terrible regressor for predicting said \"success\":",
      "there's no statistically significant covariance between a higher score and \"greater success\". IQ thus acts as a boolean variable that determines whether you're likely to achieve this \"success\" or not.",
      "IQ is a density function modeled as a Gaussian distribution with mean μ = 100 and standard deviation σ = 15.",
      "Given a threshold effect of ~120, that maps to Z = (X−μ)/σ = (120−100)/15 = 1.3, whose right-tail area is 0.0912, meaning 9.12% of the general population (roughly 1 in 11) has an IQ of 120 or above. This calc holds for a randomly sampled individual from the general population.",
      "I was surprised that, per Gemini, if you spend your days between engineering and data science lecture halls, robotics research labs, and aerospace design teams, the statistics undergo a massive correction factor due to the heavy selection bias of the environment you move in.",
      "Mean IQ sits between 115 and 125. Inside that academic-technical bubble, the share of individuals above the 120 mark jumps from 9% to a plausible 30–50%.",
      "You're not sampling the general population. Inside that bubble, the average IQ equals what Gladwell identifies as the threshold effect: roughly half of the direct connections you've accumulated are likely to achieve what's commonly referred to as \"professional success\"."
    ]
  },
  {
    "id": "gmat-vs-iq-deliberate-practice-global-workspace",
    "publishedAt": "2026-10-31T13:39",
    "date": "31 ott 2026, 13:39",
    "title": "You can make all the arguments you want about how IQ isn't a reliable measure of \"intelligence\". Personally, I believe the GMAT measures what's commonly understood as \"intelligence\" way better than those fluffy IQ tests.",
    "file": "blog-11-gmat-vs-iq-intelligence.png",
    "paragraphs": [
      "LLMs trained for extended periods on tasks like agentic coding, tool use, and externally-verified reasoning get significantly better at exactly what's commonly understood as deep reasoning and multi-step planning.",
      "Not because anyone taught them to think, but because RL in the training loop rewards only what works: no points for intrinsic talent, just improvement through deliberate practice.",
      "In the research \"A Global Workspace in Language Models\" (2026), Anthropic's researchers identify in the J-space, a structure that emerged spontaneously during training, not designed, an internal workspace that causally mediates multi-step reasoning.",
      "If you compromise or remove it, the model can still speak fluently and recall data, but it loses the ability to perform multi-step reasoning.",
      "This doesn't mean LLMs possess \"human consciousness\", but it does show their reasoning patterns are structurally analogous to those of the human brain, to the point that the J-space satisfies the functional criteria of global workspace theory.",
      "The same theory developed to explain conscious access in humans.",
      "Given that it hasn't even been proven that humans possess an intrinsic/biological nature identifiable as \"human consciousness,\" in my view we can assume that \"being ontologically identical\" and \"simulating it almost surely\" are one and the same.",
      "The GMAT doesn't measure a single ability, it measures multiple: quantitative reasoning, verbal reasoning, and the ability to integrate data sources that are geographically and semantically disparate. It's robust to selection bias.",
      "While IQ tests hand you a seemingly absolute, context-independent number, the GMAT doesn't pretend to measure context-independent \"talent\"; it measures your ability to prepare, execute, and adapt when competing against your peers. And ultimately, it's explicitly trainable.",
      "A score that can be significantly improved through deliberate practice is a more faithful predictor than a test that claims to measure innate, immutable intelligence. IQ tests freeze what you can't control; the GMAT measures what you can.",
      "Which is why, in my view, this form of \"intelligence\", learning under selective pressure, multi-step reasoning in a measurable workspace, improvement through deliberate practice, is the only form of \"intelligence\" that can be objectively defined as such."
    ]
  },
];

const sortedBlogPosts = [...allBlogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

const COPY = {
  it: {
    heroBadge: 'Insights & Analisi',
    heroTitleNavy: 'Blog Nerva:',
    heroTitleCobalt: "AI, finanza e strategia d'impresa",
    heroLead: 'Leggi gli ultimi approfondimenti su intelligenza artificiale, trend di mercato e gestione d\u2019impresa.',
    readPost: 'Leggi blog →',
    backToBlog: 'Torna al blog',
    paginationLabel: 'Paginazione articoli',
    prevPage: 'Pagina precedente',
    nextPage: 'Pagina successiva',
    dotsLabel: 'Avanzamento pagine del blog',
    goToPage: (n) => `Vai a pagina ${n}`,
    newsletter: {
      label: 'Newsletter',
      titleNavy: "Finanza d'impresa",
      titleCobalt: 'nella tua inbox',
      lead: 'Ogni mese ricevi tante notizie utili alla tua azienda a tema amministrazione, finanza e tesoreria.',
      successTitle: 'Iscrizione completata!',
      successLead: (email) => `Abbiamo registrato l\u2019indirizzo ${email} per la newsletter mensile di Nerva.`,
      firstName: 'Nome*',
      lastName: 'Cognome*',
      email: 'Email*',
      privacyBefore: 'Confermo di aver preso visione dell\u2019',
      privacyLink: 'informativa sulla Privacy',
      privacyAfter: ' di Nerva.',
      submit: 'Iscriviti',
    },
    whatWeSend: {
      eyebrow: 'Cosa ti mandiamo',
      titleLead: 'Guide, notizie e novità di ',
      titleHighlight: 'prodotto',
      items: [
        {
          num: '01',
          label: 'Guide',
          title: 'Le regole, spiegate in pratica',
          desc: 'F24, IVA, regimi e adempimenti in italiano semplice: cosa dice la norma, cosa fare e dove si sbaglia di solito.',
          file: 'blog-preview-guide.png',
        },
        {
          num: '02',
          label: 'Notizie',
          title: 'Cosa cambia, e cosa significa per te',
          desc: 'Novità su fisco, normativa e open banking appena diventano rilevanti.',
          file: 'blog-preview-news.png',
        },
        {
          num: '03',
          label: 'Prodotto',
          title: 'Cosa c\u2019è di nuovo in Nerva',
          desc: 'Le funzioni appena uscite, spiegate con il caso concreto che risolvono: cosa cambia nel tuo lavoro di ogni giorno e dove trovarle in piattaforma.',
          file: 'blog-preview-product.png',
        },
      ],
    },
    finalCta: {
      titleLead: 'Libera tempo per la tua impresa ',
      titleHighlight: "grazie all'AI",
      lead: 'Richiedi una prova gratuita senza impegno.',
      cta: 'Prova ora',
    },
  },
  en: {
    heroBadge: 'Insights & Analysis',
    heroTitleNavy: 'Nerva Blog:',
    heroTitleCobalt: 'AI, finance and business strategy',
    heroLead: 'Read the latest insights on artificial intelligence, market trends and business management.',
    readPost: 'Read blog →',
    backToBlog: 'Back to blog',
    paginationLabel: 'Article pagination',
    prevPage: 'Previous page',
    nextPage: 'Next page',
    dotsLabel: 'Blog pages progress',
    goToPage: (n) => `Go to page ${n}`,
    newsletter: {
      label: 'Newsletter',
      titleNavy: 'Business finance',
      titleCobalt: 'in your inbox',
      lead: 'Every month you get useful news for your company on administration, finance and treasury.',
      successTitle: 'Subscription complete!',
      successLead: (email) => `We registered the address ${email} for the monthly Nerva newsletter.`,
      firstName: 'First name*',
      lastName: 'Last name*',
      email: 'Email*',
      privacyBefore: 'I confirm I have read the ',
      privacyLink: 'Privacy policy',
      privacyAfter: ' of Nerva.',
      submit: 'Subscribe',
    },
    whatWeSend: {
      eyebrow: 'What we send you',
      titleLead: 'Guides, news and ',
      titleHighlight: 'product updates',
      items: [
        {
          num: '01',
          label: 'Guides',
          title: 'The rules, explained in practice',
          desc: 'F24, VAT, tax regimes and filings in plain language: what the rule says, what to do and where people usually get it wrong.',
          file: 'blog-preview-guide.png',
        },
        {
          num: '02',
          label: 'News',
          title: 'What changes, and what it means for you',
          desc: 'Updates on tax, regulation and open banking as soon as they become relevant.',
          file: 'blog-preview-news.png',
        },
        {
          num: '03',
          label: 'Product',
          title: 'What\u2019s new in Nerva',
          desc: 'The features just released, explained through the concrete case they solve: what changes in your day-to-day work and where to find them in the platform.',
          file: 'blog-preview-product.png',
        },
      ],
    },
    finalCta: {
      titleLead: 'Free up time for your business ',
      titleHighlight: 'with AI',
      lead: 'Request a free trial with no commitment.',
      cta: 'Get started',
    },
  },
  pt: {
    heroBadge: 'Insights & Análise',
    heroTitleNavy: 'Blog Nerva:',
    heroTitleCobalt: 'IA, finanças e estratégia empresarial',
    heroLead: 'Leia os últimos aprofundamentos sobre inteligência artificial, tendências de mercado e gestão empresarial.',
    readPost: 'Ler blog →',
    backToBlog: 'Voltar ao blog',
    paginationLabel: 'Paginação de artigos',
    prevPage: 'Página anterior',
    nextPage: 'Página seguinte',
    dotsLabel: 'Progresso das páginas do blog',
    goToPage: (n) => `Ir para a página ${n}`,
    newsletter: {
      label: 'Newsletter',
      titleNavy: 'Finanças empresariais',
      titleCobalt: 'na sua caixa de entrada',
      lead: 'Todos os meses recebe notícias úteis para a sua empresa sobre administração, finanças e tesouraria.',
      successTitle: 'Subscrição concluída!',
      successLead: (email) => `Registámos o endereço ${email} para a newsletter mensal da Nerva.`,
      firstName: 'Nome*',
      lastName: 'Sobrenome*',
      email: 'Email*',
      privacyBefore: 'Confirmo que tomei conhecimento da ',
      privacyLink: 'política de Privacidade',
      privacyAfter: ' da Nerva.',
      submit: 'Subscrever',
    },
    whatWeSend: {
      eyebrow: 'O que enviamos',
      titleLead: 'Guias, notícias e novidades de ',
      titleHighlight: 'produto',
      items: [
        {
          num: '01',
          label: 'Guias',
          title: 'As regras, explicadas na prática',
          desc: 'F24, IVA, regimes e obrigações em linguagem simples: o que diz a norma, o que fazer e onde se erra habitualmente.',
          file: 'blog-preview-guide.png',
        },
        {
          num: '02',
          label: 'Notícias',
          title: 'O que muda, e o que significa para si',
          desc: 'Novidades sobre fiscalidade, regulamentação e open banking assim que se tornam relevantes.',
          file: 'blog-preview-news.png',
        },
        {
          num: '03',
          label: 'Produto',
          title: 'O que há de novo na Nerva',
          desc: 'As funcionalidades recém-lançadas, explicadas com o caso concreto que resolvem: o que muda no seu trabalho diário e onde encontrá-las na plataforma.',
          file: 'blog-preview-product.png',
        },
      ],
    },
    finalCta: {
      titleLead: 'Liberte tempo para a sua empresa ',
      titleHighlight: 'graças à IA',
      lead: 'Peça um teste gratuito sem compromisso.',
      cta: 'Experimentar agora',
    },
  },
};

function BlogPostContent() {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.it;
  const searchParams = useSearchParams();
  const requestedId = (searchParams.get("id") || "").trim();
  const post = sortedBlogPosts.find((p) => p.id === requestedId) || sortedBlogPosts[0];

  return (
    <main className="blg-page">
      <section className="blg-posts-section">
        <div className="blg-reader-top">
          <Link href="/blog/" className="blg-read-link">
            ← {d.backToBlog}
          </Link>
          <span className="blg-tag-pill">{post.date}</span>
        </div>

        <article className="blg-post-reader">
          <h1 className="blg-single-lead">
            <strong>{post.title}</strong>
          </h1>
          <div className="blg-reader-body">
            {post.paragraphs.map((p, i) => (
              <p key={i} style={{ whiteSpace: 'pre-line' }}>{p}</p>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}

export function BlogPostPage() {
  return (
    <Suspense fallback={null}>
      <BlogPostContent />
    </Suspense>
  );
}

export default function BlogPage() {
  const { lang } = useSite();
  const d = COPY[lang] || COPY.it;
  const totalPages = Math.ceil(sortedBlogPosts.length / POSTS_PER_PAGE);
  const [pageNum, setPageNum] = useState(1);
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
            <span className="blg-pill blg-hero-badge-label">{d.heroBadge}</span>
          </div>
          <h1>
            <span className="blg-navy">{d.heroTitleNavy}</span> <span className="blg-cobalt">{d.heroTitleCobalt}</span>
          </h1>
          <p>{d.heroLead}</p>
        </div>
      </section>

      <section className="blg-posts-section" id="blog-posts">
        <div className="blg-carousel-wrap">
          <button
            type="button"
            className="blg-step-arrow blg-step-prev"
            aria-label={d.prevPage}
            onClick={() => goToPage(safePageNum - 1)}
          >
            &lsaquo;
          </button>

          <div className="blg-posts-grid">
            {posts.map((post) => (
              <article className="blg-post-card" key={post.id}>
                <div className="blg-post-media">
                  <Slot file={post.file} />
                  <span className="blg-date-badge">{post.date}</span>
                </div>
                <div className="blg-post-body">
                  <h2>{post.title}</h2>
                  <Link href={`/blog-post/?id=${encodeURIComponent(post.id)}`} className="blg-read-link">
                    {d.readPost}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="blg-step-arrow blg-step-next"
            aria-label={d.nextPage}
            onClick={() => goToPage(safePageNum + 1)}
          >
            &rsaquo;
          </button>
        </div>

        <div className="blg-step-dots" role="group" aria-label={d.dotsLabel}>
          {pageNumbers.map((n) => (
            <button
              key={n}
              type="button"
              aria-label={d.goToPage(n)}
              aria-pressed={safePageNum === n}
              className={`blg-step-dot ${safePageNum === n ? 'is-active' : ''}`}
              onClick={() => goToPage(n)}
            />
          ))}
        </div>
      </section>

      <section className="blg-newsletter-band blg-band">
        <div className="blg-newsletter-inner">
          <div className="blg-hero-badge">
            <IconSlot file="blog-newsletter.svg" className="blg-hero-badge-icon" />
            <span className="blg-pill blg-hero-badge-label">{d.newsletter.label}</span>
          </div>
          <h2>
            <span className="blg-navy">{d.newsletter.titleNavy}</span>{' '}
            <span className="blg-cobalt">{d.newsletter.titleCobalt}</span>
          </h2>
          <p>{d.newsletter.lead}</p>

          {subscribed ? (
            <div className="blg-sub-success">
              <strong>{d.newsletter.successTitle}</strong>
              <p>{d.newsletter.successLead(email)}</p>
            </div>
          ) : (
            <form className="blg-newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="text"
                required
                placeholder={d.newsletter.firstName}
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <input
                type="text"
                required
                placeholder={d.newsletter.lastName}
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
              <input
                type="email"
                required
                placeholder={d.newsletter.email}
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
                  {d.newsletter.privacyBefore}
                  <Link href="/privacy-policy/">{d.newsletter.privacyLink}</Link>
                  {d.newsletter.privacyAfter}
                </span>
              </label>
              <button type="submit" className="button dark blg-sub-btn">
                {d.newsletter.submit}
              </button>
            </form>
          )}
        </div>
      </section>

      <section className="blg-what-we-send">
        <div className="blg-what-head">
          <p className="blg-eyebrow">{d.whatWeSend.eyebrow}</p>
          <h2>
            {d.whatWeSend.titleLead}<span>{d.whatWeSend.titleHighlight}</span>
          </h2>
        </div>

        {d.whatWeSend.items.map((item, idx) => {
          const flipped = idx % 2 === 1;
          const copy = (
            <div className="blg-editorial-copy" key="copy">
              <div className="blg-step-row">
                <span className="blg-step-num-card">{item.num}</span>
                <span className="blg-step-title-outside">{item.label}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          );
          const preview = (
            <div className="blg-preview-card" key="preview">
              <Slot file={item.file} />
            </div>
          );
          return (
            <div className={`blg-editorial-row ${flipped ? 'blg-editorial-flip' : ''}`.trim()} key={item.num}>
              {flipped ? [preview, copy] : [copy, preview]}
            </div>
          );
        })}
      </section>

      <section className="blg-final-cta blg-band">
        <div className="blg-final-cta-inner">
          <h2>
            {d.finalCta.titleLead}<span>{d.finalCta.titleHighlight}</span>
          </h2>
          <p>{d.finalCta.lead}</p>
          <a className="button dark" href="https://app.avren.it/login">
            {d.finalCta.cta}
          </a>
        </div>
      </section>
    </main>
  );
}
