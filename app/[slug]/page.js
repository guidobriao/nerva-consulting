'use client';

import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FaqSection, CTA, Audience, ImageSlot, commonFaqs } from '@/components/sections';
import { ArrowRight, Link2, Users, Clock3, BarChart3, Sparkles } from 'lucide-react';
import Link from 'next/link';

const productPages={
 '/treasury/':{eyebrow:'Business treasury software',title:'Manage money in and money out from one place',intro:'Keep deadlines and cash flows under control with Nerva.',image:'tesoreria-hero.png',why:['Everything in one place','Full support when needed','Simple and fast to use','Always up-to-date data'],sections:[['Stay on top of income, expenses, and cash flow',[['Connect accounts and tax data','See transactions and invoices in real time.'],['Track deadlines','Use a live schedule for upcoming financial events.'],['Categorize income and expenses','Create rules to read cash flows more clearly.'],['View your updated balance','Analyze liquidity trends over time.']]],['Improve treasury collaboration',[['Invite your team','Choose roles and platform access.'],['Create and share cash notes','Download and share them in a few clicks.'],['Share data with your accountant','Reduce manual emails and spreadsheets.']]]]},
 '/invoicing/':{eyebrow:'Business invoicing',title:'Keep company invoices organized in one place',intro:'Everything you need for invoicing is available directly in Nerva.',image:'fatturazione-hero.png',why:['Everything in one place','Full support when needed','Simple and fast to use','Always up-to-date data'],sections:[['Automated invoicing workflows',[['Import XML invoices','Bring historical data in without losing context.'],['Connect tax data','Send and receive invoices from one workflow.'],['Match transactions to invoices','Automate reconciliation and reduce errors.']]],['Do everything inside Nerva',[['Create quotes','Send them and convert them into invoices in one click.'],['Create delivery notes','Issue transport documents without switching tools.'],['Send automatic reminders','Handle overdue invoices faster.']]],['Share key information',[['Send courtesy copies','Share them automatically with customers.'],['Collaborate with your accountant','Keep them aligned on company data.'],['Download customer records','Check customers and business identifiers.']]]]},
 '/payments/':{eyebrow:'Business payments',title:'Make every payment from one platform',intro:'Pay invoices, taxes, and suppliers without jumping between banking portals and admin tools.',image:'pagamenti-hero.png',why:['Centralized payments','Faster processes','Control and security','Automatic reconciliation'],sections:[['Simple, fast payments',[['Pay an invoice','Open the invoice and start the transfer.'],['Create a payment','Enter the details and save the beneficiary.'],['Batch transfers','Manage multiple payments in one flow.']]],['Reduce manual work',[['Import tax forms','Upload and pay forms from the platform.'],['Reconcile automatically','Match payments and documents.'],['Monitor statuses','Track outcomes and deadlines in real time.']]]]},
 '/accounts/':{eyebrow:'Digital business account',title:'A business account integrated with your financial operations',intro:'Invoices, deadlines, payments, accounts, and cards: choose what you need and manage everything from one place.',image:'conti-hero.png',why:['Unlimited transfers','Physical and virtual cards','Batch and tax payments','Real-time control'],sections:[['An account that works with the rest of the platform',[['Open the account online','Start the request in minutes.'],['Make payments','Manage standard and instant transfers.'],['Connect invoices and transactions','Get a complete cash position view.']]],['Security and control',[['Protected funds','Manage operations in line with applicable standards.'],['Custom permissions','Define access and responsibilities.'],['Reliable support','Get help when you need it.']]]]},
 '/cards/':{eyebrow:'Business cards',title:'Physical and virtual cards for growing teams',intro:'Assign cards to the team, set spending limits, and monitor every transaction in real-time.',image:'carte-hero.png',why:['Physical and virtual cards','Custom limits','Real-time expenses','Centralized management'],sections:[['A card for every need',[['Physical cards','For in-person team expenses.'],['Virtual cards','For online purchases and remote teams.'],['Unlimited cards','Create and assign the cards you need.']]],['Control every expense',[['User-level limits','Customize limits and available amounts.'],['Real-time transactions','See immediately who spent what and why.'],['Integrated account','Reconcile card expenses with invoices and transactions.']]]]}
};

const editorial={
 '/about-us/':{eyebrow:'About us',title:'We build financial tools for ambitious businesses',intro:'Nerva helps small and mid-sized companies simplify financial and administrative operations with technology.',image:'about-team.jpg',sections:[['Our vision','Unlock the potential of growing businesses.'],['Our mission','Give business owners clear visibility and simple tools to make better decisions.']],cards:['Ambition','Pragmatism','Efficiency','Integrity']},
 '/accountants/':{eyebrow:'Accountants',title:'Turn manual operators into trusted advisors',intro:'Free up time from data entry, connect existing workflows, and focus on higher-value advisory work.',image:'commercialista.png',sections:[['More efficiency for the firm','Automate data collection and reconciliations.'],['More value for clients','Offer continuous financial advisory based on live data.']],cards:['No data entry','Less client friction','Advisory focus','Seamless integration']},
 '/careers/':{eyebrow:'Careers',title:'Build the future of business financial management',intro:'We are looking for pragmatic, motivated people who want to make a meaningful impact.',image:'careers-team.jpg',sections:[['Why Nerva','An ambitious, transparent, impact-driven environment.'],['How we work','Distributed responsibility, clear goals, and strong ownership.']],cards:['Real impact','Continuous growth','Global team','Flexibility']}
};

function ProductPage({data,path,slug}){
  const icons=[Link2,Users,Clock3,BarChart3];
  return <>
    <Header/>
    <main>
      <section className="sub-hero section-shell">
        <div><div className="eyebrow">{data.eyebrow}</div><h1>{data.title}</h1><p>{data.intro}</p><Link className="button primary" href="/demo/">Try now <ArrowRight size={18}/></Link></div>
        <ImageSlot src={data.image} alt={data.title}/>
      </section>
      <section className="why section-shell">
        <div className="section-heading"><h2>Why choose Nerva</h2><p>A solution built to simplify everyday financial operations.</p></div>
        <div className="why-grid">{data.why.map((x,i)=>{const I=icons[i];return <article key={x}><I/><h3>{x}</h3><p>{['Manage everything without switching tools.','Talk to a real support team when needed.','Start quickly without complex setup.','Work with reliable, current information.'][i]}</p></article>})}</div>
      </section>
      {data.sections.map(([title,cards],si)=>
        <section className={`product-block section-shell ${si%2?'soft':''}`} key={title}>
          <div className="block-heading"><span>0{si+1}</span><h2>{title}</h2></div>
          <div className="product-cards">{cards.map(([t,d],i)=>
            <article key={t}>
              <ImageSlot src={`${slug}-${si+1}-${i+1}.png`} alt={t}/>
              <h3>{t}</h3><p>{d}</p>
            </article>
          )}</div>
        </section>
      )}
      <Audience/>
      <FaqSection/>
      <CTA account={path==='/accounts/'||path==='/cards/'}/>
    </main>
    <Footer/>
  </>
}

function EditorialPage({data,career=false}){
  return <>
    <Header/>
    <main>
      <section className="editorial-hero section-shell">
        <div><div className="eyebrow">{data.eyebrow}</div><h1>{data.title}</h1><p>{data.intro}</p>
        <Link className="button primary" href={career?'#open-roles':'/demo/'}>{career?'View open roles':'Talk to us'} <ArrowRight size={18}/></Link></div>
        <ImageSlot src={data.image}/>
      </section>
      <section className="editorial-split section-shell">{data.sections.map(([t,d])=><article key={t}><h2>{t}</h2><p>{d}</p></article>)}</section>
      <section className="values section-shell"><div className="section-heading"><h2>{career?'What you will find':'Key points'}</h2></div>
        <div className="why-grid">{data.cards.map(x=><article key={x}><Sparkles/><h3>{x}</h3><p>A practical principle that guides how we build products and relationships.</p></article>)}</div>
      </section>
      {career&&<section id="open-roles" className="jobs section-shell"><div><div className="eyebrow">Open roles</div><h2>Join the team</h2></div>
        {['Senior Product Designer','Backend Engineer','Account Executive','Customer Success Manager'].map((x,i)=><a href="#" key={x}><span>{x}<small>{i%2?'Hybrid':'Remote'}</small></span><ArrowRight/></a>)}
      </section>}
      <CTA/>
    </main>
    <Footer/>
  </>
}

function Pricing(){
  return <>
    <Header/>
    <main>
      <section className="center-hero section-shell"><div className="eyebrow">Pricing</div><h1>A plan built around your company's needs</h1><p>Choose the features you need. Pricing depends on company size and enabled modules.</p></section>
      <section className="pricing-grid section-shell">
        {[['Treasury','Cash control, deadlines, and reconciliation.'],['Invoicing','Invoices, quotes, delivery notes, and reminders.'],['Accounts and cards','Operating account, payments, and business cards.']].map(([t,d],i)=>
          <article key={t} className={i===1?'featured':''}><span>{i===1?'Most selected':'Module'}</span><h2>{t}</h2><p>{d}</p>
            <ul><li>Dedicated onboarding</li><li>Reliable support</li><li>Team access</li><li>Included integrations</li></ul>
            <Link className="button primary" href="/demo/">Request a proposal</Link>
          </article>
        )}
      </section>
      <FaqSection/>
      <CTA/>
    </main>
    <Footer/>
  </>
}

function ResourceHub(){
  const cards=['Cash flow calculator','Business budget template','Month-end checklist','Cash note guide','Tax deadline schedule','Finance glossary'];
  return <>
    <Header/>
    <main>
      <section className="center-hero section-shell"><div className="eyebrow">Tools</div><h1>Free tools to simplify business management</h1><p>Practical resources for people who manage business finances.</p></section>
      <section className="filter-row section-shell"><button className="active">All</button><button>Financial management</button><button>Invoicing</button><button>Treasury</button></section>
      <section className="resource-grid section-shell">{cards.map((x,i)=><article key={x}><ImageSlot src={`tools-${i+1}.jpg`}/><span>Free tool</span><h2>{x}</h2><p>Practical guidance to work better and make more informed decisions.</p><a href="#">Learn more <ArrowRight size={16}/></a></article>)}</section>
      <CTA/>
    </main>
    <Footer/>
  </>
}

function Demo(){
  return <>
    <Header/>
    <main>
      <section className="demo-page section-shell">
        <div><div className="eyebrow">Interactive tour</div><h1>Access the tour and discover the platform</h1><p>Leave your details and start exploring Nerva.</p></div>
        <form>
          <input placeholder="Full name"/><input placeholder="Company"/><input type="email" placeholder="Work email"/><input placeholder="Phone number"/>
          <select><option>What are you interested in?</option><option>Treasury</option><option>Invoicing</option><option>Accounts and cards</option></select>
          <label><input type="checkbox"/> I confirm that I have read the privacy notice.</label>
          <button className="button primary">Start the tour</button>
        </form>
      </section>
    </main>
    <Footer/>
  </>
}

export default function Page({ params }) {
  const path = `/${params.slug}/`;
  if (productPages[path]) return <ProductPage data={productPages[path]} path={path} slug={params.slug}/>;
  if (editorial[path]) return <EditorialPage data={editorial[path]} career={path === '/careers/'}/>;
  if (path === '/pricing/') return <Pricing />;
  if (path === '/tools/') return <ResourceHub />;
  if (path === '/demo/') return <Demo />;
  notFound();
}
