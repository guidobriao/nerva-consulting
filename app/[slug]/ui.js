'use client';

import { FaqSection, CTA, Audience, ImageSlot } from '@/components/sections';
import { ArrowRight, Link2, Users, Clock3, BarChart3, Sparkles } from 'lucide-react';
import Link from 'next/link';



export function EditorialPage({data,career=false}){
  return <>
    
    <main>
      <section className="editorial-hero section-shell">
        <div><div className="eyebrow">{data.eyebrow}</div><h1>{data.title}</h1><p>{data.intro}</p>
        <Link className="button primary" href={career?'#open-roles':'https://app.avren.it/login'}>{career?'View open roles':'Talk to us'} <ArrowRight size={18}/></Link></div>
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
    
  </>
}

export function Pricing(){
  return <>
    
    <main>
      <section className="center-hero section-shell"><div className="eyebrow">Pricing</div><h1>A plan built around your company's needs</h1><p>Choose the features you need. Pricing depends on company size and enabled modules.</p></section>
      <section className="pricing-grid section-shell">
        {[['Treasury','Cash control, deadlines, and reconciliation.'],['Invoicing','Invoices, quotes, delivery notes, and reminders.'],['Accounts and cards','Operating account, payments, and business cards.']].map(([t,d],i)=>
          <article key={t} className={i===1?'featured':''}><span>{i===1?'Most selected':'Module'}</span><h2>{t}</h2><p>{d}</p>
            <ul><li>Dedicated onboarding</li><li>Reliable support</li><li>Team access</li><li>Included integrations</li></ul>
            <Link className="button primary" href="https://app.avren.it/login">Request a proposal</Link>
          </article>
        )}
      </section>
      <FaqSection/>
      <CTA/>
    </main>
    
  </>
}

export function ResourceHub(){
  const cards=['Cash flow calculator','Business budget template','Month-end checklist','Cash note guide','Tax deadline schedule','Finance glossary'];
  return <>
    
    <main>
      <section className="center-hero section-shell"><div className="eyebrow">Tools</div><h1>Free tools to simplify business management</h1><p>Practical resources for people who manage business finances.</p></section>
      <section className="filter-row section-shell"><button className="active">All</button><button>Financial management</button><button>Invoicing</button><button>Treasury</button></section>
      <section className="resource-grid section-shell">{cards.map((x,i)=><article key={x}><ImageSlot src={`tools-${i+1}.jpg`}/><span>Free tool</span><h2>{x}</h2><p>Practical guidance to work better and make more informed decisions.</p><a href="#">Learn more <ArrowRight size={16}/></a></article>)}</section>
      <CTA/>
    </main>
    
  </>
}

